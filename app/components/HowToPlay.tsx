'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import IndianFlag from './IndianFlag';

interface HowToPlayProps {
  onClose: () => void;
}

const HowToPlay: React.FC<HowToPlayProps> = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: "🎯 Objective",
      content: "Guess the historic Indian freedom slogans by selecting letters. Each slogan represents a famous rallying cry from India's independence movement!",
      icon: "flag",
      color: "from-orange-400 to-red-500"
    },
    {
      title: "💝 Lives System", 
      content: "You start with 6 points (6 lives). Each wrong letter guess reduces your score by 1 point. Keep your points above 0 to win!",
      icon: "❤️",
      color: "from-red-400 to-pink-500"
    },
    {
      title: "⌨️ How to Guess",
      content: "Guess a letter that you think is in the word and the host will click on that letter on the screen. Green buttons show correct guesses, red buttons show wrong ones.",
      icon: "🔤",
      color: "from-blue-400 to-indigo-500"
    },
    {
      title: "💡 Get Help",
      content: "After 3 wrong guesses you can ask the host to reveal the hint!",
      icon: "🔍",
      color: "from-yellow-400 to-orange-500"
    },
    {
      title: "⚠️ Elimination Criteria",
      content: "If all the body parts of the hangman are made (6 wrong guesses), then your team is eliminated!",
      icon: "💀",
      color: "from-red-500 to-rose-600",
      showHangman: true
    },
    {
      title: "🏆 Win & Learn",
      content: "Complete the slogan before running out of points! Learn about the freedom fighter who said it and the historical context.",
      icon: "🎉",
      color: "from-green-400 to-emerald-500"
    }
  ];

  const nextStep = () => {
    setCurrentStep((prev) => (prev + 1) % steps.length);
  };

  const prevStep = () => {
    setCurrentStep((prev) => (prev - 1 + steps.length) % steps.length);
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.3,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  // Simple Hangman SVG Components
  const EmptyGallows = () => (
    <svg width="120" height="140" viewBox="0 0 300 350" className="mx-auto">
      {/* Static gallows structure only */}
      <g stroke="#8b5a2b" strokeWidth="6" fill="none">
        {/* Base */}
        <line x1="20" y1="320" x2="180" y2="320" />
        {/* Vertical post */}
        <line x1="50" y1="320" x2="50" y2="30" />
        {/* Top beam */}
        <line x1="50" y1="30" x2="180" y2="30" />
        {/* Noose rope */}
        <line x1="180" y1="30" x2="180" y2="70" />
      </g>
    </svg>
  );

  const FullHangman = () => (
    <svg width="120" height="140" viewBox="0 0 300 350" className="mx-auto">
      {/* Static gallows structure */}
      <g stroke="#8b5a2b" strokeWidth="6" fill="none">
        {/* Base */}
        <line x1="20" y1="320" x2="180" y2="320" />
        {/* Vertical post */}
        <line x1="50" y1="320" x2="50" y2="30" />
        {/* Top beam */}
        <line x1="50" y1="30" x2="180" y2="30" />
        {/* Noose rope */}
        <line x1="180" y1="30" x2="180" y2="70" />
      </g>
      
      {/* Complete hangman figure */}
      <g stroke="#dc2626" strokeWidth="4" fill="none">
        {/* Head */}
        <circle cx="180" cy="85" r="15" />
        {/* Body */}
        <line x1="180" y1="100" x2="180" y2="200" />
        {/* Left arm */}
        <line x1="180" y1="130" x2="140" y2="160" />
        {/* Right arm */}
        <line x1="180" y1="130" x2="220" y2="160" />
        {/* Left leg */}
        <line x1="180" y1="200" x2="150" y2="250" />
        {/* Right leg */}
        <line x1="180" y1="200" x2="210" y2="250" />
      </g>
    </svg>
  );

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[95vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <motion.div 
          variants={itemVariants}
          className="bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 text-white p-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <IndianFlag width={40} height={27} className="shadow-lg rounded-sm" />
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold">How to Play</h1>
                <p className="text-sm sm:text-base opacity-90">Freedom Slogans Hangman</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white text-2xl font-bold w-10 h-10 rounded-full hover:bg-white/20 transition-all duration-200 flex items-center justify-center"
            >
              ×
            </button>
          </div>
        </motion.div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {/* Step Indicator */}
          <motion.div 
            variants={itemVariants}
            className="flex justify-center mb-8"
          >
            <div className="flex gap-2">
              {steps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStep(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentStep 
                      ? 'bg-gradient-to-r from-orange-400 to-red-500 scale-125' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Current Step */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="text-center mb-8"
          >
            <div className={`inline-block p-6 rounded-2xl bg-gradient-to-br ${steps[currentStep].color} text-white shadow-xl mb-6`}>
              <div className="text-6xl mb-4 flex justify-center">
                {steps[currentStep].icon === 'flag' ? (
                  <img 
                    src="/Indian-flag.svg" 
                    alt="Indian Flag" 
                    className="w-16 h-12 sm:w-20 sm:h-14 object-contain drop-shadow-lg"
                  />
                ) : (
                  steps[currentStep].icon
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">{steps[currentStep].title}</h2>
              <p className="text-lg sm:text-xl leading-relaxed max-w-2xl">
                {steps[currentStep].content}
              </p>
              
              {/* Hangman Before/After Comparison for Elimination Criteria */}
              {steps[currentStep].showHangman && (
                <div className="mt-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
                    {/* Before - Empty Gallows */}
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                      <h3 className="text-lg font-bold mb-3 text-center">🟢 Safe (0 wrong guesses)</h3>
                      <div className="bg-white/30 rounded-lg p-3">
                        <EmptyGallows />
                      </div>
                    </div>
                    
                    {/* After - Full Hangman */}
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                      <h3 className="text-lg font-bold mb-3 text-center">🔴 Eliminated (6 wrong guesses)</h3>
                      <div className="bg-white/30 rounded-lg p-3">
                        <FullHangman />
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-sm mt-4 opacity-90 max-w-xl mx-auto">
                    Each wrong guess adds a body part. Avoid getting the complete hangman figure!
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div 
            variants={itemVariants}
            className="flex justify-between items-center"
          >
            <button
              onClick={prevStep}
              className="flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl font-semibold text-gray-700 transition-all duration-200 hover:scale-105"
            >
              ← Previous
            </button>
            
            <span className="text-sm text-gray-500 font-medium">
              {currentStep + 1} of {steps.length}
            </span>
            
            <button
              onClick={nextStep}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 text-white rounded-xl font-semibold transition-all duration-200 hover:scale-105 shadow-lg"
            >
              Next →
            </button>
          </motion.div>


          {/* Start Playing Button */}
          <motion.div 
            variants={itemVariants}
            className="text-center mt-8"
          >
            <button
              onClick={onClose}
              className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold text-lg rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              🚀 Start Playing Now!
            </button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HowToPlay;
