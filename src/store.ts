import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/** 
 * Branded type for Record IDs to prevent mixing with generic strings.
 */
export type RecordId = string & { readonly __brand: unique symbol }

export interface ErrorRecord {
  id: RecordId
  timestamp: number
  questionImage: string // Base64
  answerImage: string // Base64
  categories: {
    conceptual: boolean
    silly: boolean
    missed: boolean
  }
}

/**
 * Result pattern for robust error handling without throwing.
 */
export type Result<T, E = Error> = 
  | { success: true; value: T }
  | { success: false; error: E }

interface AppState {
  records: ErrorRecord[]
  addRecord: (record: ErrorRecord) => Result<void, string>
  removeRecord: (id: RecordId) => void
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      records: [],
      
      addRecord: (record) => {
        try {
          // Boundary check: Ensure we have images and at least one category
          if (!record.questionImage || !record.answerImage) {
            return { success: false, error: 'Missing images for record.' }
          }
          
          const hasCategory = record.categories.conceptual || 
                              record.categories.silly || 
                              record.categories.missed
                              
          if (!hasCategory) {
            return { success: false, error: 'At least one category must be selected.' }
          }

          set((state) => ({ records: [record, ...state.records] }))
          return { success: true, value: undefined }
        } catch (e) {
          return { success: false, error: e instanceof Error ? e.message : 'Unknown error adding record' }
        }
      },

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
