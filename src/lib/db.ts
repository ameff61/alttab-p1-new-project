// SQLite bağlantısını açar ve tabloları ilk bağlantıda oluşturur.
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";

const CREATE_TABLES = `
  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    date TEXT NOT NULL,
    location TEXT NOT NULL,
    capacity INTEGER NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS registrations (
    id INTEGER PRIMARY KEY,
    event_id INTEGER NOT NULL REFERENCES events (id),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    checked_in_at TEXT,
    created_at TEXT NOT NULL
  );
`;

let connection: DatabaseSync | undefined;

// Kolon eklenmeden önce oluşturulmuş veritabanlarına eksik kolonları ekler.
function migrate(db: DatabaseSync): void {
  const columns = db.prepare("PRAGMA table_info(events)").all();
  if (!columns.some((column) => column.name === "description")) {
    db.exec("ALTER TABLE events ADD COLUMN description TEXT");
  }
}

// Açık bağlantıyı döndürür; yoksa yeni bağlantı açar.
export function getDb(): DatabaseSync {
  if (!connection) {
    const path = process.env.DATABASE_PATH ?? "data/app.db";
    mkdirSync(dirname(path), { recursive: true });
    connection = new DatabaseSync(path);
    connection.exec(CREATE_TABLES);
    migrate(connection);
  }
  return connection;
}

export function closeDb(): void {
  connection?.close();
  connection = undefined;
}
