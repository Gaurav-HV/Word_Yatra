'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { Users, Award, Globe } from 'lucide-react'
// // import logoImage from 'figma:asset/936f4091cdc501d62b557b9052a6c2b44de0726c.png'  // 🔧 Commented out invalid Figma asset  // 🔧 Removed invalid Figma asset
// // import backgroundImage from 'figma:asset/166c5015b3eb2ae735dd165e5f362f0682b6c3d0.png'  // 🔧 Commented out invalid Figma asset  // 🔧 Removed invalid Figma asset

interface WelcomePageProps {
  onGetStarted: () => void
}

export function WelcomePage({ onGetStarted }: WelcomePageProps) {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">

      <div className="absolute inset-0 opacity-0" />

      {/* Gradient Overlay for Better Readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-orange-50/80 to-yellow-50/70" />

      {/* Subtle Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 6 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-orange-200/20 rounded-full"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
            }}
            animate={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
        
        {/* Logo Section */}
        <motion.div 
          className="text-center space-y-12 mb-16"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          
          {/* Circular Logo */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ y: -30 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          >
            {/* Circular Container with Subtle Glow */}
            <motion.div
              className="relative w-72 h-72 bg-white rounded-full shadow-2xl flex items-center justify-center border-4 border-orange-100"
              animate={{ 
                boxShadow: [
                  "0 25px 50px -12px rgba(251, 146, 60, 0.25)",
                  "0 25px 50px -12px rgba(251, 146, 60, 0.4)",
                  "0 25px 50px -12px rgba(251, 146, 60, 0.25)"
                ]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
            >
              {/* Logo Image */}
              <div className="w-56 h-56 rounded-full flex items-center justify-center bg-gradient-to-br from-orange-500 to-red-500 text-white text-4xl font-bold">
  WY
</div>

              {/* Subtle Rotating Border */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-r from-orange-300 via-transparent to-red-300"
                style={{ 
                  background: 'linear-gradient(45deg, transparent, rgba(251, 146, 60, 0.3), transparent)',
                  maskImage: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  maskComposite: 'xor',
                  WebkitMaskComposite: 'xor'
                }}
                animate={{ rotate: 360 }}
                transition={{ 
                  duration: 15, 
                  repeat: Infinity, 
                  ease: "linear" 
                }}
              />
            </motion.div>
          </motion.div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="space-y-4"
          >
            <motion.p 
              className="text-2xl text-gray-700 max-w-2xl mx-auto"
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              Stop nodding, Start talking.
            </motion.p>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Embark on a journey to discover the rich heritage of Indian languages
            </p>
          </motion.div>

          {/* Feature Icons */}
          <motion.div 
            className="flex justify-center gap-16 mt-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <motion.div
              className="text-center space-y-4"
              whileHover={{ scale: 1.1 }}
              animate={{ y: [0, -8, 0] }}
              transition={{ 
                y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                
              }}
            >
              <div className="w-18 h-18 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-xl mx-auto">
                <Users className="w-9 h-9 text-white" />
              </div>
              <p className="text-gray-700">Interactive Learning</p>
            </motion.div>

            <motion.div
              className="text-center space-y-4"
              whileHover={{ scale: 1.1 }}
              animate={{ y: [0, -8, 0] }}
              transition={{ 
                y: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
                
              }}
            >
              <div className="w-18 h-18 bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl flex items-center justify-center shadow-xl mx-auto">
                <Award className="w-9 h-9 text-white" />
              </div>
              <p className="text-gray-700">Track Progress</p>
            </motion.div>

            <motion.div
              className="text-center space-y-4"
              whileHover={{ scale: 1.1 }}
              animate={{ y: [0, -8, 0] }}
              transition={{ 
                y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 },
                
              }}
            >
              <div className="w-18 h-18 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-xl mx-auto">
                <Globe className="w-9 h-9 text-white" />
              </div>
              <p className="text-gray-700">Cultural Context</p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Get Started Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
        >
          <Button
            onClick={onGetStarted}
            className="px-12 py-6 text-xl bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 hover:from-orange-600 hover:via-red-600 hover:to-pink-600 text-white shadow-2xl border-0 rounded-2xl transition-all duration-300"
          >
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <span>Get Started</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="text-2xl"
              >
                →
              </motion.div>
            </motion.div>
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
