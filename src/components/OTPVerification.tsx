'use client'

import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { ArrowLeft, Mail, Phone, Shield, Clock } from 'lucide-react'

interface OTPVerificationProps {
  onBack: () => void
  onVerifySuccess: () => void
  method: 'email' | 'phone'
  contact: string
}

export function OTPVerification({ onBack, onVerifySuccess, method, contact }: OTPVerificationProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [isLoading, setIsLoading] = useState(false)
  const [timeLeft, setTimeLeft] = useState(30)
  const [canResend, setCanResend] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setCanResend(true)
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return
    
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleVerify = async () => {
    const otpCode = otp.join('')
    if (otpCode.length !== 6) return

    setIsLoading(true)
    // Simulate OTP verification
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsLoading(false)
    
    // For demo purposes, accept any 6-digit code
    onVerifySuccess()
  }

  const handleResend = async () => {
    setCanResend(false)
    setTimeLeft(30)
    // Simulate resend OTP
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Restart timer
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setCanResend(true)
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const maskedContact = method === 'email' 
    ? contact.replace(/(.{2})(.*)(@.*)/, '$1***$3')
    : contact.replace(/(\+91)(\d{2})(.*)(\d{2})/, '$1 $2***$4')

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Animated background circles */}
        <motion.div
          className="absolute top-20 left-20 w-32 h-32 bg-orange-200/20 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-40 right-32 w-24 h-24 bg-yellow-200/20 rounded-full"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div
          className="absolute bottom-32 left-1/3 w-20 h-20 bg-red-200/20 rounded-full"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen p-4">
        {/* Back Button */}
        <motion.button
          onClick={onBack}
          className="fixed top-6 left-6 z-20 p-3 bg-white/90 backdrop-blur-xl rounded-full shadow-lg hover:bg-white transition-all duration-300"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </motion.button>

        <div className="flex items-center justify-center min-h-screen">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Card className="w-full max-w-md mx-auto bg-white/95 backdrop-blur-xl shadow-2xl border-white/50">
              <CardHeader className="text-center pb-6">
                <motion.div
                  className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  }}
                >
                  <Shield className="w-10 h-10 text-white" />
                </motion.div>
                
                <CardTitle className="text-2xl text-gray-800 mb-2">
                  Verify Your {method === 'email' ? 'Email' : 'Phone'}
                </CardTitle>
                <p className="text-gray-600 text-sm">
                  We've sent a 6-digit verification code to
                </p>
                <div className="flex items-center justify-center gap-2 mt-2">
                  {method === 'email' ? <Mail className="w-4 h-4 text-orange-600" /> : <Phone className="w-4 h-4 text-orange-600" />}
                  <span className="text-orange-600">{maskedContact}</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* OTP Input */}
                <div className="space-y-4">
                  <div className="flex justify-center gap-3">
                    {otp.map((digit, index) => (
                      <motion.input
                        key={index}
                        ref={(el) => (inputRefs.current[index] = el)}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        className="w-12 h-12 text-center text-xl bg-white/80 border-2 border-gray-200 rounded-lg focus:border-orange-400 focus:ring-orange-200 focus:ring-2 transition-all duration-300"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileFocus={{ scale: 1.1 }}
                      />
                    ))}
                  </div>
                </div>

                {/* Timer */}
                <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>
                    {canResend ? 'You can now resend the code' : `Resend code in ${timeLeft}s`}
                  </span>
                </div>

                {/* Verify Button */}
                <Button
                  onClick={handleVerify}
                  disabled={isLoading || otp.join('').length !== 6}
                  className="w-full h-12 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isLoading ? (
                    <motion.div
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                  ) : (
                    "Verify Code"
                  )}
                </Button>

                {/* Resend Code */}
                <div className="text-center">
                  <span className="text-sm text-gray-600">Didn't receive the code? </span>
                  <button
                    onClick={handleResend}
                    disabled={!canResend}
                    className="text-sm text-orange-600 hover:text-orange-700 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
                  >
                    Resend Code
                  </button>
                </div>

                {/* Security Note */}
                <div className="bg-orange-50/50 rounded-lg p-4 border border-orange-100">
                  <p className="text-xs text-gray-600 text-center">
                    🔒 For your security, this code will expire in 10 minutes. 
                    Never share this code with anyone.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
