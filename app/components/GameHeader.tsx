'use client';

import { motion } from 'framer-motion';
import IndianFlag from './IndianFlag';

interface GameHeaderProps {
  score: number;
  livesRemaining: number;
  onRoundSelect: (roundKey: string) => void;
  currentRound: string;
  onHowToPlay?: () => void;
}

const GameHeader: React.FC<GameHeaderProps> = ({
  score,
  livesRemaining,
  onRoundSelect,
  currentRound,
  onHowToPlay
}) => {
  const rounds = [
    { key: 'team1_round1', label: 'Team 1 Round 1' },
    { key: 'team2_round1', label: 'Team 2 Round 1' },
    { key: 'team3_round1', label: 'Team 3 Round 1' },
    { key: 'team4_round1', label: 'Team 4 Round 1' },
    { key: 'team1_round2', label: 'Team 1 Round 2' },
    { key: 'team2_round2', label: 'Team 2 Round 2' },
    { key: 'team3_round2', label: 'Team 3 Round 2' },
    { key: 'team4_round2', label: 'Team 4 Round 2' },
  ];


  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 text-white p-2 sm:p-2.5 md:p-3 rounded-b-xl shadow-lg flex-shrink-0"
    >
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-2 sm:gap-3">
        {/* Title */}
        <div className="text-center lg:text-left">
          <div className="flex flex-col xs:flex-row items-center gap-2 sm:gap-3">
            <IndianFlag width={25} height={17} className="shadow-lg rounded-sm sm:w-8 sm:h-6" />
            <div className="flex flex-col">
              <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold leading-tight">
                Freedom Slogans Hangman
              </h1>
              <p className="text-xs sm:text-sm opacity-90 hidden sm:block">
                Guess the historic freedom slogans!
              </p>
            </div>
          </div>
        </div>

        {/* Stats and Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 md:gap-6 w-full sm:w-auto">
          {/* Score */}
          <div className="text-center flex-shrink-0">
            <div className="text-sm sm:text-base md:text-lg font-semibold">Score</div>
            <div className="text-lg sm:text-xl md:text-2xl font-bold">{score} points</div>
          </div>

          {/* Lives */}
          <div className="text-center flex-shrink-0">
            <div className="text-sm sm:text-base md:text-lg font-semibold">Lives</div>
            <div className="flex justify-center gap-1">
              {[...Array(score)].map((_, index) => (
                <motion.span
                  key={index}
                  className="text-base sm:text-lg md:text-xl text-red-500"
                  animate={{ scale: 1.2 }}
                  transition={{ duration: 0.2 }}
                >
                  ❤️
                </motion.span>
              ))}
            </div>
          </div>

          {/* How to Play Button */}
          {onHowToPlay && (
            <button
              onClick={onHowToPlay}
              className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-4 py-2 sm:py-3 rounded-xl text-sm sm:text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2 whitespace-nowrap"
            >
              <span className="text-base">❓</span>
              <span className="hidden sm:inline">How to Play</span>
              <span className="sm:hidden">Help</span>
            </button>
          )}

          {/* Round Selector */}
          <div className="relative">
            <select
              value={currentRound}
              onChange={(e) => onRoundSelect(e.target.value)}
              className="bg-gradient-to-r from-white to-gray-50 text-gray-800 px-4 sm:px-5 py-2 sm:py-3 rounded-xl text-sm sm:text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-white/30 cursor-pointer min-w-0 flex-shrink-0 appearance-none pr-10 sm:pr-12 hover:from-gray-50 hover:to-gray-100 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white backdrop-blur-sm"
            >
              {rounds.map((round) => (
                <option key={round.key} value={round.key} className="bg-white text-gray-800 py-2">
                  {round.label}
                </option>
              ))}
            </select>
            {/* Custom dropdown arrow */}
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 sm:pr-4 pointer-events-none">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
};

export default GameHeader;
