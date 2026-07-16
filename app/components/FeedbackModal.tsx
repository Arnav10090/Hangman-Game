'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

interface FeedbackModalProps {
  isVisible: boolean;
  type: 'correct' | 'incorrect';
  letter: string;
  onClose: () => void;
  autoClose?: boolean;
  duration?: number;
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({
  isVisible,
  type,
  letter,
  onClose,
  autoClose = true,
  duration = 1500
}) => {
  useEffect(() => {
    if (isVisible && autoClose) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, autoClose, duration, onClose]);

  const modalVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: -50
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        damping: 20,
        stiffness: 300
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8,
      y: 50,
      transition: {
        duration: 0.2
      }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const getModalStyles = () => {
    if (type === 'correct') {
      return {
        bg: 'bg-gradient-to-r from-green-400 to-green-600',
        icon: '🎉',
        title: 'Great Choice!',
        message: `"${letter}" is in the name!`
      };
    } else {
      return {
        bg: 'bg-gradient-to-r from-red-400 to-red-600',
        icon: '😔',
        title: 'Oops!',
        message: `"${letter}" is not in the name.`
      };
    }
  };

  const styles = getModalStyles();

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Overlay */}
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={onClose}
          />
          
          {/* Modal */}
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none`}
          >
            <div className={`${styles.bg} text-white p-8 rounded-xl shadow-2xl max-w-md w-full text-center pointer-events-auto`}>
              <motion.div
                animate={{ rotate: [0, 10, -10, 10, 0] }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-5xl mb-4"
              >
                {styles.icon}
              </motion.div>
              
              <h3 className="text-2xl font-bold mb-3">{styles.title}</h3>
              
              <p className="text-xl opacity-90 mb-4">{styles.message}</p>
              
              {type === 'incorrect' && (
                <div className="text-lg opacity-75">
                  Keep trying! 💪
                </div>
              )}
              
              {!autoClose && (
                <button
                  onClick={onClose}
                  className="mt-4 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg font-semibold transition-all duration-200"
                >
                  Continue
                </button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default FeedbackModal;
