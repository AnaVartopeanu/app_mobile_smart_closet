import { create } from 'zustand'
import { PostItem } from '../types'

interface PostsState {
  posts: PostItem[]
  addPost: (post: PostItem) => void
  removePost: (id: string) => void
  clear: () => void
}

export const usePostsStore = create<PostsState>((set) => ({
  posts: [],
  addPost: (post) => set((s) => ({ posts: [post, ...s.posts] })),
  removePost: (id) => set((s) => ({ posts: s.posts.filter((p) => p.id !== id) })),
  clear: () => set({ posts: [] })
}))