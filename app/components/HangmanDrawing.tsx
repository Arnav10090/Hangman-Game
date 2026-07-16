'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface HangmanDrawingProps {
  wrongGuesses: number;
  maxWrongGuesses: number;
}

const HangmanDrawing: React.FC<HangmanDrawingProps> = ({ wrongGuesses, maxWrongGuesses }) => {
  const [animationStage, setAnimationStage] = useState(0);

  useEffect(() => {
    setAnimationStage(wrongGuesses);
  }, [wrongGuesses]);

  // Animation variants for each body part
  const pathVariants = {
    hidden: { 
      pathLength: 0, 
      opacity: 0,
      stroke: '#ef4444'
    },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      stroke: '#dc2626',
      transition: { 
        duration: 0.8, 
        ease: 'easeInOut' as const,
        bounce: 0.2
      }
    }
  };

  const circleVariants = {
    hidden: { 
      scale: 0, 
      opacity: 0,
      fill: '#ef4444'
    },
    visible: { 
      scale: 1, 
      opacity: 1,
      fill: '#dc2626',
      transition: { 
        duration: 0.5, 
        ease: 'easeOut' as const,
        bounce: 0.4
      }
    }
  };

  return (
    <div className="flex justify-center items-center w-full h-64 sm:h-80 md:h-96 bg-gradient-to-br from-orange-50 to-green-50 rounded-xl p-2 sm:p-4">
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 300 350" 
        className="drop-shadow-lg max-w-xs sm:max-w-sm md:max-w-md"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Static gallows structure - always visible */}
        <g stroke="#8b5a2b" strokeWidth="6" fill="none">
          {/* Base */}
          <line x1="20" y1="320" x2="180" y2="320" className="drop-shadow-md" />
          {/* Vertical post */}
          <line x1="50" y1="320" x2="50" y2="30" className="drop-shadow-md" />
          {/* Top beam */}
          <line x1="50" y1="30" x2="180" y2="30" className="drop-shadow-md" />
          {/* Noose rope */}
          <line x1="180" y1="30" x2="180" y2="70" className="drop-shadow-md" />
        </g>

        {/* Progressive body parts with animations */}
        {/* Stage 1: Head */}
        {animationStage >= 1 && (
          <motion.circle
            cx="180"
            cy="85"
            r="15"
            stroke="#dc2626"
            strokeWidth="4"
            fill="none"
            variants={circleVariants}
            initial="hidden"
            animate="visible"
            className="drop-shadow-md"
          />
        )}

        {/* Stage 2: Body */}
        {animationStage >= 2 && (
          <motion.line
            x1="180"
            y1="100"
            x2="180"
            y2="200"
            stroke="#dc2626"
            strokeWidth="4"
            variants={pathVariants}
            initial="hidden"
            animate="visible"
            className="drop-shadow-md"
          />
        )}

        {/* Stage 3: Left arm */}
        {animationStage >= 3 && (
          <motion.line
            x1="180"
            y1="130"
            x2="140"
            y2="160"
            stroke="#dc2626"
            strokeWidth="4"
            variants={pathVariants}
            initial="hidden"
            animate="visible"
            className="drop-shadow-md"
          />
        )}

        {/* Stage 4: Right arm */}
        {animationStage >= 4 && (
          <motion.line
            x1="180"
            y1="130"
            x2="220"
            y2="160"
            stroke="#dc2626"
            strokeWidth="4"
            variants={pathVariants}
            initial="hidden"
            animate="visible"
            className="drop-shadow-md"
          />
        )}

        {/* Stage 5: Left leg */}
        {animationStage >= 5 && (
          <motion.line
            x1="180"
            y1="200"
            x2="150"
            y2="250"
            stroke="#dc2626"
            strokeWidth="4"
            variants={pathVariants}
            initial="hidden"
            animate="visible"
            className="drop-shadow-md"
          />
        )}

        {/* Stage 6: Right leg */}
        {animationStage >= 6 && (
          <motion.line
            x1="180"
            y1="200"
            x2="210"
            y2="250"
            stroke="#dc2626"
            strokeWidth="4"
            variants={pathVariants}
            initial="hidden"
            animate="visible"
            className="drop-shadow-md"
          />
        )}

        {/* Additional stages for easy mode */}
        {maxWrongGuesses > 6 && animationStage >= 7 && (
          <motion.circle
            cx="175"
            cy="82"
            r="2"
            fill="#dc2626"
            variants={circleVariants}
            initial="hidden"
            animate="visible"
          />
        )}

        {maxWrongGuesses > 7 && animationStage >= 8 && (
          <motion.circle
            cx="185"
            cy="82"
            r="2"
            fill="#dc2626"
            variants={circleVariants}
            initial="hidden"
            animate="visible"
          />
        )}
      </svg>
    </div>
  );
};

export default HangmanDrawing;
