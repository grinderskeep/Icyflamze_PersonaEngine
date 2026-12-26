import { describe, it, expect } from 'vitest'
import { generatePosts, regenerateSinglePost } from './personaEngine'

describe('personaEngine', () => {
  const baseInput = {
    mood: 'Inspired',
    voice: 'Ice',
    platform: 'X',
    context: 'Morning grind',
  }

  it('cycles through local drafts without changing platform', () => {
    const posts = generatePosts(baseInput)
    for (const [index, post] of posts.entries()) {
      const fresh = regenerateSinglePost(post)
      expect(fresh.content).toBe(posts[(index + 1) % posts.length].content)
      expect(fresh.platform).toBe(post.platform)
    }
  })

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
