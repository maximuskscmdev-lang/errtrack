import { useState, useRef, useCallback } from 'react'
import Webcam from 'react-webcam'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, Check, RotateCcw, Save, X, Sparkles, Brain, AlertCircle, Target } from 'lucide-react'
import { useStore, type RecordId } from '../store'
import { v4 as uuidv4 } from 'uuid'

interface CaptureFlowProps {
  onComplete: () => void
}

export const CaptureFlow = ({ onComplete }: CaptureFlowProps) => {
  const [step, setStep] = useState<'question' | 'answer' | 'tag'>('question')
  const [questionImg, setQuestionImg] = useState<string | null>(null)
  const [answerImg, setAnswerImg] = useState<string | null>(null)
  const [categories, setCategories] = useState({
    conceptual: false,
    silly: false,
    missed: false,
  })

  const webcamRef = useRef<Webcam>(null)
  const addRecord = useStore((state) => state.addRecord)

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot()
    if (imageSrc) {
      if (step === 'question') {
        setQuestionImg(imageSrc)
        setStep('answer')
      } else if (step === 'answer') {
        setAnswerImg(imageSrc)
        setStep('tag')
      }
    }
  }, [step, webcamRef])

  const handleSave = () => {
    if (questionImg && answerImg) {
      const result = addRecord({
        id: uuidv4() as RecordId,
        timestamp: Date.now(),
        questionImage: questionImg,
        answerImage: answerImg,
        categories,
      })
      
      if (result.success) {
        onComplete()
      } else {
        alert(result.error) // Standard error feedback for now
      }
    }
  }

  const videoConstraints = {
    width: 1280,
    height: 720,
    facingMode: "environment"
  }

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col text-white pb-safe overflow-hidden">
      <header className="p-6 flex justify-between items-center bg-linear-to-b from-black/80 to-transparent z-10">
        <div className="flex flex-col">
          <h2 className="text-2xl font-black tracking-tighter flex items-center gap-2">
            <Sparkles className="text-primary" size={20} />
            {step === 'question' && 'Capture Problem'}
            {step === 'answer' && 'Capture Solution'}
            {step === 'tag' && 'Analysis'}
          </h2>
          <p className="text-[10px] uppercase tracking-widest font-bold opacity-50">
            {step === 'tag' ? 'Step 3 of 3' : `Step ${step === 'question' ? '1' : '2'} of 3`}
          </p>
        </div>
        <button 
          onClick={onComplete} 
          className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors active:scale-90"
        >
          <X size={24} />
        </button>
      </header>

      <div className="flex-1 relative flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {step !== 'tag' ? (
            <motion.div
              key="camera"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full h-full relative"
            >
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                videoConstraints={videoConstraints}
                className="w-full h-full object-cover"
              />
              {/* Camera Overlays */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-8">
                 <div className="w-full h-full border-2 border-dashed border-white/30 rounded-[2rem] flex items-center justify-center">
                    <div className="w-12 h-12 border-t-2 border-l-2 border-white absolute top-0 left-0 rounded-tl-3xl" />
                    <div className="w-12 h-12 border-t-2 border-r-2 border-white absolute top-0 right-0 rounded-tr-3xl" />
                    <div className="w-12 h-12 border-b-2 border-l-2 border-white absolute bottom-0 left-0 rounded-bl-3xl" />
                    <div className="w-12 h-12 border-b-2 border-r-2 border-white absolute bottom-0 right-0 rounded-br-3xl" />
                 </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="tagging"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full p-8 flex flex-col gap-10 bg-black h-full overflow-y-auto pt-10"
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] uppercase tracking-widest font-black opacity-40">The Question</span>
                  <div className="relative rounded-[1.5rem] overflow-hidden border border-white/10 aspect-video shadow-2xl">
                    <img src={questionImg!} className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] uppercase tracking-widest font-black opacity-40">Your Answer</span>
                  <div className="relative rounded-[1.5rem] overflow-hidden border border-white/10 aspect-video shadow-2xl">
                    <img src={answerImg!} className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="space-y-1">
                  <h3 className="text-3xl font-black tracking-tightest">What happened?</h3>
                  <p className="text-sm font-medium opacity-50">Be honest with yourself to grow.</p>
                </div>
                
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { key: 'conceptual', label: 'Conceptual', icon: Brain, color: 'bg-primary', desc: 'Logic gap or theory misunderstanding' },
                    { key: 'silly', label: 'Silly Mistake', icon: AlertCircle, color: 'bg-accent', desc: 'Careless calculation or misread' },
                    { key: 'missed', label: 'Missed Part', icon: Target, color: 'bg-success', desc: 'Skipped conditions or edge cases' },
                  ].map((cat) => {
                    const isSelected = categories[cat.key as keyof typeof categories]
                    return (
                      <button
                        key={cat.key}
                        onClick={() => setCategories(prev => ({ ...prev, [cat.key]: !prev[cat.key as keyof typeof prev] }))}
                        className={`p-6 rounded-[2rem] border-2 text-left transition-liquid flex items-center gap-5 relative overflow-hidden group active:scale-95 ${
                          isSelected 
                            ? `bg-white/10 border-${cat.color.split('-')[1]}` 
                            : 'bg-white/5 border-white/5'
                        }`}
                      >
                        <div className={`p-4 rounded-2xl ${isSelected ? cat.color : 'bg-white/10'} transition-colors duration-500`}>
                          <cat.icon size={24} strokeWidth={isSelected ? 2.5 : 1.5} />
                        </div>
                        <div className="flex flex-col flex-1">
                          <span className="font-black text-xl tracking-tight">{cat.label}</span>
                          <span className="text-xs font-medium opacity-50">{cat.desc}</span>
                        </div>
                        {isSelected && (
                          <motion.div 
                            layoutId="check"
                            className="bg-white text-black p-1.5 rounded-full"
                          >
                            <Check size={16} strokeWidth={4} />
                          </motion.div>
                        )}
                        {isSelected && (
                          <div className={`absolute -right-4 -bottom-4 w-20 h-20 opacity-20 blur-2xl rounded-full ${cat.color}`} />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className="p-10 bg-linear-to-t from-black to-transparent flex flex-col items-center gap-8">
        {step !== 'tag' ? (
          <div className="flex items-center gap-12">
            <button 
              onClick={() => {
                if (step === 'answer') setStep('question')
                else onComplete()
              }}
              className="p-5 bg-white/10 rounded-full hover:bg-white/20 active:scale-90 transition-all border border-white/10"
            >
              <RotateCcw size={28} />
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.85 }}
              onClick={capture}
              className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-black shadow-[0_0_50px_rgba(255,255,255,0.3)] relative group"
            >
              <div className="absolute inset-2 border-2 border-black/10 rounded-full group-hover:scale-110 transition-transform duration-500" />
              <Camera size={44} />
            </motion.button>
            <div className="w-[68px]" /> {/* Visual balance */}
          </div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSave}
            disabled={!categories.conceptual && !categories.silly && !categories.missed}
            className="w-full bg-primary py-6 rounded-[2rem] font-black text-2xl flex items-center justify-center gap-4 shadow-2xl shadow-primary/40 disabled:opacity-20 disabled:grayscale transition-all duration-500"
          >
            <Save size={28} strokeWidth={2.5} />
            Finalize Entry
          </motion.button>
        )}
      </footer>
    </div>
  )
}
