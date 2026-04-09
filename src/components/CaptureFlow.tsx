import { useState, useRef, useCallback } from 'react'
import Webcam from 'react-webcam'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, Check, RotateCcw, Save, X } from 'lucide-react'
import { useStore } from '../store'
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
      addRecord({
        id: uuidv4(),
        timestamp: Date.now(),
        questionImage: questionImg,
        answerImage: answerImg,
        categories,
      })
      onComplete()
    }
  }

  const videoConstraints = {
    width: 1280,
    height: 720,
    facingMode: "environment"
  }

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col text-white pb-safe">
      <div className="p-6 flex justify-between items-center bg-black/50 backdrop-blur-md">
        <h2 className="text-xl font-bold tracking-tight">
          {step === 'question' && 'Capture Question'}
          {step === 'answer' && 'Capture Answer'}
          {step === 'tag' && 'Tag & Categorize'}
        </h2>
        <button onClick={onComplete} className="p-2 bg-white/10 rounded-full">
          <X size={24} />
        </button>
      </div>

      <div className="flex-1 relative flex flex-col items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          {step !== 'tag' ? (
            <motion.div
              key="camera"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full h-full"
            >
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                videoConstraints={videoConstraints}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-[20px] border-black/20 pointer-events-none">
                 <div className="w-full h-full border border-white/20 rounded-xl" />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="tagging"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full p-8 flex flex-col gap-8 bg-black h-full overflow-y-auto"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-widest opacity-50">Question</span>
                  <img src={questionImg!} className="rounded-xl border border-white/10 aspect-video object-cover" />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-widest opacity-50">Answer</span>
                  <img src={answerImg!} className="rounded-xl border border-white/10 aspect-video object-cover" />
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="text-2xl font-bold">What went wrong?</h3>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { key: 'conceptual', label: 'Conceptual Error', desc: 'I didn\'t understand the core logic' },
                    { key: 'silly', label: 'Silly Mistake', desc: 'Calculation or reading error' },
                    { key: 'missed', label: 'Missed Part', desc: 'Skipped a constraint or a case' },
                  ].map((cat) => (
                    <button
                      key={cat.key}
                      onClick={() => setCategories(prev => ({ ...prev, [cat.key]: !prev[cat.key as keyof typeof prev] }))}
                      className={`p-5 rounded-2xl border text-left transition-liquid flex justify-between items-center ${
                        categories[cat.key as keyof typeof categories] 
                          ? 'bg-primary border-primary' 
                          : 'bg-white/5 border-white/10'
                      }`}
                    >
                      <div className="flex flex-col">
                        <span className="font-bold text-lg">{cat.label}</span>
                        <span className="text-xs opacity-60">{cat.desc}</span>
                      </div>
                      {categories[cat.key as keyof typeof categories] && <Check size={20} />}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-10 bg-black/80 backdrop-blur-xl border-t border-white/10 flex justify-center items-center gap-12">
        {step !== 'tag' ? (
          <>
            <button 
              onClick={() => {
                if (step === 'answer') setStep('question')
                else onComplete()
              }}
              className="p-4 bg-white/10 rounded-full"
            >
              <RotateCcw size={28} />
            </button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={capture}
              className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-black"
            >
              <Camera size={40} />
            </motion.button>
            <div className="w-12 h-12" /> {/* Spacer */}
          </>
        ) : (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleSave}
            disabled={!categories.conceptual && !categories.silly && !categories.missed}
            className="w-full bg-primary py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale"
          >
            <Save size={24} />
            Save Record
          </motion.button>
        )}
      </div>
    </div>
  )
}
