'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { Heart, Sparkles } from 'lucide-react'

interface WelcomeMessageProps {
  wantToLearn: string
  alreadyKnow: string
  age: number
  onComplete: () => void
}

const languageWelcomes: Record<string, { welcome: string, journey: string }> = {
  'en': { welcome: 'Welcome', journey: 'to your language journey!' },
  'hi': { welcome: 'स्वागत है', journey: 'आपकी भाषा यात्रा में!' },
  'bn': { welcome: 'স্বাগতম', journey: 'আপনার ভাষা যাত্রায়!' },
  'te': { welcome: 'స్వాగతం', journey: 'మీ భాషా ప్రయాణానికి!' },
  'mr': { welcome: 'स्वागत', journey: 'तुमच्या भाषा प्रवासात!' },
  'ta': { welcome: 'வரவேற்கிறோம்', journey: 'உங்கள் மொழிப் பயணத்திற்கு!' },
  'gu': { welcome: 'સ્વાગત', journey: 'તમારી ભાષા યાત્રામાં!' },
  'kn': { welcome: 'ಸ್ವಾಗತ', journey: 'ನಿಮ್ಮ ಭಾಷಾ ಪ್ರಯಾಣಕ್ಕೆ!' },
  'ml': { welcome: 'സ്വാഗതം', journey: 'നിങ്ങളുടെ ഭാഷാ യാത്രയിലേക്ക്!' },
  'or': { welcome: 'ସ୍ୱାଗତ', journey: 'ଆପଣଙ୍କ ଭାଷା ଯାତ୍ରାକୁ!' },
  'pa': { welcome: 'ਸਵਾਗਤ', journey: 'ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਯਾਤਰਾ ਵਿੱਚ!' },
  'ur': { welcome: 'خوش آمدید', journey: 'آپ کے زبان کے سفر میں!' },
  'as': { welcome: 'স্বাগতম', journey: 'আপোনাৰ ভাষাৰ যাত্ৰালৈ!' },
  'sa': { welcome: 'स्वागतम्', journey: 'भवतः भाषा यात्रायाम्!' }
}

const languageNames: Record<string, string> = {
  'en': 'English',
  'hi': 'Hindi',
  'bn': 'Bengali',
  'te': 'Telugu',
  'mr': 'Marathi',
  'ta': 'Tamil',
  'gu': 'Gujarati',
  'kn': 'Kannada',
  'ml': 'Malayalam',
  'or': 'Odia',
  'pa': 'Punjabi',
  'ur': 'Urdu',
  'as': 'Assamese',
  'sa': 'Sanskrit'
}

export function WelcomeMessage({ wantToLearn, alreadyKnow, age, onComplete }: WelcomeMessageProps) {
  const [currentMessage, setCurrentMessage] = useState(0)
  const [showContent, setShowContent] = useState(true)

  const messages = [
    {
      language: alreadyKnow,
      languageName: languageNames[alreadyKnow],
      welcome: languageWelcomes[alreadyKnow]?.welcome || 'Welcome',
      journey: languageWelcomes[alreadyKnow]?.journey || 'to your language journey!'
    },
    {
      language: wantToLearn,
      languageName: languageNames[wantToLearn],
      welcome: languageWelcomes[wantToLearn]?.welcome || 'Welcome',
      journey: languageWelcomes[wantToLearn]?.journey || 'to your language journey!'
    }
  ]

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentMessage === 0) {
        setShowContent(false)
        setTimeout(() => {
          setCurrentMessage(1)
          setShowContent(true)
        }, 500)
      }
    }, 3000)

    return () => clearTimeout(timer)
  }, [currentMessage])

  const handleComplete = () => {
    setShowContent(false)
    setTimeout(onComplete, 500)
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <AnimatePresence mode="wait">
        {showContent && (
          <motion.div
            key={currentMessage}
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -50 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <Card className="w-full max-w-lg bg-white/95 backdrop-blur-xl shadow-2xl border-white/50">
              <CardContent className="p-8 text-center space-y-6">
                {/* Animated Icons */}
                <motion.div 
                  className="flex justify-center gap-4"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                  <motion.div
                    animate={{ 
                      rotate: [0, 360],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                      scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                    }}
                  >
                    <Sparkles className="w-8 h-8 text-yellow-500" />
                  </motion.div>
                  <motion.div
                    animate={{ 
                      scale: [1, 1.3, 1]
                    }}
                    transition={{ 
                      duration: 1.5, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      delay: 0.5
                    }}
                  >
                    <Heart className="w-8 h-8 text-red-500" />
                  </motion.div>
                  <motion.div
                    animate={{ 
                      rotate: [360, 0],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                      scale: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }
                    }}
                  >
                    <Sparkles className="w-8 h-8 text-blue-500" />
                  </motion.div>
                </motion.div>

                {/* Welcome Message */}
                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="text-4xl text-gray-800 mb-2">
                    {messages[currentMessage].welcome}
                  </div>
                  <div className="text-xl text-gray-600">
                    {messages[currentMessage].journey}
                  </div>
                  <div className="text-sm text-orange-600 bg-orange-50 px-4 py-2 rounded-full inline-block">
                    in {messages[currentMessage].languageName}
                  </div>
                </motion.div>

                {/* Progress Dots */}
                <div className="flex justify-center gap-3">
                  {messages.map((_, index) => (
                    <motion.div
                      key={index}
                      className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                        index === currentMessage ? 'bg-orange-500' : 'bg-gray-300'
                      }`}
                      animate={index === currentMessage ? { scale: [1, 1.3, 1] } : {}}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  ))}
                </div>

                {/* Age-specific Message */}
                <motion.div
                  className="text-sm text-gray-500 bg-gray-50 px-4 py-3 rounded-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  {age <= 30 
                    ? "🚀 Ready to explore with energy and enthusiasm!"
                    : "🌟 Bringing wisdom and experience to your learning journey!"
                  }
                </motion.div>

                {/* Action Button - Only show on second message */}
                {currentMessage === 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                  >
                    <Button
                      onClick={handleComplete}
                      className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-3 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105"
                    >
                      <motion.div 
                        className="flex items-center gap-2"
                        whileHover={{ x: 3 }}
                        transition={{ duration: 0.2 }}
                      >
                        <span>Start Learning</span>
                        <motion.div
                          animate={{ x: [0, 3, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        >
                          →
                        </motion.div>
                      </motion.div>
                    </Button>
                  </motion.div>
                )}

                {/* Skip button for first message */}
                {currentMessage === 0 && (
                  <motion.button
                    onClick={() => {
                      setShowContent(false)
                      setTimeout(() => {
                        setCurrentMessage(1)
                        setShowContent(true)
                      }, 500)
                    }}
                    className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                  >
                    Skip to next language →
                  </motion.button>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
