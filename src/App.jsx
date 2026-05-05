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
  const { posts, addPosts, updatePost } = usePosts()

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
            <PostCards posts={generatedPosts} onUpdate={updatePost} />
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
