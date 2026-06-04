"use client";

import React, { useState } from "react";
import { WelcomePage } from "./components/WelcomePage";
import { LoginPage } from "./components/LoginPage";
import { OTPVerification } from "./components/OTPVerification";
import { LanguageSelection } from "./components/LanguageSelection";
import { WelcomeMessage } from "./components/WelcomeMessage";

type PageType =
  | "welcome"
  | "login"
  | "otp"
  | "language-selection"
  | "welcome-message"
  | "dashboard";

export default function App() {
  const [currentPage, setCurrentPage] =
    useState<PageType>("welcome");
  const [otpData, setOtpData] = useState<{
    method: "email" | "phone";
    contact: string;
  } | null>(null);
  const [languageData, setLanguageData] = useState<{
    wantToLearn: string;
    alreadyKnow: string;
    age: number;
  } | null>(null);

  const handleGetStarted = () => {
    setCurrentPage("login");
  };

  const handleBackToWelcome = () => {
    setCurrentPage("welcome");
  };

  const handleLoginSuccess = (
    method: "email" | "phone",
    contact: string,
  ) => {
    setOtpData({ method, contact });
    setCurrentPage("otp");
  };

  const handleBackToLogin = () => {
    setCurrentPage("login");
    setOtpData(null);
  };

  const handleOTPVerifySuccess = () => {
    setCurrentPage("language-selection");
  };

  const handleBackToOTP = () => {
    setCurrentPage("otp");
    setLanguageData(null);
  };

  const handleLanguageSelectionComplete = (data: {
    wantToLearn: string;
    alreadyKnow: string;
    age: number;
  }) => {
    setLanguageData(data);
    setCurrentPage("welcome-message");
  };

  const handleWelcomeMessageComplete = () => {
    setCurrentPage("dashboard");
    // Here you would typically redirect to the dashboard
    alert(
      "🎉 Setup complete! Welcome to Word Yatra Dashboard!",
    );
  };

  return (
    <>
      {currentPage === "welcome" && (
        <WelcomePage onGetStarted={handleGetStarted} />
      )}
      {currentPage === "login" && (
        <LoginPage
          onBack={handleBackToWelcome}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
      {currentPage === "otp" && otpData && (
        <OTPVerification
          onBack={handleBackToLogin}
          onVerifySuccess={handleOTPVerifySuccess}
          method={otpData.method}
          contact={otpData.contact}
        />
      )}
      {currentPage === "language-selection" && (
        <LanguageSelection
          onBack={handleBackToOTP}
          onComplete={handleLanguageSelectionComplete}
        />
      )}
      {currentPage === "welcome-message" && languageData && (
        <WelcomeMessage
          wantToLearn={languageData.wantToLearn}
          alreadyKnow={languageData.alreadyKnow}
          age={languageData.age}
          onComplete={handleWelcomeMessageComplete}
        />
      )}
    </>
  );
}
