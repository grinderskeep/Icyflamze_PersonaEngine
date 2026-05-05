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
  Inspired: 'bg-yellow-500',
  Gritty: 'bg-red-500',
  Reflective: 'bg-blue-500',
  Hyped: 'bg-pink-500',
  Cold: 'bg-cyan-600',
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
