# Icyflamze PersonaEngine v0.1

Local-first social content engine for the Icyflamze brand. Generate 3 on-brand posts per session, manage them in a searchable library, and track weekly output — all at $0 cost with no backend.

## Install

```bash
npm install
```

## Run

```bash
npm run dev
```

Opens at: http://localhost:5173

## Test

```bash
npx vitest run
```

## Stack

- Vite 5 + React 18
- Tailwind CSS v4
- localStorage (no backend, no database, no paid APIs)

## Features

| Feature | Details |
|---|---|
| Generate | 3 posts from mood + voice (Ice/Flamze/Both) + platform + context |
| PersonaEngine | Hardcoded voice templates — no API calls |
| Post Cards | Copy, edit, change status (Draft/Posted/Archived) |
| Library | Search + filter by voice, mood, platform, status |
| Stats | Weekly totals, voice distribution, mood distribution |
| Storage | All posts persist in `localStorage`, seeded from `data/posts.json` |

## Voices

- **Ice** — calculated, cold, disciplined
- **Flamze** — passionate, expressive, fire energy
- **Both** — duality, 🧊🔥 together

## Moods

Inspired / Gritty / Reflective / Hyped / Cold
