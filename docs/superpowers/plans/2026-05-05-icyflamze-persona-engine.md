# Icyflamze PersonaEngine v0.1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a mobile-first, $0-cost local content engine that generates Icyflamze-voice social posts from mood + context inputs and manages them in a searchable library.

**Architecture:** Vite + React frontend with Tailwind v4 for styling. All posts stored in browser localStorage, seeded from a static `data/posts.json` file. A pure-JS PersonaEngine function simulates AI post generation using hardcoded voice templates — no API calls required.

**Tech Stack:** Vite 5, React 18, Tailwind CSS v4 (@tailwindcss/vite), localStorage, Vitest (unit tests for pure functions)

---

## File Map

```
~/Projects/Icyflamze_PersonaEngine_v0.1/
├── docs/superpowers/plans/             ← This file
├── public/
├── src/
│   ├── components/
│   │   ├── NavBar.jsx                  ← Bottom nav: Generate / Library / Stats tabs
│   │   ├── InputPanel.jsx             ← Mood/voice/platform/context selectors + Generate button
│   │   ├── PostCard.jsx               ← Single post card: content, copy, edit, status, timestamp
│   │   ├── PostCards.jsx              ← Container showing 3 generated post cards
│   │   ├── Library.jsx                ← All saved posts with search + filters
│   │   └── WeeklyView.jsx             ← Stats: totals, voice dist, mood dist
│   ├── engine/
│   │   └── personaEngine.js           ← Pure function: {mood,voice,platform,context} → Post[3]
│   ├── hooks/
│   │   └── usePosts.js                ← React hook: CRUD over localStorage post store
│   ├── utils/
│   │   └── storage.js                 ← localStorage read/write helpers
│   ├── App.jsx                        ← Root: tab state, view orchestration
│   ├── main.jsx                       ← Vite entry point
│   └── index.css                      ← Tailwind v4 import + @utility definitions
├── data/
│   └── posts.json                     ← Seed data (imported as static asset; localStorage is runtime)
├── .gitignore
├── package.json
├── vite.config.js
├── index.html
└── README.md
```

---

### Task 1: Project Scaffold

**Files:**
- Create: `~/Projects/Icyflamze_PersonaEngine_v0.1/` (Vite React project)
- Modify: `vite.config.js` — add @tailwindcss/vite plugin
- Modify: `src/index.css` — replace with Tailwind v4 import
- Create: `data/` folder and `data/posts.json`

- [ ] **Step 1: Scaffold Vite React project**

Run in: System Terminal (in `~/Projects/`)
```bash
cd ~/Projects
npm create vite@latest Icyflamze_PersonaEngine_v0.1 -- --template react
cd Icyflamze_PersonaEngine_v0.1
```
Expected: Vite project created with React template.

- [ ] **Step 2: Install Tailwind v4 and Vitest**

Run in: project root
```bash
npm install
npm install -D tailwindcss @tailwindcss/vite vitest @vitest/ui
```
Expected: `node_modules` populated, no errors.

- [ ] **Step 3: Configure Tailwind v4 in vite.config.js**

Replace `vite.config.js` contents:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: true,
  },
})
```

- [ ] **Step 4: Replace src/index.css with Tailwind v4 import**

Replace `src/index.css` entirely:
```css
@import "tailwindcss";

@utility scrollbar-thin {
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.1) transparent;
}

@layer base {
  body {
    background-color: #0a0a0a;
    color: #f5f5f5;
    font-family: 'Inter', system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
}
```

- [ ] **Step 5: Delete Vite boilerplate**

```bash
rm src/App.css
```

- [ ] **Step 6: Create data/ directory and seed file**

```bash
mkdir -p data
```

Create `data/posts.json`:
```json
[
  {
    "id": "seed-001",
    "mood": "Inspired",
    "voice": "Ice",
    "platform": "X",
    "context": "Early morning grind session",
    "content": "5am. No alarm. No excuses. The work doesn't wait — neither do I. #Icyflamze",
    "timestamp": "2026-05-01T05:00:00.000Z",
    "status": "Posted"
  },
  {
    "id": "seed-002",
    "mood": "Reflective",
    "voice": "Flamze",
    "platform": "Instagram",
    "context": "Looking back at the journey",
    "content": "Every closed door was direction, not rejection. I had to lose the version of me that needed validation to find the version that creates it.\n\nStay rooted. Stay moving. 🔥\n\n#Icyflamze #Flamze #GrowthMindset #NigerianHipHop",
    "timestamp": "2026-05-02T18:30:00.000Z",
    "status": "Posted"
  },
  {
    "id": "seed-003",
    "mood": "Gritty",
    "voice": "Both",
    "platform": "TikTok",
    "context": "Studio session late night",
    "content": "POV: It's 2am and the beat just hit different. Ice mode activated. Flamze took over. New record incoming — y'all not ready 🧊🔥",
    "timestamp": "2026-05-03T02:15:00.000Z",
    "status": "Draft"
  },
  {
    "id": "seed-004",
    "mood": "Hyped",
    "voice": "Flamze",
    "platform": "Instagram",
    "context": "Release week energy",
    "content": "Release week. The EP is locked. The vision is clear. This is just the beginning of what Flamze sounds like at full power. Watch this space. 🔥🔥🔥\n\n#Icyflamze #EP #NigerianHipHop #NewMusic",
    "timestamp": "2026-05-04T12:00:00.000Z",
    "status": "Draft"
  },
  {
    "id": "seed-005",
    "mood": "Cold",
    "voice": "Ice",
    "platform": "X",
    "context": "Competition watching",
    "content": "Everybody's loud until it's time to perform. I let the music speak. Ice cold, always. #Icyflamze",
    "timestamp": "2026-05-05T09:00:00.000Z",
    "status": "Archived"
  }
]
```

- [ ] **Step 7: Add .gitignore**

Create `.gitignore`:
```
node_modules/
dist/
.env
.env.local
.DS_Store
```

- [ ] **Step 8: Verify scaffold builds**

```bash
npm run dev
```
Expected: Vite dev server starts on localhost:5173. Open in browser — default React page renders.

- [ ] **Step 9: Commit**

```bash
git init
git add .
git commit -m "feat: scaffold Vite React + Tailwind v4 project"
```

---

### Task 2: Storage Utilities

**Files:**
- Create: `src/utils/storage.js`
- Create: `src/utils/storage.test.js`

- [ ] **Step 1: Write failing tests for storage**

Create `src/utils/storage.test.js`:
```js
import { describe, it, expect, beforeEach } from 'vitest'
import { loadPosts, savePosts, generateId } from './storage'

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('loadPosts returns empty array when no data stored', () => {
    const posts = loadPosts([])
    expect(posts).toEqual([])
  })

  it('loadPosts returns seed when localStorage is empty', () => {
    const seed = [{ id: '1', content: 'test' }]
    const posts = loadPosts(seed)
    expect(posts).toEqual(seed)
  })

  it('loadPosts returns localStorage data over seed', () => {
    const stored = [{ id: '2', content: 'stored' }]
    localStorage.setItem('icyflamze_posts', JSON.stringify(stored))
    const posts = loadPosts([{ id: '1', content: 'seed' }])
    expect(posts).toEqual(stored)
  })

  it('savePosts persists array to localStorage', () => {
    const posts = [{ id: '1', content: 'hello' }]
    savePosts(posts)
    const raw = localStorage.getItem('icyflamze_posts')
    expect(JSON.parse(raw)).toEqual(posts)
  })

  it('generateId returns unique strings', () => {
    const a = generateId()
    const b = generateId()
    expect(a).not.toBe(b)
    expect(typeof a).toBe('string')
  })
})
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npx vitest run src/utils/storage.test.js
```
Expected: FAIL — storage.js not found.

- [ ] **Step 3: Implement storage.js**

Create `src/utils/storage.js`:
```js
const STORAGE_KEY = 'icyflamze_posts'

export function loadPosts(seedData) {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    if (seedData.length > 0) savePosts(seedData)
    return seedData
  }
  try {
    return JSON.parse(raw)
  } catch {
    return seedData
  }
}

export function savePosts(posts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
}

export function generateId() {
  return `post-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}
```

- [ ] **Step 4: Run tests — expect PASS**

```bash
npx vitest run src/utils/storage.test.js
```
Expected: 5 tests pass.

- [ ] **Step 5: Commit**

```bash
git add src/utils/
git commit -m "feat: add localStorage storage utilities with tests"
```

---

### Task 3: PersonaEngine

**Files:**
- Create: `src/engine/personaEngine.js`
- Create: `src/engine/personaEngine.test.js`

- [ ] **Step 1: Write failing tests**

Create `src/engine/personaEngine.test.js`:
```js
import { describe, it, expect } from 'vitest'
import { generatePosts } from './personaEngine'

describe('personaEngine', () => {
  const baseInput = {
    mood: 'Inspired',
    voice: 'Ice',
    platform: 'X',
    context: 'Morning grind',
  }

  it('returns exactly 3 posts', () => {
    const posts = generatePosts(baseInput)
    expect(posts).toHaveLength(3)
  })

  it('each post has required fields', () => {
    const posts = generatePosts(baseInput)
    posts.forEach(post => {
      expect(post).toHaveProperty('id')
      expect(post).toHaveProperty('mood')
      expect(post).toHaveProperty('voice')
      expect(post).toHaveProperty('platform')
      expect(post).toHaveProperty('context')
      expect(post).toHaveProperty('content')
      expect(post).toHaveProperty('timestamp')
      expect(post).toHaveProperty('status', 'Draft')
    })
  })

  it('posts carry input mood, voice, context', () => {
    const posts = generatePosts(baseInput)
    posts.forEach(post => {
      expect(post.mood).toBe('Inspired')
      expect(post.voice).toBe('Ice')
      expect(post.context).toBe('Morning grind')
    })
  })

  it('posts have unique ids', () => {
    const posts = generatePosts(baseInput)
    const ids = posts.map(p => p.id)
    const unique = new Set(ids)
    expect(unique.size).toBe(3)
  })

  it('platform All generates 3 posts with varied platforms', () => {
    const posts = generatePosts({ ...baseInput, platform: 'All' })
    const platforms = posts.map(p => p.platform)
    expect(platforms).toContain('X')
    expect(platforms).toContain('Instagram')
    expect(platforms).toContain('TikTok')
  })

  it('handles Flamze voice', () => {
    const posts = generatePosts({ ...baseInput, voice: 'Flamze' })
    expect(posts).toHaveLength(3)
  })

  it('handles Both voice', () => {
    const posts = generatePosts({ ...baseInput, voice: 'Both' })
    expect(posts).toHaveLength(3)
  })

  it('content is non-empty string', () => {
    const posts = generatePosts(baseInput)
    posts.forEach(post => {
      expect(typeof post.content).toBe('string')
      expect(post.content.length).toBeGreaterThan(0)
    })
  })
})
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npx vitest run src/engine/personaEngine.test.js
```
Expected: FAIL — personaEngine.js not found.

- [ ] **Step 3: Implement personaEngine.js**

Create `src/engine/personaEngine.js`:
```js
import { generateId } from '../utils/storage'

const TEMPLATES = {
  Ice: {
    Inspired: [
      (ctx) => `No shortcuts. No excuses. Just the work — ${ctx ? `especially when it's ${ctx.toLowerCase()}` : 'every single day'}. #Icyflamze`,
      (ctx) => `Built in silence. ${ctx ? `The ${ctx.toLowerCase()} energy hits different when you stop explaining yourself` : 'Most moves are made quietly'}. Ice cold, always. #Icyflamze`,
      (ctx) => `${ctx ? `${ctx} — ` : ''}The only competition is who I was yesterday. Stay locked. #Icyflamze`,
    ],
    Gritty: [
      (ctx) => `They sleep. I stack. ${ctx ? `Even during ${ctx.toLowerCase()}` : 'No days off'}. #Icyflamze`,
      (ctx) => `Pain is just data. ${ctx ? `What ${ctx.toLowerCase()} taught me was priceless` : 'Process it. Build with it'}. Never stopped. #Icyflamze`,
      (ctx) => `${ctx ? `${ctx}. ` : ''}Ice doesn't melt under pressure — it gets colder. #Icyflamze`,
    ],
    Reflective: [
      (ctx) => `Every closed chapter had a reason. ${ctx ? `${ctx} reminded me of that` : "I stopped fighting the timing"}. #Icyflamze`,
      (ctx) => `${ctx ? `${ctx} — ` : ''}Looking back only to confirm how far forward I've moved. #Icyflamze`,
      (ctx) => `Quiet is where I do my best thinking. ${ctx ? `${ctx} gave me that space` : 'Always returns me to clarity'}. #Icyflamze`,
    ],
    Hyped: [
      (ctx) => `${ctx ? `${ctx} and I'm ` : ''}LOCKED IN. No cap. The output is different now. #Icyflamze`,
      (ctx) => `Different level unlocked. ${ctx ? `${ctx} confirmed it` : 'Watch the moves'}. Ice era. #Icyflamze`,
      (ctx) => `${ctx ? `${ctx} — ` : ''}the energy is undeniable today. Running with it. #Icyflamze`,
    ],
    Cold: [
      (ctx) => `Let the work speak. ${ctx ? `${ctx} — ` : ''}I said what I said with the music. #Icyflamze`,
      (ctx) => `${ctx ? `${ctx}. ` : ''}Everybody's talking. I'm building. Ice, always. #Icyflamze`,
      (ctx) => `Unbothered. Focused. ${ctx ? `${ctx} energy only` : 'Zero distractions'}. #Icyflamze`,
    ],
  },
  Flamze: {
    Inspired: [
      (ctx) => `Every flame starts small — I'm watching mine grow into something they can't ignore. ${ctx ? `${ctx} is the fuel` : 'Keep adding fuel'}.\n\nFlamze up. 🔥 #Icyflamze #Flamze #NigerianHipHop`,
      (ctx) => `${ctx ? `${ctx}. ` : ''}This is the version of me I've been building toward. The Flamze era is real.\n\n#Icyflamze #Flamze #Inspired`,
      (ctx) => `Creativity hits different when your purpose is aligned. ${ctx ? `${ctx} — ` : ''}I feel it today. 🔥\n\n#Icyflamze #Flamze #NigerianHipHop`,
    ],
    Gritty: [
      (ctx) => `Real ones know the grind never stops. ${ctx ? `${ctx} and I'm still here` : 'Still moving, still building'}. 🔥\n\nFlamze doesn't cool down. #Icyflamze #NigerianHipHop`,
      (ctx) => `${ctx ? `${ctx} — ` : ''}turned every setback into stage time. That's the Flamze way.\n\n#Icyflamze #Grit #NigerianHipHop`,
      (ctx) => `The fire in me doesn't need validation to keep burning. ${ctx ? `${ctx} only added oxygen` : 'Pure fuel'}. 🔥 #Icyflamze #Flamze`,
    ],
    Reflective: [
      (ctx) => `I had to lose who I was pretending to be to find who Flamze actually is. ${ctx ? `${ctx} showed me the difference` : 'That clarity is irreplaceable'}.\n\n#Icyflamze #Flamze #Growth`,
      (ctx) => `${ctx ? `${ctx} reminded me — ` : ''}every version of yourself you outgrow was necessary. Trust the process. 🔥\n\n#Icyflamze #Reflective #NigerianHipHop`,
      (ctx) => `Looking back, every flame I carried forward made me who I am. ${ctx ? `${ctx} was one of them` : 'Grateful for all of it'}.\n\n#Icyflamze #Flamze`,
    ],
    Hyped: [
      (ctx) => `${ctx ? `${ctx} and ` : ''}THE FLAMZE ERA IS NOW. New music. New moves. Full power. 🔥🔥🔥\n\n#Icyflamze #Flamze #NewMusic #NigerianHipHop`,
      (ctx) => `Not even close to my final form. ${ctx ? `${ctx} unlocked something new` : 'Watch what comes next'}. 🔥\n\n#Icyflamze #Flamze #Hyped`,
      (ctx) => `${ctx ? `${ctx} — ` : ''}the vibe today is UNTOUCHABLE. Flamze mode: activated. 🔥 #Icyflamze #NigerianHipHop`,
    ],
    Cold: [
      (ctx) => `The Flamze doesn't need to announce itself — you feel it when it enters the room. ${ctx ? `${ctx}` : 'Always'} 🔥\n\n#Icyflamze #Flamze`,
      (ctx) => `${ctx ? `${ctx}. ` : ''}Let them catch up. The music is already ahead. #Icyflamze #Flamze #NigerianHipHop`,
      (ctx) => `Quiet confidence. Loud results. ${ctx ? `${ctx} confirmed that` : 'Flamze knows the difference'}. 🔥 #Icyflamze`,
    ],
  },
  Both: {
    Inspired: [
      (ctx) => `POV: Ice builds the foundation. Flamze sets it on fire. ${ctx ? `${ctx} is where they meet` : 'Both are me — always'}. 🧊🔥 #Icyflamze`,
      (ctx) => `${ctx ? `${ctx} — ` : ''}some days I'm the calculation, some days I'm the energy. Today I'm both. #Icyflamze 🧊🔥`,
      (ctx) => `Ice says: build in silence. Flamze says: let it burn bright. ${ctx ? `${ctx}` : 'Both win'}. #Icyflamze 🧊🔥`,
    ],
    Gritty: [
      (ctx) => `Ice keeps the plan. Flamze keeps the fire. ${ctx ? `${ctx} — ` : ''}together they're unstoppable. 🧊🔥 #Icyflamze`,
      (ctx) => `${ctx ? `${ctx}. ` : ''}Cold mind, hot heart. That's the Icyflamze formula. No slowing down. #Icyflamze 🧊🔥`,
      (ctx) => `The grind is both calculated and passionate. ${ctx ? `${ctx} proved that` : 'Ice + Flamze = different breed'}. #Icyflamze`,
    ],
    Reflective: [
      (ctx) => `Ice analyzes the journey. Flamze celebrates how far we've come. ${ctx ? `${ctx} brought both out` : 'Grateful for both'}. 🧊🔥 #Icyflamze`,
      (ctx) => `${ctx ? `${ctx} — ` : ''}you need the cold clarity AND the fire to survive this. That's the Icyflamze way. #Icyflamze`,
      (ctx) => `Every reflection is a blueprint for what Flamze ignites next. ${ctx ? `${ctx}` : 'Ice and Flamze'}. 🧊🔥 #Icyflamze`,
    ],
    Hyped: [
      (ctx) => `${ctx ? `${ctx} and ` : ''}ICE. FLAMZE. BOTH. ACTIVATED. New era. No ceiling. 🧊🔥 #Icyflamze`,
      (ctx) => `When Ice and Flamze agree — it's over for everyone else. ${ctx ? `${ctx} is the moment` : 'This is that moment'}. 🧊🔥 #Icyflamze`,
      (ctx) => `${ctx ? `${ctx} — ` : ''}full duality mode. Ice cold precision. Flamze energy. Unstoppable. #Icyflamze 🧊🔥`,
    ],
    Cold: [
      (ctx) => `They wanted one. They got both. Ice + Flamze = Icyflamze. ${ctx ? `${ctx}` : 'Do the math'}. 🧊🔥`,
      (ctx) => `${ctx ? `${ctx}. ` : ''}Calculated and passionate. Quiet and loud. That's the brand. #Icyflamze 🧊🔥`,
      (ctx) => `Ice waits. Flamze watches. ${ctx ? `${ctx}` : 'Both are always ready'}. #Icyflamze 🧊🔥`,
    ],
  },
}

const PLATFORM_FORMATS = {
  X: (content) => content.length > 280 ? content.slice(0, 277) + '...' : content,
  Instagram: (content) => content,
  TikTok: (content) => {
    const hook = content.split('.')[0]
    return `POV: ${hook.trim()}\n\n${content}`
  },
}

function buildPost({ mood, voice, platform, context, templateFn }) {
  const raw = templateFn(context)
  const formatter = PLATFORM_FORMATS[platform] || ((c) => c)
  return {
    id: generateId(),
    mood,
    voice,
    platform,
    context,
    content: formatter(raw),
    timestamp: new Date().toISOString(),
    status: 'Draft',
  }
}

export function generatePosts({ mood, voice, platform, context }) {
  const voiceKey = voice in TEMPLATES ? voice : 'Ice'
  const moodKey = mood in TEMPLATES[voiceKey] ? mood : 'Inspired'
  const templates = TEMPLATES[voiceKey][moodKey]

  if (platform === 'All') {
    const platforms = ['X', 'Instagram', 'TikTok']
    return platforms.map((p, i) =>
      buildPost({ mood, voice, platform: p, context, templateFn: templates[i % templates.length] })
    )
  }

  return templates.map((templateFn) =>
    buildPost({ mood, voice, platform, context, templateFn })
  )
}
```

- [ ] **Step 4: Run tests — expect PASS**

```bash
npx vitest run src/engine/personaEngine.test.js
```
Expected: 8 tests pass.

- [ ] **Step 5: Commit**

```bash
git add src/engine/
git commit -m "feat: add PersonaEngine with voice templates and tests"
```

---

### Task 4: usePosts Hook

**Files:**
- Create: `src/hooks/usePosts.js`

No unit test for the hook (React hook testing requires full jsdom + act setup; manual validation suffices for this scope).

- [ ] **Step 1: Implement usePosts.js**

Create `src/hooks/usePosts.js`:
```js
import { useState, useEffect } from 'react'
import { loadPosts, savePosts } from '../utils/storage'
import seedData from '../../data/posts.json'

export function usePosts() {
  const [posts, setPosts] = useState(() => loadPosts(seedData))

  useEffect(() => {
    savePosts(posts)
  }, [posts])

  function addPosts(newPosts) {
    setPosts(prev => [...newPosts, ...prev])
  }

  function updatePost(id, changes) {
    setPosts(prev =>
      prev.map(p => (p.id === id ? { ...p, ...changes } : p))
    )
  }

  function deletePost(id) {
    setPosts(prev => prev.filter(p => p.id !== id))
  }

  return { posts, addPosts, updatePost, deletePost }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/hooks/
git commit -m "feat: add usePosts hook for localStorage CRUD"
```

---

### Task 5: InputPanel Component

**Files:**
- Create: `src/components/InputPanel.jsx`

- [ ] **Step 1: Implement InputPanel.jsx**

Create `src/components/InputPanel.jsx`:
```jsx
import { useState } from 'react'

const MOODS = ['Inspired', 'Gritty', 'Reflective', 'Hyped', 'Cold']
const VOICES = ['Ice', 'Flamze', 'Both']
const PLATFORMS = ['X', 'Instagram', 'TikTok', 'All']

export function InputPanel({ onGenerate, isGenerating }) {
  const [mood, setMood] = useState('Inspired')
  const [voice, setVoice] = useState('Ice')
  const [platform, setPlatform] = useState('All')
  const [context, setContext] = useState('')

  function handleGenerate() {
    onGenerate({ mood, voice, platform, context: context.trim() })
  }

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-bold tracking-tight text-white">
        Icyflamze<span className="text-orange-400"> Engine</span>
      </h1>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-zinc-400 mb-1 uppercase tracking-wider">Mood</label>
          <select
            value={mood}
            onChange={e => setMood(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
          >
            {MOODS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1 uppercase tracking-wider">Voice</label>
          <div className="flex gap-1">
            {VOICES.map(v => (
              <button
                key={v}
                onClick={() => setVoice(v)}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  voice === v
                    ? 'bg-orange-500 border-orange-500 text-white'
                    : 'bg-zinc-900 border-zinc-700 text-zinc-400 hover:border-zinc-500'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <label className="block text-xs text-zinc-400 mb-1 uppercase tracking-wider">Platform</label>
        <div className="flex gap-2">
          {PLATFORMS.map(p => (
            <button
              key={p}
              onClick={() => setPlatform(p)}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                platform === p
                  ? 'bg-zinc-100 border-zinc-100 text-zinc-900'
                  : 'bg-zinc-900 border-zinc-700 text-zinc-400 hover:border-zinc-500'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs text-zinc-400 mb-1 uppercase tracking-wider">Context</label>
        <textarea
          value={context}
          onChange={e => setContext(e.target.value)}
          placeholder="What's the vibe? Studio session, drop week, early morning..."
          rows={3}
          className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500 resize-none"
        />
      </div>

      <button
        onClick={handleGenerate}
        disabled={isGenerating}
        className="w-full py-3 rounded-xl font-bold text-sm tracking-wider bg-orange-500 text-white hover:bg-orange-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isGenerating ? 'GENERATING...' : 'GENERATE 3 POSTS'}
      </button>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/InputPanel.jsx
git commit -m "feat: add InputPanel with mood/voice/platform/context selectors"
```

---

### Task 6: PostCard + PostCards Components

**Files:**
- Create: `src/components/PostCard.jsx`
- Create: `src/components/PostCards.jsx`

- [ ] **Step 1: Implement PostCard.jsx**

Create `src/components/PostCard.jsx`:
```jsx
import { useState } from 'react'

const PLATFORM_ICONS = { X: '𝕏', Instagram: '📸', TikTok: '🎵' }
const VOICE_COLORS = {
  Ice: 'text-sky-400 border-sky-800',
  Flamze: 'text-orange-400 border-orange-800',
  Both: 'text-violet-400 border-violet-800',
}
const STATUS_OPTIONS = ['Draft', 'Posted', 'Archived']
const STATUS_COLORS = {
  Draft: 'bg-zinc-700 text-zinc-300',
  Posted: 'bg-green-900 text-green-300',
  Archived: 'bg-zinc-800 text-zinc-500',
}

export function PostCard({ post, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [content, setContent] = useState(post.content)
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard.writeText(post.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  function handleSave() {
    onUpdate(post.id, { content })
    setEditing(false)
  }

  function handleCancel() {
    setContent(post.content)
    setEditing(false)
  }

  const voiceStyle = VOICE_COLORS[post.voice] || VOICE_COLORS.Ice
  const date = new Date(post.timestamp).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  })

  return (
    <div className={`border rounded-xl p-4 bg-zinc-900 space-y-3 ${voiceStyle.split(' ')[1]}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-base">{PLATFORM_ICONS[post.platform] || '📝'}</span>
          <span className={`text-xs font-bold ${voiceStyle.split(' ')[0]}`}>{post.voice}</span>
          <span className="text-xs text-zinc-600">·</span>
          <span className="text-xs text-zinc-500">{post.mood}</span>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={post.status}
            onChange={e => onUpdate(post.id, { status: e.target.value })}
            className={`text-xs rounded-full px-2 py-0.5 border-0 font-medium cursor-pointer focus:outline-none ${STATUS_COLORS[post.status]}`}
          >
            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {editing ? (
        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          rows={5}
          autoFocus
          className="w-full bg-zinc-800 border border-zinc-600 rounded-lg px-3 py-2 text-sm text-white resize-none focus:outline-none focus:border-orange-500"
        />
      ) : (
        <p className="text-sm text-zinc-200 leading-relaxed whitespace-pre-line">{post.content}</p>
      )}

      <div className="flex items-center justify-between pt-1">
        <span className="text-xs text-zinc-600">{date}</span>
        <div className="flex gap-2">
          {editing ? (
            <>
              <button onClick={handleCancel} className="text-xs text-zinc-500 hover:text-zinc-300 px-2 py-1">Cancel</button>
              <button onClick={handleSave} className="text-xs text-green-400 hover:text-green-300 px-2 py-1 font-semibold">Save</button>
            </>
          ) : (
            <>
              <button
                onClick={() => setEditing(true)}
                className="text-xs text-zinc-500 hover:text-zinc-300 px-2 py-1"
              >
                Edit
              </button>
              <button
                onClick={handleCopy}
                className={`text-xs px-3 py-1 rounded-lg font-semibold transition-colors ${
                  copied ? 'bg-green-700 text-green-200' : 'bg-zinc-700 text-zinc-300 hover:bg-zinc-600'
                }`}
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Implement PostCards.jsx**

Create `src/components/PostCards.jsx`:
```jsx
import { PostCard } from './PostCard'

export function PostCards({ posts, onUpdate, onDelete }) {
  if (!posts.length) {
    return (
      <div className="px-4 py-12 text-center">
        <p className="text-zinc-600 text-sm">No posts generated yet.</p>
        <p className="text-zinc-700 text-xs mt-1">Set your mood and hit Generate.</p>
      </div>
    )
  }

  return (
    <div className="px-4 space-y-3 pb-4">
      <p className="text-xs text-zinc-500 uppercase tracking-wider">Generated Posts</p>
      {posts.map(post => (
        <PostCard key={post.id} post={post} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </div>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/PostCard.jsx src/components/PostCards.jsx
git commit -m "feat: add PostCard and PostCards components"
```

---

### Task 7: Library Component

**Files:**
- Create: `src/components/Library.jsx`

- [ ] **Step 1: Implement Library.jsx**

Create `src/components/Library.jsx`:
```jsx
import { useState, useMemo } from 'react'
import { PostCard } from './PostCard'

const MOODS = ['All', 'Inspired', 'Gritty', 'Reflective', 'Hyped', 'Cold']
const VOICES = ['All', 'Ice', 'Flamze', 'Both']
const PLATFORMS = ['All', 'X', 'Instagram', 'TikTok']
const STATUSES = ['All', 'Draft', 'Posted', 'Archived']

function FilterChip({ label, value, active, onClick }) {
  return (
    <button
      onClick={() => onClick(value)}
      className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors whitespace-nowrap ${
        active
          ? 'bg-orange-500 border-orange-500 text-white'
          : 'bg-zinc-900 border-zinc-700 text-zinc-400 hover:border-zinc-500'
      }`}
    >
      {label}
    </button>
  )
}

function FilterRow({ label, options, active, onChange }) {
  return (
    <div>
      <p className="text-xs text-zinc-600 mb-1 uppercase tracking-wider">{label}</p>
      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
        {options.map(opt => (
          <FilterChip
            key={opt}
            label={opt}
            value={opt}
            active={active === opt}
            onClick={onChange}
          />
        ))}
      </div>
    </div>
  )
}

export function Library({ posts, onUpdate, onDelete }) {
  const [search, setSearch] = useState('')
  const [filterVoice, setFilterVoice] = useState('All')
  const [filterMood, setFilterMood] = useState('All')
  const [filterPlatform, setFilterPlatform] = useState('All')
  const [filterStatus, setFilterStatus] = useState('All')

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return posts.filter(p => {
      if (q && !p.content.toLowerCase().includes(q) && !p.context.toLowerCase().includes(q)) return false
      if (filterVoice !== 'All' && p.voice !== filterVoice) return false
      if (filterMood !== 'All' && p.mood !== filterMood) return false
      if (filterPlatform !== 'All' && p.platform !== filterPlatform) return false
      if (filterStatus !== 'All' && p.status !== filterStatus) return false
      return true
    })
  }, [posts, search, filterVoice, filterMood, filterPlatform, filterStatus])

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-2 space-y-3 border-b border-zinc-800 sticky top-0 bg-zinc-950 z-10">
        <h2 className="text-lg font-bold text-white">Library</h2>
        <input
          type="search"
          placeholder="Search posts..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500"
        />
        <div className="space-y-2">
          <FilterRow label="Voice" options={VOICES} active={filterVoice} onChange={setFilterVoice} />
          <FilterRow label="Mood" options={MOODS} active={filterMood} onChange={setFilterMood} />
          <FilterRow label="Platform" options={PLATFORMS} active={filterPlatform} onChange={setFilterPlatform} />
          <FilterRow label="Status" options={STATUSES} active={filterStatus} onChange={setFilterStatus} />
        </div>
        <p className="text-xs text-zinc-600">{filtered.length} post{filtered.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 pb-24">
        {filtered.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-zinc-600 text-sm">No posts match your filters.</p>
          </div>
        ) : (
          filtered.map(post => (
            <PostCard key={post.id} post={post} onUpdate={onUpdate} onDelete={onDelete} />
          ))
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Library.jsx
git commit -m "feat: add Library with search and multi-filter"
```

---

### Task 8: WeeklyView Component

**Files:**
- Create: `src/components/WeeklyView.jsx`

- [ ] **Step 1: Implement WeeklyView.jsx**

Create `src/components/WeeklyView.jsx`:
```jsx
import { useMemo } from 'react'

function StatCard({ label, value, sub }) {
  return (
    <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800">
      <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">{label}</p>
      <p className="text-3xl font-bold text-white">{value}</p>
      {sub && <p className="text-xs text-zinc-600 mt-1">{sub}</p>}
    </div>
  )
}

function DistBar({ label, count, total, color }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-zinc-400">{label}</span>
        <span className="text-zinc-500">{count} ({pct}%)</span>
      </div>
      <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

const VOICE_COLORS = { Ice: 'bg-sky-500', Flamze: 'bg-orange-500', Both: 'bg-violet-500' }
const MOOD_COLORS = {
  Inspired: 'bg-yellow-500', Gritty: 'bg-red-500', Reflective: 'bg-blue-500',
  Hyped: 'bg-pink-500', Cold: 'bg-cyan-600',
}

export function WeeklyView({ posts }) {
  const stats = useMemo(() => {
    const now = new Date()
    const weekAgo = new Date(now - 7 * 24 * 60 * 60 * 1000)
    const weekPosts = posts.filter(p => new Date(p.timestamp) >= weekAgo)

    const voiceDist = {}
    const moodDist = {}
    weekPosts.forEach(p => {
      voiceDist[p.voice] = (voiceDist[p.voice] || 0) + 1
      moodDist[p.mood] = (moodDist[p.mood] || 0) + 1
    })

    return {
      total: weekPosts.length,
      posted: weekPosts.filter(p => p.status === 'Posted').length,
      drafts: weekPosts.filter(p => p.status === 'Draft').length,
      allTime: posts.length,
      allTimePosted: posts.filter(p => p.status === 'Posted').length,
      voiceDist,
      moodDist,
    }
  }, [posts])

  return (
    <div className="px-4 pt-4 pb-24 space-y-5">
      <h2 className="text-lg font-bold text-white">This Week</h2>

      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Generated" value={stats.total} sub="last 7 days" />
        <StatCard label="Posted" value={stats.posted} sub={`${stats.drafts} still in draft`} />
        <StatCard label="All Time" value={stats.allTime} sub="total posts" />
        <StatCard label="All Time Posted" value={stats.allTimePosted} sub="manually posted" />
      </div>

      <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800 space-y-3">
        <p className="text-xs text-zinc-500 uppercase tracking-wider">Voice Distribution (7d)</p>
        {Object.keys(VOICE_COLORS).map(v => (
          <DistBar
            key={v}
            label={v}
            count={stats.voiceDist[v] || 0}
            total={stats.total}
            color={VOICE_COLORS[v]}
          />
        ))}
        {stats.total === 0 && <p className="text-xs text-zinc-700">No posts this week yet.</p>}
      </div>

      <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800 space-y-3">
        <p className="text-xs text-zinc-500 uppercase tracking-wider">Mood Distribution (7d)</p>
        {Object.keys(MOOD_COLORS).map(m => (
          <DistBar
            key={m}
            label={m}
            count={stats.moodDist[m] || 0}
            total={stats.total}
            color={MOOD_COLORS[m]}
          />
        ))}
        {stats.total === 0 && <p className="text-xs text-zinc-700">No posts this week yet.</p>}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/WeeklyView.jsx
git commit -m "feat: add WeeklyView stats with voice and mood distribution"
```

---

### Task 9: NavBar + App Wiring

**Files:**
- Create: `src/components/NavBar.jsx`
- Modify: `src/App.jsx` — full implementation
- Modify: `src/main.jsx` — clean entry

- [ ] **Step 1: Implement NavBar.jsx**

Create `src/components/NavBar.jsx`:
```jsx
const TABS = [
  { id: 'generate', label: 'Generate', icon: '✦' },
  { id: 'library', label: 'Library', icon: '☰' },
  { id: 'stats', label: 'Stats', icon: '◈' },
]

export function NavBar({ activeTab, onTabChange }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-zinc-950 border-t border-zinc-800 z-20">
      <div className="flex max-w-lg mx-auto">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 flex flex-col items-center gap-0.5 py-3 transition-colors ${
              activeTab === tab.id ? 'text-orange-400' : 'text-zinc-600 hover:text-zinc-400'
            }`}
          >
            <span className="text-lg leading-none">{tab.icon}</span>
            <span className="text-xs font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
```

- [ ] **Step 2: Implement App.jsx**

Replace `src/App.jsx` entirely:
```jsx
import { useState } from 'react'
import { NavBar } from './components/NavBar'
import { InputPanel } from './components/InputPanel'
import { PostCards } from './components/PostCards'
import { Library } from './components/Library'
import { WeeklyView } from './components/WeeklyView'
import { usePosts } from './hooks/usePosts'
import { generatePosts } from './engine/personaEngine'

export default function App() {
  const [activeTab, setActiveTab] = useState('generate')
  const [generatedPosts, setGeneratedPosts] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const { posts, addPosts, updatePost, deletePost } = usePosts()

  function handleGenerate(input) {
    setIsGenerating(true)
    setTimeout(() => {
      const newPosts = generatePosts(input)
      setGeneratedPosts(newPosts)
      addPosts(newPosts)
      setIsGenerating(false)
    }, 600)
  }

  return (
    <div className="min-h-screen bg-zinc-950 max-w-lg mx-auto relative">
      <div className="pb-20">
        {activeTab === 'generate' && (
          <>
            <InputPanel onGenerate={handleGenerate} isGenerating={isGenerating} />
            <PostCards posts={generatedPosts} onUpdate={updatePost} onDelete={deletePost} />
          </>
        )}
        {activeTab === 'library' && (
          <Library posts={posts} onUpdate={updatePost} onDelete={deletePost} />
        )}
        {activeTab === 'stats' && (
          <WeeklyView posts={posts} />
        )}
      </div>
      <NavBar activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}
```

- [ ] **Step 3: Clean main.jsx**

Replace `src/main.jsx`:
```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- [ ] **Step 4: Commit**

```bash
git add src/components/NavBar.jsx src/App.jsx src/main.jsx
git commit -m "feat: wire NavBar and App with tab routing"
```

---

### Task 10: README + Final Validation

**Files:**
- Create: `README.md`

- [ ] **Step 1: Write README.md**

Create `README.md`:
```markdown
# Icyflamze PersonaEngine v0.1

Local-first social content engine for the Icyflamze brand.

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
- localStorage (no backend, no database)
- $0 cost — fully local

## Features

- Generate 3 posts from mood + voice + platform + context
- Edit, copy, status-tag any post
- Library with search + filters (voice, mood, platform, status)
- Weekly stats: generated, posted, voice & mood distribution
- All data persists in browser localStorage
```

- [ ] **Step 2: Run all tests**

```bash
npx vitest run
```
Expected: All tests in `src/utils/storage.test.js` and `src/engine/personaEngine.test.js` pass.

- [ ] **Step 3: Run dev server and validate**

```bash
npm run dev
```

Manual validation checklist:
- [ ] App loads at localhost:5173
- [ ] Input panel renders with all selectors
- [ ] Clicking Generate → 3 post cards appear
- [ ] Each post card: copy works, edit saves, status changes
- [ ] Library tab shows all posts including seeds
- [ ] Search filters posts by content
- [ ] Voice/Mood/Platform/Status filters work
- [ ] Stats tab shows counts and distribution bars
- [ ] Bottom nav switches between all 3 tabs
- [ ] Mobile layout looks correct (test at 390px width in DevTools)

- [ ] **Step 4: Final commit**

```bash
git add README.md
git commit -m "docs: add README with install and run instructions"
```

---

## Self-Review: Spec Coverage

| Spec Requirement | Task |
|---|---|
| Mood selector dropdown | Task 5 — InputPanel |
| Voice selector: Ice / Flamze / Both | Task 5 — InputPanel |
| Context text box | Task 5 — InputPanel |
| Platform selector: X / Instagram / TikTok / All | Task 5 — InputPanel |
| Generate button | Task 5 — InputPanel |
| PersonaEngine hardcoded (no API) | Task 3 — personaEngine.js |
| 3 posts per generation | Task 3 — generatePosts returns 3 |
| Posts tagged with platform + voice | Task 3 — buildPost includes platform, voice |
| Copy button on post card | Task 6 — PostCard |
| Editable text area | Task 6 — PostCard |
| Status selector: Draft/Posted/Archived | Task 6 — PostCard |
| Timestamp display | Task 6 — PostCard |
| Library with posts.json storage | Tasks 2, 4 — storage.js + usePosts |
| Library search | Task 7 — Library |
| Library filters: voice, mood, platform, status | Task 7 — Library |
| Weekly stats: total generated | Task 8 — WeeklyView |
| Weekly stats: total posted | Task 8 — WeeklyView |
| Weekly stats: voice distribution | Task 8 — WeeklyView |
| Weekly stats: mood distribution | Task 8 — WeeklyView |
| Mobile-first responsive UI | Tasks 5-9 — all Tailwind classes mobile-first |
| No authentication | N/A — not implemented |
| No scheduler | N/A — not implemented |
| npm install + npm run dev validation | Task 10 |
| .gitignore | Task 1 |
| README with install + run | Task 10 |
| Seed data in data/posts.json | Task 1, Step 6 |

**All spec requirements covered. No placeholders.**
