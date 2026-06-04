"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  ArrowLeft,
  Languages,
  CheckCircle,
  ChevronDown,
} from "lucide-react";
// // import languageCloudImage from "figma:asset/b260f6765cc6fcebb568d7cc1054fc156d462617.png";  // 🔧 Commented out invalid Figma asset  // 🔧 Removed invalid Figma asset

interface LanguageSelectionProps {
  onBack: () => void;
  onComplete: (data: {
    wantToLearn: string;
    alreadyKnow: string;
    age: number;
  }) => void;
}

const languages = [
  { code: "en", name: "English", script: "English" },
  { code: "hi", name: "Hindi", script: "हिंदी" },
  { code: "bn", name: "Bengali", script: "বাংলা" },
  { code: "te", name: "Telugu", script: "తెలుగు" },
  { code: "mr", name: "Marathi", script: "मराठी" },
  { code: "ta", name: "Tamil", script: "தமிழ்" },
  { code: "gu", name: "Gujarati", script: "ગુજરાતી" },
  { code: "kn", name: "Kannada", script: "ಕನ್ನಡ" },
  { code: "ml", name: "Malayalam", script: "മലയാളം" },
  { code: "or", name: "Odia", script: "ଓଡ଼ିଆ" },
  { code: "pa", name: "Punjabi", script: "ਪੰਜਾਬੀ" },
  { code: "ur", name: "Urdu", script: "اردو" },
  { code: "as", name: "Assamese", script: "অসমীয়া" },
  { code: "sa", name: "Sanskrit", script: "संस्कृत" },
];

export function LanguageSelection({
  onBack,
  onComplete,
}: LanguageSelectionProps) {
  const [wantToLearn, setWantToLearn] = useState<string>("");
  const [alreadyKnow, setAlreadyKnow] = useState<string>("");
  const [age, setAge] = useState<number[]>([25]);

  const handleComplete = () => {
    if (wantToLearn && alreadyKnow) {
      onComplete({
        wantToLearn,
        alreadyKnow,
        age: age[0],
      });
    }
  };

  const canProceed =
    wantToLearn && alreadyKnow && wantToLearn !== alreadyKnow;

  const getLanguageDisplay = (code: string) => {
    const lang = languages.find((l) => l.code === code);
    return lang ? `${lang.script} (${lang.name})` : "";
  };

  const getAvailableLanguagesForKnow = () => {
    return languages.filter(
      (lang) => lang.code !== wantToLearn,
    );
  };

  const getAvailableLanguagesForLearn = () => {
    return languages.filter(
      (lang) => lang.code !== alreadyKnow,
    );
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
      {/* Background Image with Fade */}
      {/* Background Image Removed */}
<div className="absolute inset-0 opacity-0" />

      {/* Gradient Overlay for Better Readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-orange-50/70 to-yellow-50/80" />

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 6 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-orange-300/30 rounded-full"
            initial={{
              x:
                Math.random() *
                (typeof window !== "undefined"
                  ? window.innerWidth
                  : 1200),
              y:
                Math.random() *
                (typeof window !== "undefined"
                  ? window.innerHeight
                  : 800),
            }}
            animate={{
              x:
                Math.random() *
                (typeof window !== "undefined"
                  ? window.innerWidth
                  : 1200),
              y:
                Math.random() *
                (typeof window !== "undefined"
                  ? window.innerHeight
                  : 800),
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 18 + Math.random() * 12,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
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
            className="w-full max-w-2xl"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Card className="bg-white/95 backdrop-blur-xl shadow-2xl border-white/50">
              <CardHeader className="text-center pb-8">
                <motion.div
                  className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    rotate: {
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear",
                    },
                    scale: {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                >
                  <Languages className="w-8 h-8 text-white" />
                </motion.div>

                <CardTitle className="text-3xl text-gray-800 mb-2">
                  Let's Personalize Your Journey
                </CardTitle>
                <p className="text-gray-600">
                  Help us understand your language learning
                  goals and preferences
                </p>
              </CardHeader>

              <CardContent className="space-y-8">
                {/* Language I Want to Learn */}
                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Label className="text-lg text-gray-800 flex items-center gap-2">
                    <span>
                      Which language do you want to learn?
                    </span>
                    {wantToLearn && (
                      <CheckCircle className="w-5 h-5 text-orange-600" />
                    )}
                  </Label>
                  <Select
                    value={wantToLearn}
                    onValueChange={setWantToLearn}
                  >
                    <SelectTrigger className="h-14 text-lg bg-white/80 border-2 border-gray-200 focus:border-orange-400 transition-all duration-300">
                      <SelectValue placeholder="Select a language to learn" />
                    </SelectTrigger>
                    <SelectContent className="bg-white/95 backdrop-blur-xl border border-gray-200">
                      {getAvailableLanguagesForLearn().map(
                        (language) => (
                          <SelectItem
                            key={`learn-${language.code}`}
                            value={language.code}
                            className="text-lg py-3 hover:bg-orange-50 cursor-pointer"
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-xl">
                                {language.script}
                              </span>
                              <span className="text-gray-600">
                                ({language.name})
                              </span>
                            </div>
                          </SelectItem>
                        ),
                      )}
                    </SelectContent>
                  </Select>
                </motion.div>

                {/* Language I Already Know */}
                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Label className="text-lg text-gray-800 flex items-center gap-2">
                    <span>
                      Which language do you already know well?
                    </span>
                    {alreadyKnow && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                  </Label>
                  <Select
                    value={alreadyKnow}
                    onValueChange={setAlreadyKnow}
                  >
                    <SelectTrigger className="h-14 text-lg bg-white/80 border-2 border-gray-200 focus:border-green-400 transition-all duration-300">
                      <SelectValue placeholder="Select a language you know" />
                    </SelectTrigger>
                    <SelectContent className="bg-white/95 backdrop-blur-xl border border-gray-200">
                      {getAvailableLanguagesForKnow().map(
                        (language) => (
                          <SelectItem
                            key={`know-${language.code}`}
                            value={language.code}
                            className="text-lg py-3 hover:bg-green-50 cursor-pointer"
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-xl">
                                {language.script}
                              </span>
                              <span className="text-gray-600">
                                ({language.name})
                              </span>
                            </div>
                          </SelectItem>
                        ),
                      )}
                    </SelectContent>
                  </Select>
                  {wantToLearn &&
                    alreadyKnow === wantToLearn && (
                      <motion.p
                        className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        ⚠️ Please select a different language
                        that you already know
                      </motion.p>
                    )}
                </motion.div>

                {/* Selected Languages Summary */}
                {wantToLearn &&
                  alreadyKnow &&
                  wantToLearn !== alreadyKnow && (
                    <motion.div
                      className="bg-gradient-to-r from-orange-50 to-green-50 p-4 rounded-xl border border-orange-200"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className="text-center space-y-2">
                        <p className="text-sm text-gray-600">
                          Your learning journey:
                        </p>
                        <div className="flex items-center justify-center gap-4">
                          <div className="bg-green-100 px-3 py-2 rounded-lg">
                            <span className="text-sm text-green-700">
                              From:{" "}
                              {getLanguageDisplay(alreadyKnow)}
                            </span>
                          </div>
                          <span className="text-gray-500">
                            →
                          </span>
                          <div className="bg-orange-100 px-3 py-2 rounded-lg">
                            <span className="text-sm text-orange-700">
                              To:{" "}
                              {getLanguageDisplay(wantToLearn)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                {/* Age Slider */}
                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <Label className="text-lg text-gray-800">
                    What's your age?
                  </Label>
                  <div className="space-y-4">
                    <div className="px-4">
                      <Slider
                        value={age}
                        onValueChange={setAge}
                        max={120}
                        min={1}
                        step={1}
                        className="w-full"
                      />
                    </div>
                    <div className="flex justify-between text-sm text-gray-600 px-4">
                      <span>1 year</span>
                      <div className="text-center bg-blue-100 px-4 py-2 rounded-full">
                        <span className="text-blue-700 font-medium">
                          {age[0]} years old
                        </span>
                      </div>
                      <span>120+ years</span>
                    </div>
                    <div className="text-center text-sm text-gray-500">
                      This helps us customize your learning
                      experience based on your age group
                    </div>
                  </div>
                </motion.div>

                {/* Continue Button */}
                <motion.div
                  className="pt-6"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                >
                  <Button
                    onClick={handleComplete}
                    disabled={!canProceed}
                    className="w-full h-14 text-lg bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    <motion.div
                      className="flex items-center gap-3"
                      whileHover={canProceed ? { x: 5 } : {}}
                      transition={{ duration: 0.2 }}
                    >
                      <span>Continue Journey</span>
                      <motion.div
                        animate={
                          canProceed ? { x: [0, 5, 0] } : {}
                        }
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="text-2xl"
                      >
                        →
                      </motion.div>
                    </motion.div>
                  </Button>
                </motion.div>

                {/* Progress Indicator */}
                <motion.div
                  className="flex justify-center space-x-2 pt-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.1 }}
                >
                  <div
                    className={`w-3 h-3 rounded-full transition-colors duration-300 ${wantToLearn ? "bg-orange-500" : "bg-gray-300"}`}
                  />
                  <div
                    className={`w-3 h-3 rounded-full transition-colors duration-300 ${alreadyKnow && wantToLearn !== alreadyKnow ? "bg-green-500" : "bg-gray-300"}`}
                  />
                  <div
                    className={`w-3 h-3 rounded-full transition-colors duration-300 ${age[0] ? "bg-blue-500" : "bg-gray-300"}`}
                  />
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
