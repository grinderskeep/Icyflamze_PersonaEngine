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
