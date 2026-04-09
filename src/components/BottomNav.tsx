import { BarChart2, Camera, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

interface BottomNavProps {
  activeTab: 'dashboard' | 'capture' | 'history'
  setActiveTab: (tab: 'dashboard' | 'capture' | 'history') => void
}

export const BottomNav = ({ activeTab, setActiveTab }: BottomNavProps) => {
  const tabs = [
    { id: 'dashboard', icon: BarChart2, label: 'Stats' },
    { id: 'capture', icon: Camera, label: 'Capture' },
    { id: 'history', icon: Clock, label: 'History' },
  ] as const

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white/80 dark:bg-black/80 backdrop-blur-lg border-t border-black/10 dark:border-white/10 flex items-center justify-around px-6 z-50">
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = activeTab === tab.id

        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="relative flex flex-col items-center gap-1 group"
          >
            <motion.div
              whileTap={{ scale: 0.9 }}
              className={cn(
                "p-2 rounded-2xl transition-liquid",
                isActive ? "bg-primary text-white" : "text-gray-500 hover:bg-black/5 dark:hover:bg-white/5"
              )}
            >
              <Icon size={24} />
            </motion.div>
            <span className={cn(
              "text-[10px] font-medium transition-all duration-300",
              isActive ? "opacity-100 scale-100" : "opacity-50 scale-95"
            )}>
              {tab.label}
            </span>
            {isActive && (
              <motion.div
                layoutId="nav-glow"
                className="absolute -top-1 bg-primary/20 blur-xl w-12 h-12 rounded-full -z-10"
              />
            )}
          </button>
        )
      })}
    </nav>
  )
}
