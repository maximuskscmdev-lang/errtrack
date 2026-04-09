import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { motion } from 'framer-motion'
import { useStore } from '../store'
import { AlertCircle, Brain, Target } from 'lucide-react'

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
    { name: 'Conceptual', value: counts.conceptual, color: '#aa3bff' },
    { name: 'Silly Mistake', value: counts.silly, color: '#ec4899' },
    { name: 'Missed Part', value: counts.missed, color: '#3b82f6' },
  ].filter(d => d.value > 0)

  return (
    <div className="flex flex-col gap-6 p-6 pb-24 max-w-lg mx-auto w-full min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-2"
      >
        <h1 className="text-4xl font-bold tracking-tighter">My Stats</h1>
        <p className="text-gray-500">Visualizing your learning progress</p>
      </motion.div>

      {records.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center p-8 bg-gray-50 dark:bg-white/5 rounded-3xl border border-dashed border-gray-200 dark:border-white/10">
          <Target className="text-gray-300" size={48} />
          <p className="text-gray-500">No data yet. Start capturing your mistakes!</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white dark:bg-white/5 p-6 rounded-3xl border border-black/5 dark:border-white/5 inner-glow h-80 w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={8}
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={1500}
                    animationEasing="ease-out"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Conceptual', value: counts.conceptual, icon: Brain, color: 'bg-[#aa3bff]' },
                { label: 'Silly', value: counts.silly, icon: AlertCircle, color: 'bg-[#ec4899]' },
                { label: 'Missed', value: counts.missed, icon: Target, color: 'bg-[#3b82f6]' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white dark:bg-white/5 p-4 rounded-2xl border border-black/5 dark:border-white/5 flex flex-col items-center gap-2"
                >
                  <div className={`p-2 rounded-xl text-white ${stat.color}`}>
                    <stat.icon size={16} />
                  </div>
                  <span className="text-xs font-semibold">{stat.label}</span>
                  <span className="text-xl font-bold">{stat.value}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-primary/10 p-6 rounded-3xl border border-primary/20"
            >
              <h3 className="font-bold text-lg mb-1">Insights</h3>
              <p className="text-sm opacity-80 leading-relaxed">
                Total mistakes tracked: <span className="font-bold">{records.length}</span>.
                {total > 0 && (
                  <> Your most common type is <span className="font-bold">
                    {data.sort((a,b) => b.value - a.value)[0].name}
                  </span>.</>
                )}
              </p>
            </motion.div>
          </div>
        </>
      )}
    </div>
  )
}
