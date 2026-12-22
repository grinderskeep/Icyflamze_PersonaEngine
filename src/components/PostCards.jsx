import { PostCard } from './PostCard'

export function PostCards({ posts, onUpdate, onRegenerate }) {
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
        <PostCard key={post.id} post={post} onUpdate={onUpdate} onRegenerate={onRegenerate} />
      ))}
    </div>
  )
}
