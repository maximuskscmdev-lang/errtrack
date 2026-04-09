import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BottomNav } from './components/BottomNav'
import { Dashboard } from './components/Dashboard'
import { History } from './components/History'
import { CaptureFlow } from './components/CaptureFlow'

type Tab = 'dashboard' | 'capture' | 'history'

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard')
  const [isCapturing, setIsCapturing] = useState(false)

  const handleSetTab = (tab: Tab) => {
    if (tab === 'capture') {
      setIsCapturing(true)
    } else {
      setActiveTab(tab)
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] selection:bg-primary/30 selection:text-primary">
      <main className="max-w-2xl mx-auto min-h-screen relative pb-20">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 1.02 }}
              transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <Dashboard />
            </motion.div>
          )}
          {activeTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 1.02 }}
              transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <History />
            </motion.div>
          )}
        </AnimatePresence>

        <BottomNav activeTab={activeTab} setActiveTab={handleSetTab} />

        <AnimatePresence>
          {isCapturing && (
            <motion.div
              initial={{ opacity: 0, y: '100%' }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-0 z-[100]"
            >
              <CaptureFlow onComplete={() => setIsCapturing(false)} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}

export default App
