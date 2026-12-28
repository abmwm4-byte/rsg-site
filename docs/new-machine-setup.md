# Переезд проекта на новый компьютер

> Чек-лист под macOS. После выполнения любой ИИ-агент (Codex и др.) сможет работать в репо — он прочитает `AGENTS.md` и `docs/handover.md` сам.

## 1. Установить инструменты

```bash
xcode-select --install          # git и инструменты командной строки
brew install node@22            # Node >= 22.12 требуется проекту (см. engines в package.json)
brew install gh                 # GitHub CLI для доступа к репо
pip3 install Pillow             # блюр номеров на фото (конвейер кейсов)
```

`sips` (ресайз/поворот/EXIF) встроен в macOS — ничего ставить не надо.

## 2. Доступ к GitHub

```bash
gh auth login                   # под аккаунтом abmwm4-byte (пользователь-помощник)
```

## 3. Склонировать и собрать

```bash
git clone https://github.com/abmwm4-byte/rsg-site.git
cd rsg-site
npm ci                          # ТОЛЬКО npm ci, не npm install/update — версии запинены
npm run build                   # проверка: сборка должна пройти без ошибок
```

**Не устанавливать другую версию Astro.** В проекте Astro 7.1.6 + адаптер `@astrojs/cloudflare` 14.1.7 — пара жёстко связана (подробности в ловушках handover). Версии берутся из `package-lock.json`.

## 4. Codex

Ничего специального: Codex читает `AGENTS.md` в корне репо — там правила проекта (версии, контент, фото-конвейер, секреты). Полный контекст — `docs/handover.md`.

## 5. Что НЕ переносится через git (перекинуть вручную, если нужно)

- `.env.case-token` — токен публикации кейсов из CRM. Нужен только для локального запуска `scripts/publish-cases.mjs`; расписание работает из GitHub Action secrets без него. Если нужен — скопировать файл со старой машины (он в gitignore)
- Папки `rsg-case-*` с сырыми фото — лежат рядом с репо на старой машине (`~/Documents/kimi/workspace/`), в git их нет. Новые кейсы по текущему процессу идут через CRM — сырые папки нужны только как архив

## 6. Проверка, что всё работает

```bash
npm run build && echo OK        # сборка
git pull --ff-only              # синхронизация
```

Дальше обычный цикл: правки → `npm run build` → commit → push в `main` → сайт обновится сам за ~2 мин.
