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

export function PostCard({ post, onUpdate, onRegenerate }) {
  const [editing, setEditing] = useState(false)
  const [content, setContent] = useState(post.content)
  const [copied, setCopied] = useState(false)
  const [isRegenerating, setIsRegenerating] = useState(false)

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

  async function handleRegen() {
    if (!onRegenerate || isRegenerating) return
    setIsRegenerating(true)
    try {
      await onRegenerate(post)
    } finally {
      setIsRegenerating(false)
    }
  }

  const voiceStyle = VOICE_COLORS[post.voice] || VOICE_COLORS.Ice
  const [voiceTextColor, voiceBorderColor] = voiceStyle.split(' ')
  const date = new Date(post.timestamp).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  })

  return (
    <div className={`border rounded-xl p-4 bg-zinc-900 space-y-3 ${voiceBorderColor}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-base">{PLATFORM_ICONS[post.platform] || '📝'}</span>
          <span className={`text-xs font-bold ${voiceTextColor}`}>{post.voice}</span>
          <span className="text-xs text-zinc-600">·</span>
          <span className="text-xs text-zinc-500">{post.mood}</span>
        </div>
        <select
          value={post.status}
          onChange={e => onUpdate(post.id, { status: e.target.value })}
          className={`text-xs rounded-full px-2 py-0.5 border-0 font-medium cursor-pointer focus:outline-none ${STATUS_COLORS[post.status]}`}
        >
          {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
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
        <p className="text-sm text-zinc-200 leading-relaxed whitespace-pre-line">
          {isRegenerating ? (
            <span className="text-zinc-500 italic">Regenerating...</span>
          ) : post.content}
        </p>
      )}

      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-3">
          <span className="text-xs text-zinc-600">{date}</span>
          <span className="text-xs text-zinc-400">
            {(editing ? content : post.content).length}{post.platform === 'X' ? '/280' : ' chars'}
          </span>
        </div>
        <div className="flex gap-2">
          {editing ? (
            <>
              <button onClick={handleCancel} className="text-xs text-zinc-500 hover:text-zinc-300 px-2 py-1">Cancel</button>
              <button onClick={handleSave} className="text-xs text-green-400 hover:text-green-300 px-2 py-1 font-semibold">Save</button>
            </>
          ) : (
            <>
              {onRegenerate && (
                <button
                  onClick={handleRegen}
                  disabled={isRegenerating}
                  className="text-xs text-zinc-500 hover:text-orange-400 px-2 py-1 disabled:opacity-40 transition-colors"
                >
                  {isRegenerating ? '...' : 'Regen'}
                </button>
              )}
              <button
                onClick={() => { setContent(post.content); setEditing(true) }}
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
