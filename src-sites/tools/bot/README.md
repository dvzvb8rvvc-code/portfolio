# Telegram-бот записи (aiogram 3 + SQLite)

Настоящая версия демо `/portfolio/bot/?b=<slug>`. Один процесс = один бизнес.

Что умеет: /start с адресом и часами → категория → услуга → мастер (если есть в конфиге) → день (7 дней) → свободное время
(рабочие часы минус занятые записи) → контакт (кнопка «Отправить номер») → пожелание мастеру (опционально) → подтверждение.
Плюс «⚡ Кто свободен» (ближайшие окна каждого мастера), быстрые кнопки `quick` («4 руки», «Забрать колёса с хранения»),
«Услуги и цены», «Адрес и часы», «Администратор» (вопрос пересылается админу, ответ реплаем уходит клиенту), «Мои записи»,
перенос/отмена, напоминание за 2 часа, «Фото-заявка» для автосервисов, `/today` — записи на сегодня (только в админ-чате).
Админу в `ADMIN_CHAT_ID` приходят: новая запись (кнопка «Подтвердить» → клиенту уходит подтверждение), перенос, отмена, вопрос, фото-заявка.

## 1. Токен бота (2 минуты)
1. В Telegram открыть **@BotFather** → `/newbot` → имя (например «Hey beauty — запись») → username, оканчивается на `bot`.
2. BotFather пришлёт токен вида `123456:ABC...` — это **секрет**, не коммитить и не отправлять в чаты.
3. Там же: `/setuserpic` (логотип), `/setdescription` (текст «Что умеет этот бот?»), `/setabouttext`.

## 2. ADMIN_CHAT_ID (куда слать уведомления)
- Лично владельцу: владелец пишет боту `/start`, затем открыть `https://api.telegram.org/bot<TOKEN>/getUpdates` → `message.chat.id`.
- В группу администраторов: добавить бота в группу, написать в ней сообщение, взять `chat.id` (отрицательное число) там же.

## 3. Конфиг бизнеса
Конфиги ведутся в одном месте — `src/sites/bot/configs.js` (их же использует демо). Выгрузить в JSON:
```bash
cd src-sites
node tools/bot/export_config.mjs heybeauty      # → tools/bot/businesses/heybeauty.json
```
Перед запуском у реального клиента заменить в JSON: `work`/`days` на настоящий график, проверить цены и мастеров с владельцем.

## 4. Запуск локально
```bash
cd src-sites/tools/bot
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
export BOT_TOKEN=123456:ABC...  ADMIN_CHAT_ID=123456789  BUSINESS=heybeauty  TZ_OFFSET_H=3
python bot.py
```
БД создаётся в `data/<slug>.sqlite3` (папка в .gitignore). Бот работает через long polling — белый IP и домен не нужны.

## 5. Хостинг (дёшево / бесплатно)
| Вариант | Цена | Комментарий |
|---|---|---|
| Свой VPS (Hetzner CX22, Aeza, VDSina, hoster.by) | ~€4–5/мес | Надёжнее всего; на одном VPS живут 10+ ботов (по процессу на бизнес). |
| Oracle Cloud Always Free (ARM VM) | 0 | Бесплатно навсегда, но регистрация с картой и бывают отказы по региону. |
| Fly.io / Railway / Render | 0–5 $/мес | Бесплатные лимиты меняются; для SQLite нужен persistent volume. |
| Домашний ПК / Raspberry Pi | 0 | Только для теста — бот спит, когда выключен компьютер. |

Автозапуск на VPS (systemd), `/etc/systemd/system/bot-heybeauty.service`:
```ini
[Unit]
Description=bot heybeauty
After=network-online.target
[Service]
WorkingDirectory=/opt/bots/tools/bot
Environment=BOT_TOKEN=... ADMIN_CHAT_ID=... BUSINESS=heybeauty TZ_OFFSET_H=3
ExecStart=/opt/bots/tools/bot/.venv/bin/python bot.py
Restart=always
[Install]
WantedBy=multi-user.target
```
`sudo systemctl enable --now bot-heybeauty` · логи: `journalctl -u bot-heybeauty -f`.
Секреты лучше держать в `EnvironmentFile=/opt/bots/heybeauty.env` (chmod 600), шаблон — `.env.example`.

## 6. Что доработать под клиента
- Если у салона есть DIKIDI/timefree — либо бот ведёт кнопкой в их запись (`bookingUrl` в конфиге), либо бот ведёт
  свою запись в SQLite. Автоматической синхронизации с DIKIDI в скелете нет (публичного API для этого нет).
- Расписание мастеров по дням/перерывам — сейчас общий график `work`/`days`; занятость считается по мастеру.
- Бэкап `data/*.sqlite3` (cron + копия раз в сутки).
