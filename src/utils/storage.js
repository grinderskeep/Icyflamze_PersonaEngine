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
