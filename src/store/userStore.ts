import { create } from 'zustand'
import type { User } from '@/types'

interface UserState {
  user: User
  setUser: (user: User) => void
}

export const useUserStore = create<UserState>()((set) => ({
  user: {
    id: '1',
    name: 'Alex Morgan',
    email: 'alex@nexus.io',
    avatar: undefined,
    role: 'admin',
  },
  setUser: (user) => set({ user }),
}))
