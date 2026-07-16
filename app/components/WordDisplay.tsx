'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface WordDisplayProps {
  word: string;
  guessedLetters: string[];
  className?: string;
}

const WordDisplay: React.FC<WordDisplayProps> = ({ word, guessedLetters, className = '' }) => {
  const [revealedLetters, setRevealedLetters] = useState<Set<string>>(new Set());
  
  useEffect(() => {
    setRevealedLetters(new Set(guessedLetters));
  }, [guessedLetters]);

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.8
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.4, 
        ease: 'easeOut' as const
      }
    }
  };

  const underlineVariants = {
    empty: {
      scaleX: 1,
      backgroundColor: '#d1d5db'
    },
    filled: {
      scaleX: 1.1,
      backgroundColor: '#10b981',
      transition: {
        duration: 0.3,
        ease: 'easeOut' as const
      }
    }
  };

  return (
    <div className={`flex justify-center items-center ${className}`}>
      <div className="flex flex-wrap justify-center gap-1 xs:gap-2 sm:gap-2 md:gap-3 max-w-4xl">
        {word.split('').map((letter, index) => {
          const isRevealed = revealedLetters.has(letter);
          const isSpace = letter === ' ';
          
          if (isSpace) {
            return (
              <div key={index} className="w-2 xs:w-3 sm:w-4 md:w-6" aria-hidden="true" />
            );
          }
          
          return (
            <div key={index} className="relative">
              <div className="w-7 h-9 xs:w-8 xs:h-10 sm:w-10 sm:h-12 md:w-14 md:h-16 flex items-center justify-center">
                {isRevealed ? (
                  <motion.span
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 font-mono"
                  >
                    {letter}
                  </motion.span>
                ) : (
                  <span className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-transparent font-mono">
                    {letter}
                  </span>
                )}
              </div>
              
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-0.5 sm:h-1 rounded-full"
                variants={underlineVariants}
                animate={isRevealed ? 'filled' : 'empty'}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WordDisplay;
