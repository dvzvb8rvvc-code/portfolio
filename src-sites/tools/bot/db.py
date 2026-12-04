"""SQLite-хранилище записей. Один файл БД на бизнес: data/<slug>.sqlite3"""
import sqlite3
from datetime import datetime
from pathlib import Path

_con: sqlite3.Connection | None = None


def init(path: Path):
    global _con
    path.parent.mkdir(parents=True, exist_ok=True)
    _con = sqlite3.connect(path)
    _con.row_factory = sqlite3.Row
    _con.execute("""CREATE TABLE IF NOT EXISTS bookings(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        svc TEXT, master TEXT, car TEXT, wish TEXT,
        date TEXT NOT NULL, time TEXT NOT NULL,
        name TEXT, phone TEXT,
        status TEXT NOT NULL DEFAULT 'active',
        reminded INTEGER NOT NULL DEFAULT 0,
        created TEXT NOT NULL)""")
    _con.commit()


def add(user_id: int, d: dict) -> int:
    cur = _con.execute("INSERT INTO bookings(user_id,svc,master,car,wish,date,time,name,phone,created) VALUES(?,?,?,?,?,?,?,?,?,?)",
                       (user_id, d.get("svc"), d.get("master"), d.get("car"), d.get("wish"), d["date"], d["time"],
                        d.get("name"), d.get("phone"), datetime.utcnow().isoformat()))
    _con.commit()
    return cur.lastrowid


def get(bid: int):
    r = _con.execute("SELECT * FROM bookings WHERE id=?", (bid,)).fetchone()
    return dict(r) if r else None


def taken_times(date: str, master: str | None = None) -> set[str]:
    """Занятые слоты на дату. С мастером — только его занятость (плюс записи «к любому мастеру» не учитываются)."""
    if master:
        q = _con.execute("SELECT time FROM bookings WHERE date=? AND status='active' AND master=?", (date, master))
    else:
        q = _con.execute("SELECT time FROM bookings WHERE date=? AND status='active'", (date,))
    return {r[0] for r in q}


def for_date(date: str):
    return [dict(r) for r in _con.execute("SELECT * FROM bookings WHERE date=? AND status='active' ORDER BY time", (date,))]


def active_for(user_id: int):
    return [dict(r) for r in _con.execute("SELECT * FROM bookings WHERE user_id=? AND status='active' AND date>=date('now') ORDER BY date,time", (user_id,))]


def set_status(bid: int, status: str):
    _con.execute("UPDATE bookings SET status=? WHERE id=?", (status, bid)); _con.commit()


def reschedule(bid: int, date: str, time: str):
    _con.execute("UPDATE bookings SET date=?, time=?, reminded=0 WHERE id=?", (date, time, bid)); _con.commit()


def due_reminders(until: datetime):
    """Активные записи, которые начнутся до `until` (локальное время) и ещё не получили напоминание."""
    rows = _con.execute("SELECT * FROM bookings WHERE status='active' AND reminded=0").fetchall()
    out = []
    for r in rows:
        start = datetime.strptime(f"{r['date']} {r['time']}", "%Y-%m-%d %H:%M")
        if start <= until:
            out.append(dict(r))
    return out


def mark_reminded(bid: int):
    _con.execute("UPDATE bookings SET reminded=1 WHERE id=?", (bid,)); _con.commit()
