"""
Telegram-бот записи для небольшого бизнеса (салон / барбершоп / автосервис).
aiogram 3 + SQLite. Один процесс = один бизнес (конфиг businesses/<slug>.json).

Запуск:  BOT_TOKEN=... ADMIN_CHAT_ID=... BUSINESS=demo python bot.py
Подробно — README.md рядом.
"""
import asyncio
import json
import logging
import os
import re
import zlib
from datetime import datetime, timedelta
from pathlib import Path

from aiogram import Bot, Dispatcher, F, Router
from aiogram.filters import Command, CommandStart
from aiogram.fsm.context import FSMContext
from aiogram.fsm.state import State, StatesGroup
from aiogram.types import (CallbackQuery, InlineKeyboardButton, InlineKeyboardMarkup, KeyboardButton,
                           Message, ReplyKeyboardMarkup, BotCommand)

import db

BASE = Path(__file__).parent
TOKEN = os.environ.get("BOT_TOKEN")
ADMIN_CHAT_ID = int(os.environ.get("ADMIN_CHAT_ID", "0"))
BUSINESS = os.environ.get("BUSINESS", "demo")
TZ_OFFSET_H = int(os.environ.get("TZ_OFFSET_H", "3"))  # Минск = UTC+3
DAYS_AHEAD = 7
REMIND_BEFORE = timedelta(hours=2)

C = json.loads((BASE / "businesses" / f"{BUSINESS}.json").read_text(encoding="utf-8"))
AUTO = C.get("kind") == "auto"
WD = ["пн", "вт", "ср", "чт", "пт", "сб", "вс"]
MG = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"]

router = Router()


def now() -> datetime:
    return datetime.utcnow() + timedelta(hours=TZ_OFFSET_H)


def fmt_d(d: datetime) -> str:
    return f"{WD[d.weekday()]}, {d.day} {MG[d.month - 1]}"


def price_of(it: dict) -> str:
    return it.get("price") or "цена у администратора"


class Book(StatesGroup):
    car = State()
    wish = State()
    contact = State()
    question = State()
    photo = State()
    photo_note = State()


# ---------------- keyboards ----------------
def menu_kb() -> ReplyKeyboardMarkup:
    rows = [["📅 Записаться", "📷 Фото-заявка"], ["🔧 Услуги", "📍 Адрес и часы"], ["💬 Администратор", "🗂 Мои записи"]] if AUTO \
        else [["📅 Записаться", "⚡ Кто свободен" if C.get("masters") else "⚡ Ближайшее время"], ["💅 Услуги и цены", "📍 Адрес и часы"], ["💬 Администратор", "🗂 Мои записи"]]
    return ReplyKeyboardMarkup(keyboard=[[KeyboardButton(text=t) for t in r] for r in rows], resize_keyboard=True)


def contact_kb() -> ReplyKeyboardMarkup:
    return ReplyKeyboardMarkup(keyboard=[[KeyboardButton(text="📱 Отправить мой номер", request_contact=True)]],
                               resize_keyboard=True, one_time_keyboard=True)


def ikb(rows) -> InlineKeyboardMarkup:
    out = []
    for r in rows:
        out.append([InlineKeyboardButton(text=t, url=v[4:]) if v.startswith("url:") else InlineKeyboardButton(text=t, callback_data=v)
                    for t, v in r])
    return InlineKeyboardMarkup(inline_keyboard=out)


def chunk(a, n):
    return [a[i:i + n] for i in range(0, len(a), n)]


def booking_kb(bid: int) -> InlineKeyboardMarkup:
    return ikb([[("🔁 Перенести", f"rs:{bid}"), ("✖️ Отменить", f"cx:{bid}")], [("📍 Как добраться", "url:" + C["mapUrl"])]])


# ---------------- availability ----------------
def free_slots(day: datetime, master: str | None = None) -> list[str]:
    """Свободные слоты: рабочие часы из конфига минус уже занятые записи в БД.
    Если у бизнеса несколько мастеров — считаем занятость по выбранному мастеру (упрощённо: слот занят, если занят этим мастером)."""
    if day.isoweekday() not in C.get("days", [1, 2, 3, 4, 5, 6, 7]):
        return []
    o, c = C.get("work", [10, 20])
    taken = db.taken_times(day.strftime("%Y-%m-%d"), master)
    out = []
    for h in range(o, c):
        t = f"{h:02d}:00"
        if day.date() == now().date() and h <= now().hour + 1:
            continue
        if t in taken:
            continue
        out.append(t)
    return out


def calendar_kb() -> InlineKeyboardMarkup:
    today = now().replace(hour=0, minute=0, second=0, microsecond=0)
    btns = []
    for i in range(DAYS_AHEAD):
        d = today + timedelta(days=i)
        label = f"{WD[d.weekday()]} {d.day}"
        btns.append((label, f"d:{d:%Y-%m-%d}") if free_slots(d) else (f"✕ {label}", "noop"))
    return ikb(chunk(btns, 4))


# ---------------- handlers ----------------
@router.message(CommandStart())
async def start(m: Message, state: FSMContext):
    await state.clear()
    await m.answer(f"👋 {C['greeting']}\n\n📍 <b>{C['address']}</b>, {C['city']}\n🕘 {C['hours']}",
                   reply_markup=menu_kb())
    await m.answer("Чем помочь?", reply_markup=ikb([[("📅 Записаться", "book")]]))


async def ask_category(m: Message, state: FSMContext):
    await state.set_data({})
    rows = chunk([(s["cat"], f"cat:{i}") for i, s in enumerate(C["services"])], 2)
    rows += [[(q["t"], f"q:{i}")] for i, q in enumerate(C.get("quick", []))]
    await m.answer("📅 <b>Запись</b>\nВыберите направление:", reply_markup=ikb(rows))


async def after_service(m: Message, state: FSMContext):
    d = await state.get_data()
    if AUTO and not d.get("car"):
        await state.set_state(Book.car)
        return await m.answer("Напишите <b>марку и модель</b> авто (и год, если знаете).")
    if d.get("date") and d.get("time"):
        await state.set_state(Book.contact)
        return await m.answer("Почти готово! Нажмите «📱 Отправить мой номер» или напишите имя и телефон.", reply_markup=contact_kb())
    if C.get("masters") and "master" not in d:
        rows = chunk([(n, f"m:{n}") for n in C["masters"]], 2) + [[("Любой свободный мастер", "m:*")]]
        return await m.answer("К кому записать?", reply_markup=ikb(rows))
    await m.answer("🗓 Выберите день:", reply_markup=calendar_kb())


@router.callback_query(F.data.startswith("q:"))
async def quick(q: CallbackQuery, state: FSMContext):
    item = C["quick"][int(q.data[2:])]
    await q.answer()
    await state.update_data(svc=item["svc"])
    await after_service(q.message, state)


@router.message(F.text.contains("свобод") | F.text.contains("Ближайшее"))
async def free_now(m: Message, state: FSMContext):
    """«Кто свободен сегодня»: ближайшие окна каждого мастера (или просто ближайшие слоты)."""
    await state.set_state(None)
    await state.set_data({})
    today = now().replace(hour=0, minute=0, second=0, microsecond=0)
    for i in range(DAYS_AHEAD):
        d = today + timedelta(days=i)
        if C.get("masters"):
            rows = [[(f"{n} · {t}", f"fm:{n}|{d:%Y-%m-%d}|{t}") for t in free_slots(d, n)[:3]] for n in C["masters"]]
            rows = [r for r in rows if r]
        else:
            rows = chunk([(t, f"fm:|{d:%Y-%m-%d}|{t}") for t in free_slots(d)[:8]], 4)
        if rows:
            when = "сегодня" if i == 0 else fmt_d(d)
            return await m.answer(f"⚡ <b>Свободно {when}</b> — выберите окно, потом услугу:", reply_markup=ikb(rows))
    await m.answer("На ближайшую неделю свободных окон нет — напишите администратору.")


@router.callback_query(F.data.startswith("fm:"))
async def free_pick(q: CallbackQuery, state: FSMContext):
    master, date, t = q.data[3:].split("|")
    await state.set_data({"master": master or None, "date": date, "time": t})
    await q.answer()
    await q.message.answer(f"Держу {fmt_d(datetime.strptime(date, '%Y-%m-%d'))}, {t}. Какую услугу?",
                           reply_markup=ikb(chunk([(s["cat"], f"cat:{i}") for i, s in enumerate(C["services"])], 2)))


@router.message(Command("book"))
@router.message(F.text.contains("Записаться"))
async def book_msg(m: Message, state: FSMContext):
    await state.set_state(None)
    await ask_category(m, state)


@router.callback_query(F.data == "book")
async def book_cb(q: CallbackQuery, state: FSMContext):
    await q.answer()
    await ask_category(q.message, state)


@router.callback_query(F.data.startswith("cat:"))
async def cat(q: CallbackQuery, state: FSMContext):
    i = int(q.data[4:]); s = C["services"][i]
    lines = "\n".join(f"• {it['n']} — {price_of(it)}" + (f" · {it['dur']}" if it.get("dur") else "") for it in s["items"])
    await q.answer()
    await q.message.edit_text(f"<b>{s['cat']}</b>\n{lines}\n\nКакую услугу выбрать?",
                              reply_markup=ikb([[(it["n"], f"svc:{i}:{j}")] for j, it in enumerate(s["items"])] + [[("‹ Назад", "book")]]))


@router.callback_query(F.data.startswith("svc:"))
async def svc(q: CallbackQuery, state: FSMContext):
    _, i, j = q.data.split(":")
    await state.update_data(svc=C["services"][int(i)]["items"][int(j)]["n"])
    await q.answer()
    await after_service(q.message, state)


@router.message(Book.car)
async def car(m: Message, state: FSMContext):
    await state.update_data(car=m.text[:80])
    await state.set_state(None)
    await m.answer(f"🚗 {m.text[:80]} — принял.")
    await after_service(m, state)


@router.callback_query(F.data.startswith("m:"))
async def master(q: CallbackQuery, state: FSMContext):
    v = q.data[2:]
    await state.update_data(master=None if v == "*" else v)
    await q.answer()
    await q.message.answer("🗓 Выберите день:", reply_markup=calendar_kb())


@router.callback_query(F.data.startswith("d:"))
async def day(q: CallbackQuery, state: FSMContext):
    d = datetime.strptime(q.data[2:], "%Y-%m-%d")
    slots = free_slots(d, (await state.get_data()).get("master"))
    await q.answer()
    if not slots:
        return await q.message.answer("На этот день свободного времени нет.", reply_markup=calendar_kb())
    await state.update_data(date=q.data[2:])
    await q.message.edit_text(f"<b>{fmt_d(d)}</b> — свободное время:",
                              reply_markup=ikb(chunk([(t, f"t:{t}") for t in slots], 4) + [[("‹ Другой день", "redate")]]))


@router.callback_query(F.data == "redate")
async def redate(q: CallbackQuery):
    await q.answer()
    await q.message.edit_text("🗓 Выберите день:", reply_markup=calendar_kb())


@router.callback_query(F.data.startswith("t:"))
async def slot(q: CallbackQuery, state: FSMContext, bot: Bot):
    await state.update_data(time=q.data[2:])
    data = await state.get_data()
    await q.answer()
    if data.get("resched"):
        b = db.get(data["resched"])
        db.reschedule(b["id"], data["date"], data["time"])
        await state.clear()
        await q.message.answer(f"🔁 Перенёс на <b>{fmt_d(datetime.strptime(data['date'], '%Y-%m-%d'))}, {data['time']}</b>.",
                               reply_markup=booking_kb(b["id"]))
        return await notify(bot, f"🔁 <b>Перенос</b>\n{b['svc']} · {b['name']}\nБыло: {b['date']} {b['time']}\nСтало: {data['date']} {data['time']}")
    await state.set_state(Book.contact)
    await q.message.answer("Почти готово! Нажмите «📱 Отправить мой номер» или напишите имя и телефон.", reply_markup=contact_kb())


@router.message(Book.contact)
async def contact(m: Message, state: FSMContext):
    if m.contact:
        name, phone = m.contact.first_name or "Клиент", m.contact.phone_number
    else:
        ph = re.search(r"\+?[\d\s()-]{7,}", m.text or "")
        if not ph:
            return await m.answer("Не вижу номера телефона 🙂 Напишите, например: Анна +375 29 123-45-67")
        name, phone = (m.text.replace(ph.group(0), "").strip(" ,;") or "Клиент"), ph.group(0).strip()
    await state.update_data(name=name, phone=phone)
    await state.set_state(None)
    await m.answer("Спасибо!", reply_markup=menu_kb())
    await send_summary(m, state)


async def send_summary(m: Message, state: FSMContext):
    d = await state.get_data()
    name, phone = d["name"], d["phone"]
    txt = (f"<b>Проверьте запись</b>\n{d['svc']}\n" + (f"Мастер: {d['master']}\n" if d.get("master") else "")
           + (f"Авто: {d['car']}\n" if d.get("car") else "")
           + f"📅 {fmt_d(datetime.strptime(d['date'], '%Y-%m-%d'))} в {d['time']}\n📞 {name}, {phone}"
           + (f"\n💬 «{d['wish']}»" if d.get("wish") else ""))
    rows = [[("✅ Подтвердить", "ok"), ("✏️ Изменить", "book")]]
    if not d.get("wish"):
        rows.append([("💬 Комментарий для мастера" if AUTO else "💬 Пожелание мастеру", "wish")])
    await m.answer(txt, reply_markup=ikb(rows))


@router.callback_query(F.data == "wish")
async def wish_ask(q: CallbackQuery, state: FSMContext):
    await q.answer()
    await state.set_state(Book.wish)
    await q.message.answer("Напишите пожелание — мастер увидит его заранее.")


@router.message(Book.wish)
async def wish_got(m: Message, state: FSMContext):
    await state.update_data(wish=(m.text or "")[:300])
    await state.set_state(None)
    await send_summary(m, state)


@router.callback_query(F.data == "ok")
async def confirm(q: CallbackQuery, state: FSMContext, bot: Bot):
    d = await state.get_data()
    if not d.get("time"):
        return await q.answer("Запись устарела, начните заново", show_alert=True)
    if d["time"] in db.taken_times(d["date"], d.get("master")):
        await q.answer()
        return await q.message.answer("Это время только что заняли 😔 Выберите другое:", reply_markup=calendar_kb())
    bid = db.add(q.from_user.id, d)
    await state.clear()
    await q.answer("Готово!")
    dd = fmt_d(datetime.strptime(d["date"], "%Y-%m-%d"))
    await q.message.edit_text(f"✅ <b>Вы записаны!</b>\n{d['svc']}\n📅 <b>{dd}, {d['time']}</b>\n📍 {C['address']}, {C['city']}",
                              reply_markup=booking_kb(bid))
    await q.message.answer("🔔 Напомню за 2 часа до визита.")
    if C.get("bookingUrl"):
        await q.message.answer(f"Расписание ведётся в {C.get('bookingName', 'онлайн-записи')}:",
                               reply_markup=ikb([[(f"Открыть {C.get('bookingName', 'запись')}", "url:" + C["bookingUrl"])]]))
    await notify(bot, f"🆕 <b>Новая запись</b>\n{d['svc']}" + (f"\nМастер: {d['master']}" if d.get("master") else "")
                 + (f"\nАвто: {d['car']}" if d.get("car") else "") + (f"\n💬 «{d['wish']}»" if d.get("wish") else "") + f"\n📅 {dd}, {d['time']}\n👤 {d['name']}, {d['phone']}",
                 ikb([[("✅ Подтвердить", f"aok:{bid}")]]))


@router.callback_query(F.data.startswith("aok:"))
async def admin_ok(q: CallbackQuery, bot: Bot):
    b = db.get(int(q.data[4:]))
    await q.answer("Подтверждено")
    await q.message.edit_reply_markup(reply_markup=None)
    if b and b["status"] == "active":
        await bot.send_message(b["user_id"], f"✅ Администратор подтвердил запись: <b>{b['date']} {b['time']}</b>. До встречи!")


@router.callback_query(F.data.startswith("rs:"))
async def resched(q: CallbackQuery, state: FSMContext):
    b = db.get(int(q.data[3:]))
    await q.answer()
    if not b or b["status"] != "active" or b["user_id"] != q.from_user.id:
        return await q.message.answer("Эта запись уже неактуальна.")
    await state.set_data({"resched": b["id"], "svc": b["svc"]})
    await q.message.answer(f"Перенос «{b['svc']}». Выберите новый день:", reply_markup=calendar_kb())


@router.callback_query(F.data.startswith("cx:"))
async def cancel_ask(q: CallbackQuery):
    await q.answer()
    await q.message.answer("Точно отменить запись?", reply_markup=ikb([[("Да, отменить", "cy:" + q.data[3:]), ("Нет", "cn")]]))


@router.callback_query(F.data.startswith("cy:"))
async def cancel_yes(q: CallbackQuery, bot: Bot):
    b = db.get(int(q.data[3:]))
    await q.answer()
    if not b or b["user_id"] != q.from_user.id or b["status"] != "active":
        return await q.message.edit_text("Эта запись уже отменена.")
    db.set_status(b["id"], "cancelled")
    await q.message.edit_text("Запись отменена. Спасибо, что предупредили!", reply_markup=ikb([[("📅 Записаться снова", "book")]]))
    await notify(bot, f"❌ <b>Отмена</b>\n{b['svc']} · {b['date']} {b['time']}\n👤 {b['name']}, {b['phone']}")


@router.callback_query(F.data == "cn")
async def cancel_no(q: CallbackQuery):
    await q.answer("Оставили как есть")
    await q.message.delete()


@router.message(Command("prices"))
@router.message(F.text.contains("Услуги"))
async def prices(m: Message):
    txt = "\n\n".join(f"<b>{s['cat']}</b>\n" + "\n".join(f"• {it['n']} — {price_of(it)}" for it in s["items"]) for s in C["services"])
    await m.answer(txt, reply_markup=ikb([[("📅 Записаться", "book")]]))


@router.message(Command("address"))
@router.message(F.text.contains("Адрес"))
async def address(m: Message):
    await m.answer(f"📍 <b>{C['address']}</b>, {C['city']}\n🕘 {C['hours']}",
                   reply_markup=ikb([[("🗺 Открыть в Яндекс Картах", "url:" + C["mapUrl"])]]))


@router.message(Command("admin"))
@router.message(F.text.contains("Администратор"))
async def admin_contact(m: Message):
    rows = []
    if C.get("ig"):
        rows.append([("Instagram", "url:" + C["ig"])])
    if C.get("tg"):
        rows.append([("Telegram", "url:" + C["tg"])])
    rows.append([("✍️ Задать вопрос здесь", "ask")])
    await m.answer(f"💬 Администратор: {C['phone']}\n🕘 {C['hours']}", reply_markup=ikb(rows))


@router.callback_query(F.data == "ask")
async def ask(q: CallbackQuery, state: FSMContext):
    await q.answer()
    await state.set_state(Book.question)
    await q.message.answer("Напишите вопрос одним сообщением — перешлю администратору.")


@router.message(Book.question)
async def question(m: Message, state: FSMContext, bot: Bot):
    await state.set_state(None)
    await notify(bot, f"❓ <b>Вопрос от клиента</b> (id {m.from_user.id}, @{m.from_user.username or '—'})\n«{m.text}»\n\nОтветьте реплаем на это сообщение — бот перешлёт.")
    await m.answer("📨 Передал администратору. Ответ придёт сюда.")


@router.message(Command("my"))
@router.message(F.text.contains("Мои записи"))
async def my(m: Message):
    rows = db.active_for(m.from_user.id)
    if not rows:
        return await m.answer("Активных записей пока нет.", reply_markup=ikb([[("📅 Записаться", "book")]]))
    for b in rows:
        await m.answer(f"🗂 <b>{b['svc']}</b>\n📅 {b['date']} {b['time']}", reply_markup=booking_kb(b["id"]))


@router.message(F.text.contains("Фото-заявка"))
async def photo_req(m: Message, state: FSMContext):
    await state.set_state(Book.photo)
    await m.answer("📷 Пришлите 1–3 фото повреждения (общий план и крупно).")


@router.message(Book.photo, F.photo)
async def photo_got(m: Message, state: FSMContext):
    await state.update_data(photo=m.photo[-1].file_id)
    await state.set_state(Book.photo_note)
    await m.answer("Фото получил 👍 Коротко опишите, что случилось и какая машина.")


@router.message(Book.photo_note)
async def photo_note(m: Message, state: FSMContext, bot: Bot):
    d = await state.get_data()
    await state.set_state(None)
    if ADMIN_CHAT_ID:
        await bot.send_photo(ADMIN_CHAT_ID, d["photo"], caption=f"📷 <b>Фото-заявка</b> (id {m.from_user.id}, @{m.from_user.username or '—'})\n«{m.text}»\nОтветьте реплаем — бот перешлёт.")
    await m.answer("✅ Заявка у мастера. Предварительная оценка придёт сюда. Точная стоимость — после осмотра.")


@router.message(Command("today"))
async def today(m: Message):
    if m.chat.id != ADMIN_CHAT_ID:
        return
    rows = db.for_date(now().strftime("%Y-%m-%d"))
    await m.answer("\n".join(f"{b['time']} — {b['svc']} · {b['name']} {b['phone']}" for b in rows) or "На сегодня записей нет.")


@router.message(F.reply_to_message, F.chat.id == ADMIN_CHAT_ID)
async def admin_reply(m: Message, bot: Bot):
    """Админ отвечает реплаем на вопрос/фото-заявку → бот пересылает клиенту (id берём из текста уведомления)."""
    src = m.reply_to_message.text or m.reply_to_message.caption or ""
    uid = re.search(r"id (\d+)", src)
    if uid:
        await bot.send_message(int(uid.group(1)), f"💬 Ответ администратора:\n{m.text}")
        await m.reply("Отправлено клиенту ✅")


@router.callback_query(F.data == "noop")
async def noop(q: CallbackQuery):
    await q.answer("Нет свободного времени")


@router.message()
async def fallback(m: Message):
    await m.answer("Я бот записи и лучше всего понимаю кнопки 🙂", reply_markup=menu_kb())


# ---------------- admin notify & reminders ----------------
async def notify(bot: Bot, text: str, kb=None):
    if ADMIN_CHAT_ID:
        await bot.send_message(ADMIN_CHAT_ID, text, reply_markup=kb)


async def reminders(bot: Bot):
    while True:
        try:
            for b in db.due_reminders(now() + REMIND_BEFORE):
                await bot.send_message(b["user_id"], f"⏰ <b>Напоминание</b>\nСегодня в <b>{b['time']}</b> — {b['svc']}.\n📍 {C['address']}",
                                       reply_markup=booking_kb(b["id"]))
                db.mark_reminded(b["id"])
        except Exception:  # noqa: BLE001 — не роняем цикл
            logging.exception("reminders")
        await asyncio.sleep(60)


async def main():
    if not TOKEN:
        raise SystemExit("Нет BOT_TOKEN. См. README.md")
    logging.basicConfig(level=logging.INFO)
    db.init(BASE / "data" / f"{BUSINESS}.sqlite3")
    from aiogram.client.default import DefaultBotProperties
    bot = Bot(TOKEN, default=DefaultBotProperties(parse_mode="HTML"))
    await bot.set_my_commands([BotCommand(command=c, description=d) for c, d in [
        ("start", "Перезапустить"), ("book", "Записаться"), ("prices", "Услуги и цены"),
        ("address", "Адрес и часы"), ("my", "Мои записи"), ("admin", "Связаться с администратором")]])
    dp = Dispatcher()
    dp.include_router(router)
    asyncio.create_task(reminders(bot))
    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
