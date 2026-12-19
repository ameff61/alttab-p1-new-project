# AGENTS

Etkinlik Kayıt: Next.js (App Router) + TypeScript + SQLite ile küçük bir etkinlik kayıt uygulaması.

## Mimari

Her istek şu sırayı izler: **sayfa / form / API → `services.ts` → `repository.ts` → SQLite**.

- `src/lib/validation.ts` — ham veri doğrulaması; hem formlar hem API aynı kuralları kullanır
- `src/lib/services.ts` — iş kuralları; `Result<T>` döndürür (`invalid` / `not_found` / `conflict`)
- `src/lib/repository.ts` — tüm SQL sorguları; iş kuralı yazılmaz
- `src/lib/db.ts` — `node:sqlite` (DatabaseSync) bağlantısı; `DATABASE_PATH` ile dosya yolu değişir
- `src/lib/http.ts` — API yanıt yardımcıları; hatalar hep `{ "errors": [...] }` biçiminde

## Kurallar

- Kullanıcıya görünen tüm metinler ve hata mesajları Türkçe.
- API katmanı iş kuralı içermez; `services.ts` fonksiyonlarını çağırıp `toResponse` ile döner.
- Doğrulama `validation.ts` içinde kalır; servis doğrulanmış veriyi kullanır.
- SQL yalnızca `repository.ts` içinde yazılır.
- Testler gerçek takvime bağlı olmasın; "bugün" gereken kurallar parametre alınabilir olmalı.

## Komutlar

```bash
npm install
npm run seed      # data/app.db'yi sıfırlayıp örnek veri yükler (mevcut veriyi siler)
npm run dev       # geliştirme sunucusu
npm test          # vitest
npm run lint      # eslint
npm run typecheck # tsc --noEmit
npm run build     # next build
npm run format    # prettier --write .
```

Değişiklik bitmeden önce `npm test`, `npm run lint`, `npm run typecheck` ve `npm run build` çalıştır; hepsi yeşil olmalı.
