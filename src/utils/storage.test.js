import { describe, it, expect, beforeEach, vi } from 'vitest'
import { loadPosts, savePosts, generateId } from './storage'

// Provide a clean in-memory localStorage since the jsdom environment
// may be configured with a file-based storage that lacks the full API.
function makeLocalStorageMock() {
  let store = {}
  return {
    getItem: (key) => (key in store ? store[key] : null),
    setItem: (key, value) => { store[key] = String(value) },
    removeItem: (key) => { delete store[key] },
    clear: () => { store = {} },
  }
}

const localStorageMock = makeLocalStorageMock()
vi.stubGlobal('localStorage', localStorageMock)

describe('storage', () => {
  beforeEach(() => {
    localStorageMock.clear()
  })

  it('loadPosts returns empty array when no data stored', () => {
    const posts = loadPosts([])
    expect(posts).toEqual([])
  })

  it('loadPosts returns seed when localStorage is empty', () => {
    const seed = [{ id: '1', content: 'test' }]
    const posts = loadPosts(seed)
    expect(posts).toEqual(seed)
  })

  it('loadPosts returns localStorage data over seed', () => {
    const stored = [{ id: '2', content: 'stored' }]
    localStorage.setItem('icyflamze_posts', JSON.stringify(stored))
    const posts = loadPosts([{ id: '1', content: 'seed' }])
    expect(posts).toEqual(stored)
  })

  it('savePosts persists array to localStorage', () => {
    const posts = [{ id: '1', content: 'hello' }]
    savePosts(posts)
    const raw = localStorage.getItem('icyflamze_posts')
    expect(JSON.parse(raw)).toEqual(posts)
  })

  it('generateId returns unique strings', () => {
    const a = generateId()
    const b = generateId()
    expect(a).not.toBe(b)
    expect(typeof a).toBe('string')
  })
})
