import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface ErrorRecord {
  id: string
  timestamp: number
  questionImage: string // Base64
  answerImage: string // Base64
  categories: {
    conceptual: boolean
    silly: boolean
    missed: boolean
  }
}

interface AppState {
  records: ErrorRecord[]
  addRecord: (record: ErrorRecord) => void
  removeRecord: (id: string) => void
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      records: [],
      addRecord: (record) =>
        set((state) => ({ records: [record, ...state.records] })),
      removeRecord: (id) =>
        set((state) => ({
          records: state.records.filter((r) => r.id !== id),
        })),
    }),
    {
      name: 'error-tracker-storage',
    }
  )
)
