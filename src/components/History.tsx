import { useStore } from '../store'
import type { ErrorRecord } from '../store'
import { motion } from 'framer-motion'
import { Trash2, Calendar, Brain, AlertCircle, Target } from 'lucide-react'

export const History = () => {
  const records = useStore((state) => state.records)
  const removeRecord = useStore((state) => state.removeRecord)

  return (
    <div className="flex flex-col gap-6 p-6 pb-24 max-w-lg mx-auto w-full min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-2"
      >
        <h1 className="text-4xl font-bold tracking-tighter">History</h1>
        <p className="text-gray-500">Review your past mistakes</p>
      </motion.div>

      {records.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center p-8 bg-gray-50 dark:bg-white/5 rounded-3xl border border-dashed border-gray-200 dark:border-white/10">
          <Calendar className="text-gray-300" size={48} />
          <p className="text-gray-500">No records found. Captured mistakes will appear here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {records.map((record, i) => (
            <RecordCard key={record.id} record={record} onRemove={removeRecord} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}

const RecordCard = ({ record, onRemove, index }: { record: ErrorRecord, onRemove: (id: string) => void, index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white dark:bg-white/5 rounded-3xl border border-black/5 dark:border-white/5 overflow-hidden flex flex-col group"
    >
      <div className="grid grid-cols-2 gap-px bg-black/5 dark:bg-white/5">
        <div className="aspect-video relative overflow-hidden">
          <img src={record.questionImage} className="w-full h-full object-cover" alt="Question" />
          <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/50 backdrop-blur-md rounded-md text-[10px] uppercase tracking-wider text-white">Q</div>
        </div>
        <div className="aspect-video relative overflow-hidden">
          <img src={record.answerImage} className="w-full h-full object-cover" alt="Answer" />
          <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/50 backdrop-blur-md rounded-md text-[10px] uppercase tracking-wider text-white">A</div>
        </div>
      </div>
      
      <div className="p-4 flex flex-col gap-3">
        <div className="flex justify-between items-start">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500">
              {new Date(record.timestamp).toLocaleDateString()} • {new Date(record.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            <div className="flex gap-2 mt-2">
              {record.categories.conceptual && (
                <div className="p-1.5 bg-primary/10 text-primary rounded-lg" title="Conceptual Error">
                  <Brain size={14} />
                </div>
              )}
              {record.categories.silly && (
                <div className="p-1.5 bg-pink-500/10 text-pink-500 rounded-lg" title="Silly Mistake">
                  <AlertCircle size={14} />
                </div>
              )}
              {record.categories.missed && (
                <div className="p-1.5 bg-blue-500/10 text-blue-500 rounded-lg" title="Missed Part">
                  <Target size={14} />
                </div>
              )}
            </div>
          </div>
          <button
            onClick={() => onRemove(record.id)}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors rounded-xl"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}
