"""Local demonstration API. Run with python3 server.py."""
import json
import sqlite3
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

DATABASE = Path(__file__).with_name("tasks.sqlite3")


class Tasks(BaseHTTPRequestHandler):
    def reply(self, status, value):
        body = json.dumps(value).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def handle_task(self):
        parts = urlsplit(self.path).path.strip("/").split("/")
        if parts[:2] != ["api", "tasks"] or len(parts) > 3:
            return self.reply(404, {"error": "Unknown endpoint"})
        task_id = None
        if len(parts) == 3:
            if not parts[2].isascii() or not parts[2].isdigit() or len(parts[2]) > 18:
                return self.reply(404, {"error": "Task not found"})
            task_id = int(parts[2])
        with sqlite3.connect(DATABASE) as db:
            db.row_factory = sqlite3.Row
            def record(row):
                return dict(row, done=bool(row["done"]))
            if self.command == "GET" and task_id is None:
                rows = db.execute("SELECT * FROM tasks ORDER BY id")
                return self.reply(200, [record(row) for row in rows])
            if self.command in ("POST", "PATCH"):
                try:
                    size = int(self.headers.get("Content-Length", "0"))
                    if not 0 < size <= 8192:
                        raise ValueError
                    data = json.loads(self.rfile.read(size))
                    if not isinstance(data, dict):
                        raise ValueError
                except (ValueError, UnicodeError):
                    return self.reply(400, {"error": "Expected a small JSON object"})
            if self.command == "POST" and task_id is None:
                title = data.get("title")
                if not isinstance(title, str) or not 1 <= len(title.strip()) <= 200:
                    return self.reply(400, {"error": "Enter a title of 1–200 characters"})
                task_id = db.execute("INSERT INTO tasks(title) VALUES (?)", (title.strip(),)).lastrowid
            elif self.command == "PATCH" and task_id is not None:
                if type(data.get("done")) is not bool:
                    return self.reply(400, {"error": "Expected a boolean done field"})
                db.execute("UPDATE tasks SET done=? WHERE id=?", (data["done"], task_id))
            elif self.command != "GET":
                return self.reply(405, {"error": "Method not supported here"})
            row = db.execute("SELECT * FROM tasks WHERE id=?", (task_id,)).fetchone()
            if row is None:
                return self.reply(404, {"error": "Task not found"})
            db.commit()
            return self.reply(201 if self.command == "POST" else 200, record(row))

    do_GET = do_POST = do_PATCH = handle_task


if __name__ == "__main__":
    with sqlite3.connect(DATABASE) as db:
        db.execute("CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY, title TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0)")
    print("Task API on http://127.0.0.1:8000", flush=True)
    ThreadingHTTPServer(("127.0.0.1", 8000), Tasks).serve_forever()
