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
