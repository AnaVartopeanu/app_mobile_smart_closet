import { create } from 'zustand'

interface UserState {
  profileImageUri?: string
  setProfileImage: (uri?: string) => void
}

export const useUserStore = create<UserState>((set) => ({
  profileImageUri: undefined,
  setProfileImage: (uri) => set({ profileImageUri: uri })
}))
