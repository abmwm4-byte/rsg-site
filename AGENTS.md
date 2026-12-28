# RSG Group — правила проекта (читать первым)

Полный контекст: `docs/handover.md`. Переезд на новую машину: `docs/new-machine-setup.md`.

- **Не обновлять зависимости.** Astro запинен на 7.1.6, адаптер `@astrojs/cloudflare` — на 14.1.7 (14.2.0 несовместима, сборка падает с MISSING_EXPORT). Установка — только `npm ci`, никаких `npm update` / смены мажорных версий.
- **Контент:** все контакты/цены/услуги — в `src/data/site.ts`. Кейсы — content collection `src/content/cases/*.md` (схема в `src/content.config.ts`).
- **Правила контента:** только реальные факты от владельца (Влада) — цены, сроки, истории. Ничего не выдумывать. «Проверили на машине» писать, только если реально проверяли на машине. Указывать формат работы: «машина у нас» или «привезли снятый узел».
- **Фото-конвейер:** только реальные фото. HEIC→JPEG через `sips`; поворот пикселей (`sips -r`) ДО среза EXIF; блюрить номера авто и лица; конвертация в WebP quality 82 (`sharp`). Исключение: `workshop-engine.jpg` — JPEG для og:image. Тамбнейлы делает `scripts/make-thumbs.mjs` при билде.
- **Кейс-конвейер:** черновики приходят из CRM в `/api/case-import` → KV → ручная проверка (approved) → публикация `node scripts/publish-cases.mjs` (GitHub Action: пн/чт). Ручной кейс: `.md` по образцу существующих + фото по конвейеру → `npm run build` → push.
- **Секреты:** ничего не коммитить — токены (CASE_IMPORT_TOKEN, телеграм-бот) живут в env/Cloudflare secrets/GitHub Action secrets. `.env.case-token` в gitignore.
- **Деплой:** push в `main` → Cloudflare Workers Builds (~2 мин). Перед важными правками проверять сборку локально: `npm run build`.
- Не удалять: `public/yandex_45e69e04f50552c0.html` (подтверждение Яндекс Вебмастера).

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
