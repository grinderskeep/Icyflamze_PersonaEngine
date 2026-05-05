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

export function Library({ posts, onUpdate }) {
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
            <PostCard key={post.id} post={post} onUpdate={onUpdate} />
          ))
        )}
      </div>
    </div>
  )
}
