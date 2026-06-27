# Aura Beauty Landing

Статический лендинг для портфолио: студия красоты Aura Beauty.

## Локальный запуск

```bash
cd "/Users/vyacheslavbabenko/Documents/Codex/My Landing Portfolio/Aura_beauty"
python3 -m http.server 8080
```

Открыть: `http://127.0.0.1:8080`

## Docker

```bash
docker compose up --build
```

Открыть: `http://127.0.0.1:8080`

## Vercel

Production URL: https://aura-beauty-pearl.vercel.app

Project: `slavabprojects/aura-beauty`

Для повторного деплоя можно запускать `pnpm dlx vercel --prod` из этой папки.

## Telegram-запись

Форма отправляет заявку в `/api/booking`. Перед production-деплоем добавьте в
настройках проекта Vercel две переменные окружения:

```text
TELEGRAM_BOT_TOKEN
TELEGRAM_CHAT_ID
```

Файл `.env.example` содержит только названия. Настоящие данные нельзя коммитить.
