'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Separator } from './ui/separator'
import { Eye, EyeOff, Mail, Lock, Phone, ArrowLeft } from 'lucide-react'
// // import peopleBackgroundImage from 'figma:asset/166c5015b3eb2ae735dd165e5f362f0682b6c3d0.png'  // 🔧 Commented out invalid Figma asset  // 🔧 Removed invalid Figma asset
// // import languageCloudImage from 'figma:asset/b260f6765cc6fcebb568d7cc1054fc156d462617.png'  // 🔧 Commented out invalid Figma asset  // 🔧 Removed invalid Figma asset

interface LoginPageProps {
  onBack: () => void
  onLoginSuccess: (method: 'email' | 'phone', value: string) => void
}

export function LoginPage({ onBack, onLoginSuccess }: LoginPageProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [isLogin, setIsLogin] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [currentTab, setCurrentTab] = useState<'email' | 'phone'>('email')
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    name: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate authentication process
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsLoading(false)
    
    // Proceed to OTP verification
    const contactMethod = currentTab
    const contactValue = contactMethod === 'email' ? formData.email : formData.phone
    onLoginSuccess(contactMethod, contactValue)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
      {/* Background Images with Fade */}
      <div className="absolute inset-0 opacity-0" />
      
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 opacity-0" />

      {/* Gradient Overlay for Better Readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-orange-50/60 to-yellow-50/70" />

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
          <div className="w-full max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Side - Cultural Branding */}
            <motion.div 
              className="text-center lg:text-left space-y-8"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="space-y-6">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <h1 className="text-5xl lg:text-6xl text-gray-800 tracking-tight mb-4">Word Yatra</h1>
                  <p className="text-xl text-orange-600 mb-6">Language Learning Journey</p>
                </motion.div>

                <motion.div 
                  className="space-y-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <p className="text-2xl text-gray-700 max-w-lg mx-auto lg:mx-0">
                    Join millions learning India's diverse languages
                  </p>
                  <p className="text-lg text-gray-600 max-w-lg mx-auto lg:mx-0">
                    Experience the rich linguistic heritage through interactive lessons
                  </p>
                </motion.div>

                {/* Comprehensive Language Showcase */}
                <motion.div 
                  className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-2xl mx-auto lg:mx-0"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  {[
                    { script: "हिंदी", name: "Hindi" },
                    { script: "বাংলা", name: "Bengali" },
                    { script: "తెలుగు", name: "Telugu" },
                    { script: "मराठी", name: "Marathi" },
                    { script: "தமிழ்", name: "Tamil" },
                    { script: "ગુજરાતી", name: "Gujarati" },
                    { script: "ಕನ್ನಡ", name: "Kannada" },
                    { script: "മലയാളം", name: "Malayalam" },
                    { script: "ଓଡ଼ିଆ", name: "Odia" },
                    { script: "ਪੰਜਾਬੀ", name: "Punjabi" },
                    { script: "اردو", name: "Urdu" },
                    { script: "অসমীয়া", name: "Assamese" }
                  ].map((lang, index) => (
                    <motion.div
                      key={lang.name}
                      className="p-3 bg-white/80 backdrop-blur-sm rounded-lg shadow-md border border-white/60"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 + index * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="text-center">
                        <div className="text-lg mb-1">{lang.script}</div>
                        <div className="text-xs text-gray-600">{lang.name}</div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Cultural Quote */}
                <motion.div
                  className="hidden lg:block p-6 bg-gradient-to-r from-orange-100/80 to-red-100/80 backdrop-blur-sm rounded-2xl border border-orange-200/50 max-w-lg mx-auto lg:mx-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  <p className="text-lg text-gray-700 italic text-center">
                    "Unity in Diversity"
                  </p>
                  <p className="text-sm text-gray-600 text-center mt-2">
                    Celebrating India's linguistic richness
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Side - Login/Signup Form */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            >
              <Card className="w-full max-w-md mx-auto bg-white/90 backdrop-blur-xl shadow-2xl border-white/50">
                <CardHeader className="space-y-3 text-center pb-6">
                  <CardTitle className="text-3xl text-gray-800">
                    {isLogin ? "Welcome Back!" : "Join Word Yatra"}
                  </CardTitle>
                  <p className="text-gray-600">
                    {isLogin 
                      ? "Continue your language learning journey" 
                      : "Start your journey into Indian languages"
                    }
                  </p>
                </CardHeader>

                <CardContent>
                  <Tabs value={isLogin ? "login" : "signup"} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-6">
                      <TabsTrigger 
                        value="login" 
                        onClick={() => setIsLogin(true)}
                        className="text-sm"
                      >
                        Login
                      </TabsTrigger>
                      <TabsTrigger 
                        value="signup" 
                        onClick={() => setIsLogin(false)}
                        className="text-sm"
                      >
                        Sign Up
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="login" className="space-y-6">
                      <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Email/Phone Tabs */}
                        <Tabs value={currentTab} onValueChange={(value) => setCurrentTab(value as 'email' | 'phone')} className="w-full">
                          <TabsList className="grid w-full grid-cols-2 mb-4">
                            <TabsTrigger value="email" className="text-xs">Email</TabsTrigger>
                            <TabsTrigger value="phone" className="text-xs">Phone</TabsTrigger>
                          </TabsList>

                          <TabsContent value="email" className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="email" className="text-gray-700">Email Address</Label>
                              <div className="relative">
                                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <Input
                                  id="email"
                                  type="email"
                                  placeholder="Enter your email"
                                  value={formData.email}
                                  onChange={(e) => handleInputChange('email', e.target.value)}
                                  className="pl-11 h-12 bg-white/70 border-gray-200 focus:border-orange-400 focus:ring-orange-200 transition-all duration-300"
                                  required
                                />
                              </div>
                            </div>
                          </TabsContent>

                          <TabsContent value="phone" className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="phone" className="text-gray-700">Phone Number</Label>
                              <div className="relative">
                                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <Input
                                  id="phone"
                                  type="tel"
                                  placeholder="+91 Enter your phone"
                                  value={formData.phone}
                                  onChange={(e) => handleInputChange('phone', e.target.value)}
                                  className="pl-11 h-12 bg-white/70 border-gray-200 focus:border-orange-400 focus:ring-orange-200 transition-all duration-300"
                                  required
                                />
                              </div>
                            </div>
                          </TabsContent>
                        </Tabs>

                        <div className="space-y-2">
                          <Label htmlFor="password" className="text-gray-700">Password</Label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <Input
                              id="password"
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter your password"
                              value={formData.password}
                              onChange={(e) => handleInputChange('password', e.target.value)}
                              className="pl-11 pr-11 h-12 bg-white/70 border-gray-200 focus:border-orange-400 focus:ring-orange-200 transition-all duration-300"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                            >
                              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-200" />
                            <span className="text-gray-600">Remember me</span>
                          </label>
                          <button type="button" className="text-orange-600 hover:text-orange-700 transition-colors">
                            Forgot password?
                          </button>
                        </div>

                        <Button
                          type="submit"
                          disabled={isLoading}
                          className="w-full h-12 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                        >
                          {isLoading ? (
                            <motion.div
                              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            />
                          ) : (
                            "Sign In"
                          )}
                        </Button>
                      </form>
                    </TabsContent>

                    <TabsContent value="signup" className="space-y-6">
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-gray-700">Full Name</Label>
                          <Input
                            id="name"
                            type="text"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            className="h-12 bg-white/70 border-gray-200 focus:border-orange-400 focus:ring-orange-200 transition-all duration-300"
                            required
                          />
                        </div>

                        {/* Email/Phone Tabs for Signup */}
                        <Tabs value={currentTab} onValueChange={(value) => setCurrentTab(value as 'email' | 'phone')} className="w-full">
                          <TabsList className="grid w-full grid-cols-2 mb-4">
                            <TabsTrigger value="email" className="text-xs">Email</TabsTrigger>
                            <TabsTrigger value="phone" className="text-xs">Phone</TabsTrigger>
                          </TabsList>

                          <TabsContent value="email" className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="signup-email" className="text-gray-700">Email Address</Label>
                              <div className="relative">
                                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <Input
                                  id="signup-email"
                                  type="email"
                                  placeholder="Enter your email"
                                  value={formData.email}
                                  onChange={(e) => handleInputChange('email', e.target.value)}
                                  className="pl-11 h-12 bg-white/70 border-gray-200 focus:border-orange-400 focus:ring-orange-200 transition-all duration-300"
                                  required
                                />
                              </div>
                            </div>
                          </TabsContent>

                          <TabsContent value="phone" className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="signup-phone" className="text-gray-700">Phone Number</Label>
                              <div className="relative">
                                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <Input
                                  id="signup-phone"
                                  type="tel"
                                  placeholder="+91 Enter your phone"
                                  value={formData.phone}
                                  onChange={(e) => handleInputChange('phone', e.target.value)}
                                  className="pl-11 h-12 bg-white/70 border-gray-200 focus:border-orange-400 focus:ring-orange-200 transition-all duration-300"
                                  required
                                />
                              </div>
                            </div>
                          </TabsContent>
                        </Tabs>

                        <div className="space-y-2">
                          <Label htmlFor="signup-password" className="text-gray-700">Password</Label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <Input
                              id="signup-password"
                              type={showPassword ? "text" : "password"}
                              placeholder="Create a password"
                              value={formData.password}
                              onChange={(e) => handleInputChange('password', e.target.value)}
                              className="pl-11 pr-11 h-12 bg-white/70 border-gray-200 focus:border-orange-400 focus:ring-orange-200 transition-all duration-300"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                            >
                              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="confirm-password" className="text-gray-700">Confirm Password</Label>
                          <Input
                            id="confirm-password"
                            type="password"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                            className="h-12 bg-white/70 border-gray-200 focus:border-orange-400 focus:ring-orange-200 transition-all duration-300"
                            required
                          />
                        </div>

                        <div className="text-sm">
                          <label className="flex items-start gap-3 cursor-pointer">
                            <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-200 mt-1" required />
                            <span className="text-gray-600 leading-relaxed">
                              I agree to the <span className="text-orange-600 hover:text-orange-700">Terms of Service</span> and <span className="text-orange-600 hover:text-orange-700">Privacy Policy</span>
                            </span>
                          </label>
                        </div>

                        <Button
                          type="submit"
                          disabled={isLoading}
                          className="w-full h-12 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                        >
                          {isLoading ? (
                            <motion.div
                              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            />
                          ) : (
                            "Create Account"
                          )}
                        </Button>
                      </form>
                    </TabsContent>
                  </Tabs>

                  {/* Social Login Separator */}
                  <div className="relative my-6">
                    <Separator className="bg-gray-200" />
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4 text-sm text-gray-500">
                      or continue with
                    </span>
                  </div>

                  {/* Social Login Buttons */}
                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="h-12 bg-white/70 border-gray-200 hover:bg-white/90">
                      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      Google
                    </Button>
                    <Button variant="outline" className="h-12 bg-white/70 border-gray-200 hover:bg-white/90">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                      Facebook
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
