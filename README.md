# PitchLab — Football Analytics & Predictions

Личный сайт для анализа матчей и прогнозов.  
Тёмная спортивная тема · Европа / Азия / Северная и Южная Америка.

## Стек

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS 4**
- Данные: football-data.org · API-Football · PitchAPI

## Быстрый старт

```bash
npm install
cp .env.example .env.local   # потом впиши ключи
npm run dev
```

Открой http://localhost:3000

## API-ключи (бесплатно)

### 1. football-data.org
- https://www.football-data.org/client/register
- `FOOTBALL_DATA_TOKEN=`

### 2. API-Football
- https://www.api-football.com/
- `API_FOOTBALL_KEY=` (100 req/day free)

### 3. PitchAPI
- https://pitchapi.dev/get-api-key
- `PITCHAPI_KEY=` (15k req/day + xG)

**Никогда не коммить ключи в репозиторий.** Только в `.env.local` (он в .gitignore).

## Структура

```
src/
  app/           — страницы
  components/    — Navbar, MatchCard
  lib/           — api.ts, leagues.ts
```

## Деплой

Vercel: `npx vercel` + env variables в настройках проекта.
