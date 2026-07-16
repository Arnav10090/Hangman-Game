'use client';

import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';
import { FreedomFighter } from '../data/freedomFighters';

interface HintButtonProps {
  freedomFighter: FreedomFighter | null;
  onHintUsed: () => void;
  disabled: boolean;
}

const HintButton: React.FC<HintButtonProps> = ({ freedomFighter, onHintUsed, disabled }) => {
  const [showHint, setShowHint] = useState(false);
  const [currentHintIndex, setCurrentHintIndex] = useState(0);

  // Get hint from the freedom fighter's data
  const getHint = (fighter: FreedomFighter): string => {
    // Use the custom hint if available, otherwise provide a generic one
    if (fighter.hint) {
      return `💡 ${fighter.hint}`;
    }
    
    // Fallback generic hint if no custom hint is provided
    return `🎯 This is a famous slogan by ${fighter.originalSpeaker} - look for key words that define the message!`;
  };

  // Use useMemo to get a consistent hint for this freedom fighter
  // This must be called before any conditional returns to maintain hooks order
  const selectedHint = useMemo(() => {
    if (!freedomFighter) {
      return '';
    }
    return getHint(freedomFighter);
  }, [freedomFighter?.name]);

  // Handle null case - moved after all hooks
  if (!freedomFighter) {
    return null;
  }

  const handleHintClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      console.log('Hint clicked! Fighter:', freedomFighter?.name);
      console.log('Selected hint:', selectedHint);
      console.log('Setting showHint to true');
      setShowHint(true);
      onHintUsed();
      
      // Auto-hide hint after 8 seconds (longer to read)
      setTimeout(() => {
        console.log('Auto-hiding hint after 8 seconds');
        setShowHint(false);
      }, 8000);
    }
  };

  return (
    <div className="relative">
      {/* Hint Button */}
      <motion.button
        onClick={handleHintClick}
        disabled={disabled}
        className={`px-4 py-2 rounded-lg font-semibold shadow-md transition-all duration-200 ${
          disabled 
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-yellow-500 hover:bg-yellow-600 text-white shadow-lg hover:shadow-xl'
        }`}
        whileHover={!disabled ? { scale: 1.05 } : {}}
        whileTap={!disabled ? { scale: 0.95 } : {}}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        💡 Get Hint
      </motion.button>

      {/* Hint Display */}
      {showHint && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center">
          {/* Background overlay */}
          <div 
            className="absolute inset-0 bg-black bg-opacity-50" 
            onClick={() => setShowHint(false)}
          ></div>
          
          {/* Hint modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative bg-yellow-50 border-4 border-yellow-400 rounded-xl p-8 shadow-2xl max-w-md mx-4"
          >
            <div className="text-xl font-bold text-yellow-800 mb-4 flex items-center gap-2">
              <span className="text-3xl">💡</span>
              Hint for Slogan
            </div>
            <p className="text-lg text-yellow-700 whitespace-normal leading-relaxed mb-4">
              {selectedHint}
            </p>
            <div className="text-sm text-yellow-600 text-center">
              This hint will disappear in 8 seconds...
            </div>
            
            {/* Close button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowHint(false);
              }}
              className="absolute top-4 right-4 text-yellow-600 hover:text-yellow-800 text-2xl font-bold w-8 h-8 flex items-center justify-center bg-yellow-100 rounded-full"
            >
              ×
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default HintButton;
