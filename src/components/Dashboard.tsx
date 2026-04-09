import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { motion } from 'framer-motion'
import { useStore } from '../store'
import { AlertCircle, Brain, Target, Info, Sparkles } from 'lucide-react'

export const Dashboard = () => {
  const records = useStore((state) => state.records)

  const counts = records.reduce(
    (acc, record) => {
      if (record.categories.conceptual) acc.conceptual++
      if (record.categories.silly) acc.silly++
      if (record.categories.missed) acc.missed++
      return acc
    },
    { conceptual: 0, silly: 0, missed: 0 }
  )

  const total = counts.conceptual + counts.silly + counts.missed

  const data = [
    { name: 'Conceptual', value: counts.conceptual, color: 'var(--color-primary)' },
    { name: 'Silly Mistake', value: counts.silly, color: 'var(--color-accent)' },
    { name: 'Missed Part', value: counts.missed, color: 'var(--color-success)' },
  ].filter(d => d.value > 0)

  return (
    <div className="flex flex-col gap-8 p-6 pb-32 max-w-lg mx-auto w-full min-h-screen">
      <header className="flex flex-col gap-1">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-5xl font-black tracking-tightest bg-clip-text text-transparent bg-linear-to-br from-primary to-accent"
        >
          My Stats
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-taupe font-medium text-lg"
        >
          Your learning trajectory
        </motion.p>
      </header>

      {records.length === 0 ? (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex-1 flex flex-col items-center justify-center gap-6 text-center p-12 glass rounded-[3rem] border-dashed border-2 border-primary/20"
        >
          <div className="p-6 bg-primary/10 rounded-full animate-pulse">
            <Target className="text-primary" size={64} strokeWidth={1.5} />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold">No Data Yet</h3>
            <p className="text-taupe leading-relaxed">
              Every mistake is a chance to grow. <br/>
              Capture your first error to see insights!
            </p>
          </div>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-8 rounded-[2.5rem] relative overflow-hidden group shadow-xl shadow-black/5"
          >
            <div className="absolute top-4 right-4 text-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Sparkles size={32} />
            </div>
            <div className="h-64 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={95}
                    paddingAngle={12}
                    dataKey="value"
                    stroke="none"
                    animationBegin={0}
                    animationDuration={1500}
                    animationEasing="ease-out"
                  >
                    {data.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.color} 
                        className="hover:opacity-80 transition-opacity duration-300 cursor-pointer"
                      />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      borderRadius: '24px', 
                      border: 'none', 
                      boxShadow: '0 20px 50px rgba(0,0,0,0.1)',
                      backdropFilter: 'blur(20px)',
                      backgroundColor: 'rgba(255,255,255,0.8)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-4xl font-black">{total}</span>
                <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">Total</span>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Conceptual', value: counts.conceptual, icon: Brain, color: 'bg-primary' },
              { label: 'Silly', value: counts.silly, icon: AlertCircle, color: 'bg-accent' },
              { label: 'Missed', value: counts.missed, icon: Target, color: 'bg-success' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="glass p-5 rounded-[1.75rem] flex flex-col items-center gap-3 hover:shadow-lg transition-all duration-300 active:scale-95"
              >
                <div className={`p-3 rounded-2xl text-white shadow-lg ${stat.color}`}>
                  <stat.icon size={20} />
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-bold uppercase tracking-tight opacity-40">{stat.label}</p>
                  <p className="text-2xl font-black">{stat.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grainy-gradient p-8 rounded-[2.5rem] text-white shadow-2xl shadow-primary/20 flex gap-4 items-start"
          >
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
              <Info size={24} />
            </div>
            <div className="space-y-2">
              <h3 className="font-black text-xl leading-none">Smart Insight</h3>
              <p className="text-sm font-medium opacity-90 leading-relaxed">
                {total > 0 ? (
                  <>You have identified <span className="font-black underline decoration-2">{records.length}</span> critical areas. Your focus should be on <span className="font-black underline decoration-2">{data.sort((a,b) => b.value - a.value)[0].name}</span> patterns.</>
                ) : (
                  "Capture your mistakes to get personalized AI learning insights."
                )}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
