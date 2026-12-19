// Veritabanı bağlantısının testleri: eski şemalı dosyaların güncellenmesi.
import { DatabaseSync } from "node:sqlite";
import { describe, expect, test } from "vitest";
import { getDb } from "@/lib/db";
import { createEvent, getEventDetail } from "@/lib/services";
import { setupTemporaryDatabase, unwrap, validEvent } from "./helpers";

setupTemporaryDatabase();

// Açıklama kolonu eklenmeden önceki events tablosu.
function createOldDatabase(path: string) {
  const db = new DatabaseSync(path);
  db.exec(`
    CREATE TABLE events (
      id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      date TEXT NOT NULL,
      location TEXT NOT NULL,
      capacity INTEGER NOT NULL,
      created_at TEXT NOT NULL
    );
    INSERT INTO events (title, date, location, capacity, created_at)
    VALUES ('Eski Etkinlik', '2030-01-01', 'İzmir', 10, '2026-01-01T00:00:00Z');
  `);
  db.close();
}

describe("veritabanı geçişi", () => {
  test("eski veritabanına açıklama kolonu eklenir, eski veri korunur", () => {
    createOldDatabase(process.env.DATABASE_PATH!);

    const columns = getDb().prepare("PRAGMA table_info(events)").all();
    expect(columns.map((column) => column.name)).toContain("description");

    const old = unwrap(getEventDetail(1)).event;
    expect(old).toMatchObject({ title: "Eski Etkinlik", description: null });

    const created = unwrap(createEvent({ ...validEvent, description: "Yeni" }));
    expect(created.description).toBe("Yeni");
  });
});
