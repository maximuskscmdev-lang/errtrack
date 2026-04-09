import { motion, AnimatePresence } from 'framer-motion'
import { useStore, type RecordId } from '../store'
import { Trash2, Calendar, Brain, AlertCircle, Target, ChevronRight } from 'lucide-react'

export const History = () => {
  const { records, removeRecord } = useStore()

  return (
    <div className="flex flex-col gap-8 p-6 pb-32 max-w-lg mx-auto w-full min-h-screen">
      <header className="flex flex-col gap-1">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-5xl font-black tracking-tightest bg-clip-text text-transparent bg-linear-to-br from-primary to-accent"
        >
          History
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-taupe font-medium text-lg"
        >
          Your collection of growth points
        </motion.p>
      </header>

      {records.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-1 flex flex-col items-center justify-center gap-4 text-center p-12 glass rounded-[3rem] border-dashed border-2 border-primary/10"
        >
          <div className="p-6 bg-primary/5 rounded-full">
            <Calendar className="text-primary/40" size={48} />
          </div>
          <p className="text-taupe font-medium">No records found yet.</p>
        </motion.div>
      ) : (
        <div className="flex flex-col gap-4">
          <AnimatePresence mode="popLayout">
            {records.map((record, index) => (
              <motion.div
                key={record.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ 
                  duration: 0.4, 
                  delay: index * 0.05,
                  ease: [0.2, 0.8, 0.2, 1]
                }}
                className="glass rounded-[2rem] overflow-hidden group hover:shadow-2xl transition-all duration-500 border-white/5 shadow-xl shadow-black/5"
              >
                <div className="flex p-4 gap-4">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden border border-black/5 dark:border-white/5 relative shrink-0">
                    <img src={record.questionImage} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent flex items-end p-2">
                       <span className="text-[8px] font-black text-white uppercase tracking-widest">Question</span>
                    </div>
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-[10px] font-black text-taupe uppercase tracking-widest">
                          <Calendar size={10} />
                          {new Date(record.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                        </div>
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {record.categories.conceptual && (
                            <span className="px-2.5 py-1 bg-primary/10 text-primary text-[10px] font-black rounded-full uppercase tracking-tighter flex items-center gap-1">
                              <Brain size={10} strokeWidth={3} />
                              Conceptual
                            </span>
                          )}
                          {record.categories.silly && (
                            <span className="px-2.5 py-1 bg-accent/10 text-accent text-[10px] font-black rounded-full uppercase tracking-tighter flex items-center gap-1">
                              <AlertCircle size={10} strokeWidth={3} />
                              Silly
                            </span>
                          )}
                          {record.categories.missed && (
                            <span className="px-2.5 py-1 bg-success/10 text-success text-[10px] font-black rounded-full uppercase tracking-tighter flex items-center gap-1">
                              <Target size={10} strokeWidth={3} />
                              Missed
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <button
                        onClick={() => removeRecord(record.id)}
                        className="p-2.5 text-error hover:bg-error/10 rounded-xl transition-colors active:scale-90"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="px-4 pb-4 flex justify-end">
                   <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary hover:gap-3 transition-all duration-300">
                      View Details
                      <ChevronRight size={14} strokeWidth={3} />
                   </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
