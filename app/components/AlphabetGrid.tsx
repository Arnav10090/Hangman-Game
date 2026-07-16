'use client';

import { motion } from 'framer-motion';
import { ALPHABET, LetterStatus } from '../types/game';

interface AlphabetGridProps {
  selectedLetters: string[];
  correctLetters: string[];
  incorrectLetters: string[];
  onLetterClick: (letter: string) => void;
  disabled: boolean;
}

const AlphabetGrid: React.FC<AlphabetGridProps> = ({
  selectedLetters,
  correctLetters,
  incorrectLetters,
  onLetterClick,
  disabled
}) => {
  const getLetterStatus = (letter: string): LetterStatus => {
    if (correctLetters.includes(letter)) return 'correct';
    if (incorrectLetters.includes(letter)) return 'incorrect';
    if (selectedLetters.includes(letter)) return 'disabled';
    return 'available';
  };

  const getLetterStyles = (status: LetterStatus) => {
    const baseStyles = 'w-7 h-7 xs:w-8 xs:h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-md font-bold text-xs xs:text-sm sm:text-base md:text-lg transition-all duration-200 border-2 cursor-pointer';
    
    switch (status) {
      case 'correct':
        return `${baseStyles} bg-green-500 text-white border-green-600 shadow-lg shadow-green-200 cursor-not-allowed`;
      case 'incorrect':
        return `${baseStyles} bg-red-500 text-white border-red-600 shadow-lg shadow-red-200 cursor-not-allowed`;
      case 'disabled':
        return `${baseStyles} bg-gray-300 text-gray-500 border-gray-400 cursor-not-allowed`;
      default:
        return `${baseStyles} bg-blue-500 text-white border-blue-600 shadow-lg shadow-blue-200 hover:bg-blue-600 hover:scale-105 active:scale-95`;
    }
  };

  const buttonVariants = {
    tap: { scale: 0.9 },
    hover: { scale: 1.05 },
    disabled: { scale: 1 }
  };

  const rippleVariants = {
    initial: { scale: 0, opacity: 0.8 },
    animate: { scale: 2, opacity: 0 },
  };

  // QWERTY layout for better UX
  const qwertyRows = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
  ];

  return (
    <div className="flex flex-col items-center space-y-1 sm:space-y-2 p-2 sm:p-3 w-full">
      <h3 className="text-sm md:text-base font-semibold text-gray-700 mb-1 sm:mb-2">Select a Letter</h3>
      
      {qwertyRows.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-1 sm:gap-1.5 md:gap-2">
          {row.map((letter) => {
            const status = getLetterStatus(letter);
            const isDisabled = disabled || status !== 'available';
            
            return (
              <motion.button
                key={letter}
                className={`${getLetterStyles(status)} relative overflow-hidden`}
                variants={buttonVariants}
                whileTap={!isDisabled ? 'tap' : 'disabled'}
                whileHover={!isDisabled ? 'hover' : 'disabled'}
                onClick={() => !isDisabled && onLetterClick(letter)}
                disabled={isDisabled}
                aria-label={`Letter ${letter}`}
                aria-pressed={selectedLetters.includes(letter)}
              >
                {letter}
                
                {/* Ripple effect for correct letters */}
                {status === 'correct' && (
                  <motion.div
                    className="absolute inset-0 bg-green-300 rounded-lg"
                    variants={rippleVariants}
                    initial="initial"
                    animate="animate"
                    transition={{ duration: 0.6 }}
                  />
                )}
                
                {/* Shake effect for incorrect letters */}
                {status === 'incorrect' && (
                  <motion.div
                    className="absolute inset-0"
                    animate={{ x: [-2, 2, -2, 2, 0] }}
                    transition={{ duration: 0.5 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      ))}
      
      <div className="text-xs sm:text-sm text-gray-500 mt-2 sm:mt-3 text-center">
        <p>💡 Tip: Use your keyboard to type letters!</p>
      </div>
    </div>
  );
};

export default AlphabetGrid;
