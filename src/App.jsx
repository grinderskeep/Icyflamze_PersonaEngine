import { useState } from 'react'
import { NavBar } from './components/NavBar'
import { InputPanel } from './components/InputPanel'
import { PostCards } from './components/PostCards'
import { Library } from './components/Library'
import { WeeklyView } from './components/WeeklyView'
import { usePosts } from './hooks/usePosts'
import { generatePosts } from './engine/personaEngineApi'
import { regenerateSinglePost } from './engine/regeneratePost'

export default function App() {
  const [activeTab, setActiveTab] = useState('generate')
  const [generatedPosts, setGeneratedPosts] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [generateError, setGenerateError] = useState(null)
  const { posts, addPosts, updatePost } = usePosts()

  async function handleGenerate(input) {
    setIsGenerating(true)
    setGenerateError(null)
    try {
      const newPosts = await generatePosts(input)
      setGeneratedPosts(newPosts)
      addPosts(newPosts)
    } catch (err) {
      setGenerateError(err.message)
    } finally {
      setIsGenerating(false)
    }
  }

  async function handleRegenerate(post) {
    setGenerateError(null)
    try {
      const fresh = await regenerateSinglePost({
        mood: post.mood,
        voice: post.voice,
        platform: post.platform,
        context: post.context,
        tone: post.tone ?? 50,
      })
      updatePost(post.id, {
        content: fresh.content,
        timestamp: fresh.timestamp,
      })
      setGeneratedPosts(prev =>
        prev.map(p => p.id === post.id
          ? { ...p, content: fresh.content, timestamp: fresh.timestamp }
          : p
        )
      )
    } catch (err) {
      setGenerateError(err.message)
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 max-w-lg mx-auto relative">
      <div className="pb-20">
        {activeTab === 'generate' && (
          <>
            <InputPanel onGenerate={handleGenerate} isGenerating={isGenerating} />
            {generateError && (
              <div className="mx-4 mt-3 rounded-lg bg-red-950/60 border border-red-800/40 px-4 py-3 text-sm text-red-300">
                {generateError}
              </div>
            )}
            <PostCards posts={generatedPosts} onUpdate={updatePost} onRegenerate={handleRegenerate} />
          </>
        )}
        {activeTab === 'library' && (
          <Library posts={posts} onUpdate={updatePost} />
        )}
        {activeTab === 'stats' && (
          <WeeklyView posts={posts} />
        )}
      </div>
      <NavBar activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}
