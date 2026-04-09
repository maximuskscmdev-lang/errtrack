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
    <nav className="fixed bottom-0 left-0 right-0 h-20 glass flex items-center justify-around z-50 px-4">
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = activeTab === tab.id

        return (
          <button
            key={tab.id}
            type="button"
            onClick={(e) => {
              e.preventDefault()
              setActiveTab(tab.id)
            }}
            className="flex-1 h-full flex flex-col items-center justify-center gap-1.5 transition-colors relative"
          >
            <motion.div
              animate={{
                scale: isActive ? 1.15 : 1,
                y: isActive ? -2 : 0,
              }}
              className={cn(
                "p-2 rounded-xl",
                isActive ? "text-primary" : "text-taupe"
              )}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </motion.div>
            
            <span className={cn(
              "text-[10px] font-bold uppercase tracking-widest transition-all",
              isActive ? "opacity-100 scale-100" : "opacity-40 scale-95"
            )}>
              {tab.label}
            </span>

            {isActive && (
              <motion.div
                layoutId="nav-indicator-bar"
                className="absolute top-0 w-8 h-1 bg-primary rounded-b-full shadow-[0_4px_12px_var(--color-primary)]"
              />
            )}
          </button>
        )
      })}
    </nav>
  )
}
