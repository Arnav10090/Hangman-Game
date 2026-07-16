'use client';

import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import { useEffect, useState } from 'react';
import { FreedomFighter } from '../data/freedomFighters';
import { GameStats } from '../types/game';
import IndianFlag from './IndianFlag';

interface VictoryScreenProps {
  freedomFighter: FreedomFighter;
  stats: GameStats;
  onPlayAgain: () => void;
  onNewGame: () => void;
}

const VictoryScreen: React.FC<VictoryScreenProps> = ({
  freedomFighter,
  stats,
  onPlayAgain,
  onNewGame
}) => {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateWindowSize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    
    updateWindowSize();
    window.addEventListener('resize', updateWindowSize);
    return () => window.removeEventListener('resize', updateWindowSize);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        damping: 20
      }
    }
  };

  const getCategoryEmoji = (category: string) => {
    switch (category) {
      case 'revolutionary': return '⚔️';
      case 'politician': return '🏛️';
      case 'activist': return '✊';
      case 'warrior': return '🛡️';
      default: return '🌟';
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 flex items-center justify-center z-50 p-2 sm:p-4">
      <Confetti
        width={windowSize.width}
        height={windowSize.height}
        numberOfPieces={200}
        recycle={false}
        colors={['#ff6b35', '#f7931e', '#ffe135', '#7bc043', '#0392cf', '#ee4c7c']}
      />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 max-w-2xl w-full shadow-2xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto"
      >
        <motion.div variants={itemVariants} className="text-center mb-6">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Congratulations!
          </h1>
          <p className="text-lg text-gray-600">
            You've successfully guessed the freedom slogan!
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-gradient-to-r from-orange-100 to-green-100 rounded-xl p-6 mb-6">
          <div className="text-center mb-4">
            <div className="text-4xl mb-2">{getCategoryEmoji(freedomFighter.category)}</div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">
              {freedomFighter.displayName}
            </h2>
            <p className="text-lg text-gray-600 font-medium">
              {freedomFighter.achievement}
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="bg-white/50 rounded-lg p-4 border-l-4 border-red-400">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">💬</span>
                <span className="text-lg font-bold text-red-600">The Slogan</span>
              </div>
              <p className="text-gray-800 font-medium text-lg ml-11 italic">"{freedomFighter.slogan}"</p>
              <p className="text-gray-600 font-medium text-sm ml-11 mt-2">- {freedomFighter.originalSpeaker}</p>
            </div>
            
            <div className="bg-white/50 rounded-lg p-4 border-l-4 border-orange-400">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">📅</span>
                <span className="text-lg font-bold text-orange-600">Born</span>
              </div>
              <p className="text-gray-800 font-medium text-lg ml-11">{freedomFighter.birthYear}</p>
            </div>
            
            <div className="bg-white/50 rounded-lg p-4 border-l-4 border-blue-400">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">📖</span>
                <span className="text-lg font-bold text-blue-600">Biography</span>
              </div>
              <p className="text-gray-800 leading-relaxed ml-11">{freedomFighter.bio}</p>
            </div>
            
            <div className="bg-white/50 rounded-lg p-4 border-l-4 border-purple-400">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">🌟</span>
                <span className="text-lg font-bold text-purple-600">Significance</span>
              </div>
              <p className="text-gray-800 leading-relaxed ml-11">{freedomFighter.significance}</p>
            </div>
          </div>
        </motion.div>

        {/* Game Statistics */}
        <motion.div variants={itemVariants} className="relative mb-6">
          {/* Background with gradient and subtle pattern */}
          <div className="bg-gradient-to-br from-yellow-50 via-orange-50 to-amber-50 rounded-2xl p-8 shadow-lg border border-yellow-200/50 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-4 right-4 w-16 h-16 bg-yellow-200/20 rounded-full blur-xl"></div>
              <div className="absolute bottom-4 left-4 w-12 h-12 bg-orange-200/20 rounded-full blur-lg"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-r from-yellow-100/10 to-orange-100/10 rounded-full blur-2xl"></div>
            </div>
            
            <div className="relative z-10">
              <motion.h3 
                className="text-2xl font-bold text-center text-gray-800 mb-6 flex items-center justify-center gap-3"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              >
                <span className="text-3xl animate-bounce">📊</span>
                <span className="bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                  Game Statistics
                </span>
              </motion.h3>
              
              <div className="flex justify-center mb-6">
                <motion.div 
                  className="relative group"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  {/* Score Card */}
                  <div className="bg-gradient-to-br from-white via-yellow-50 to-orange-50 rounded-2xl p-8 text-center shadow-xl border border-yellow-300/30 backdrop-blur-sm relative overflow-hidden">
                    {/* Card shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-yellow-100/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    {/* Trophy with glow effect */}
                    <motion.div 
                      className="relative inline-block mb-4"
                      animate={{ 
                        rotateY: [0, 360],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        duration: 3,
                        repeat: Infinity,
                        repeatDelay: 2
                      }}
                    >
                      <div className="text-6xl drop-shadow-lg filter">
                        🏆
                      </div>
                      <div className="absolute inset-0 bg-yellow-400/20 rounded-full blur-xl animate-pulse"></div>
                    </motion.div>
                    
                    {/* Score number with enhanced styling */}
                    <motion.div 
                      className="text-6xl font-black bg-gradient-to-br from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent mb-3 leading-none"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ 
                        delay: 0.5,
                        type: "spring",
                        stiffness: 300,
                        damping: 15
                      }}
                    >
                      {stats.score}
                    </motion.div>
                    
                    {/* Score label */}
                    <div className="text-xl font-bold text-gray-700 tracking-wide uppercase relative">
                      <span className="relative z-10">Score</span>
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"></div>
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* Performance Message with enhanced styling */}
              <motion.div 
                className="text-center"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <div className="inline-block bg-white/60 backdrop-blur-sm rounded-full px-6 py-3 border border-yellow-200/50 shadow-lg">
                  <p className="text-xl font-bold bg-gradient-to-r from-gray-700 to-gray-800 bg-clip-text text-transparent flex items-center gap-2">
                    {stats.score === 6 && (
                      <>
                        <span className="animate-spin text-yellow-500">🌟</span>
                        Perfect Game!
                        <span className="animate-spin text-yellow-500">🌟</span>
                      </>
                    )}
                    {stats.score === 5 && (
                      <>
                        <span className="animate-bounce text-orange-500">👏</span>
                        Excellent Performance!
                        <span className="animate-bounce text-orange-500">👏</span>
                      </>
                    )}
                    {stats.score === 4 && (
                      <>
                        <span className="animate-pulse text-green-500">👍</span>
                        Great Job!
                        <span className="animate-pulse text-green-500">👍</span>
                      </>
                    )}
                    {stats.score === 3 && (
                      <>
                        <span className="text-blue-500">😊</span>
                        Good Effort!
                        <span className="text-blue-500">😊</span>
                      </>
                    )}
                    {stats.score <= 2 && (
                      <>
                        <span className="animate-pulse text-purple-500">💪</span>
                        Well done, better luck next round!
                        <span className="animate-pulse text-purple-500">💪</span>
                      </>
                    )}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>


        <motion.div variants={itemVariants} className="text-center">
          <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
            <IndianFlag width={20} height={13} className="shadow-sm rounded-sm" />
            Learn more about India&apos;s freedom fighters and their sacrifices for our independence!
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default VictoryScreen;
