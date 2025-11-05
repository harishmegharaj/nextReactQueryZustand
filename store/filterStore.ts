// import { create } from 'zustand'

// type State = {
//   filter: string
//   setFilter: (s: string) => void
// }

// export const useFilterStore = create<State>((set) => ({
//   filter: '',
//   setFilter: (s) => set({ filter: s })
// }))

import {create} from 'zustand'

type State = {
  filter: string,
  setFilter: (s: string) => void
}

export const useFilterStore = create<State>((set) => ({
  filter: '',
  setFilter: (s) => set({filter: s})
}))
