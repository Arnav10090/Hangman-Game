'use client';

import { useState, useEffect } from 'react';
import GameHeader from './components/GameHeader';
import HangmanDrawing from './components/HangmanDrawing';
import WordDisplay from './components/WordDisplay';
import AlphabetGrid from './components/AlphabetGrid';
import FeedbackModal from './components/FeedbackModal';
import VictoryScreen from './components/VictoryScreen';
import DefeatScreen from './components/DefeatScreen';
import HintButton from './components/HintButton';
import HowToPlay from './components/HowToPlay';
import useHangmanGame from './hooks/useHangmanGame';
import { MAX_WRONG_GUESSES } from './types/game';

export default function Home() {
  const {
    gameState,
    currentFreedomFighter,
    makeGuess,
    initializeGame,
    getGameStats,
    selectRound,
    currentRound,
    revealName,
  } = useHangmanGame();

  const [feedbackModal, setFeedbackModal] = useState<{
    isVisible: boolean;
    type: 'correct' | 'incorrect';
    letter: string;
  }>({ isVisible: false, type: 'correct', letter: '' });
  
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  const handleLetterClick = (letter: string) => {
    const result = makeGuess(letter);
    
    if (!result.alreadyGuessed) {
      setFeedbackModal({
        isVisible: true,
        type: result.isCorrect ? 'correct' : 'incorrect',
        letter
      });
    }
  };

  const handleNewGame = () => {
    setFeedbackModal({ isVisible: false, type: 'correct', letter: '' });
    initializeGame('medium', false);
  };

  const handleTryAgain = () => {
    setFeedbackModal({ isVisible: false, type: 'correct', letter: '' });
    initializeGame('medium', true);
  };

  const closeFeedbackModal = () => {
    setFeedbackModal({ ...feedbackModal, isVisible: false });
  };

  // Close feedback modal when game status changes (win/lose)
  useEffect(() => {
    if (gameState.gameStatus !== 'playing') {
      setFeedbackModal({ isVisible: false, type: 'correct', letter: '' });
    }
  }, [gameState.gameStatus]);

  // Show victory screen
  if (gameState.gameStatus === 'won' && currentFreedomFighter) {
    return (
      <VictoryScreen
        freedomFighter={currentFreedomFighter}
        stats={getGameStats()}
        onPlayAgain={handleNewGame}
        onNewGame={handleNewGame}
      />
    );
  }

  // Show defeat screen
  if (gameState.gameStatus === 'lost' && currentFreedomFighter) {
    return (
      <DefeatScreen
        freedomFighter={currentFreedomFighter}
        stats={getGameStats()}
        onTryAgain={handleTryAgain}
        onNewGame={handleNewGame}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex flex-col">
      <GameHeader
        score={gameState.score}
        livesRemaining={gameState.livesRemaining}
        onRoundSelect={selectRound}
        currentRound={currentRound}
        onHowToPlay={() => setShowHowToPlay(true)}
      />

      <div className="flex-1 mx-auto px-1 sm:px-2 py-1 sm:py-2 flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-3 md:gap-4 max-w-full mx-auto w-full h-full px-2 sm:px-3">
          {/* First Column - Hangman Drawing */}
          <div className="flex flex-col items-center justify-center bg-white rounded-xl shadow-lg p-5 sm:p-6">
            <div className="w-full max-w-md">
              <HangmanDrawing
                wrongGuesses={gameState.hangmanStage}
                maxWrongGuesses={MAX_WRONG_GUESSES[gameState.difficulty]}
              />
            </div>
            
            {/* Progress indicator */}
            <div className="mt-3 bg-gray-50 rounded-lg p-2 sm:p-3 w-full">
              <div className="text-center text-gray-600 font-medium mb-2 text-xs sm:text-sm">
                Lives: {gameState.livesRemaining} / {MAX_WRONG_GUESSES[gameState.difficulty]}
              </div>
              <div className="bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${(gameState.livesRemaining / MAX_WRONG_GUESSES[gameState.difficulty]) * 100}%`
                  }}
                />
              </div>
            </div>
          </div>

          {/* Second Column - Word Display */}
          <div className="bg-white rounded-xl p-3 sm:p-4 shadow-lg flex flex-col justify-center">
            <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between mb-3 gap-2">
              <h2 className="text-sm sm:text-base md:text-lg font-bold text-gray-800 text-center xs:text-left leading-tight">
                Guess the Freedom Slogan
              </h2>
              {/* Action Buttons */}
              {gameState.gameStatus === 'playing' && (
                <div className="flex gap-1 sm:gap-2 flex-wrap justify-center xs:justify-end">
                  <HintButton
                    freedomFighter={currentFreedomFighter}
                    onHintUsed={() => {}} // Empty function for now, can add score penalty later if needed
                    disabled={false}
                  />
                  <button
                    onClick={revealName}
                    className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold py-1.5 sm:py-2 px-2 sm:px-3 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-1 sm:gap-2 text-xs whitespace-nowrap"
                  >
                    <span className="text-xs">🔍</span>
                    <span className="hidden sm:inline">Reveal Slogan</span>
                    <span className="sm:hidden">Reveal</span>
                  </button>
                </div>
              )}
            </div>
            <WordDisplay
              word={gameState.currentWord}
              guessedLetters={gameState.correctLetters}
              className="mb-3"
            />
            {currentFreedomFighter && (
              <div className="text-center">
                <p className="text-gray-600 text-xs">
                  💡 Born in: {currentFreedomFighter.birthYear < 1800 ? 'Ancient times' : currentFreedomFighter.birthYear < 1850 ? 'Early 19th century' : currentFreedomFighter.birthYear < 1900 ? 'Late 19th century' : 'Early 20th century'}
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  Category: {currentFreedomFighter.category.charAt(0).toUpperCase() + currentFreedomFighter.category.slice(1)}
                </p>
              </div>
            )}
          </div>

          {/* Third Column - Alphabet Grid */}
          <div className="bg-white rounded-xl shadow-lg flex flex-col justify-center p-2 sm:p-3">
            <AlphabetGrid
              selectedLetters={gameState.selectedLetters}
              correctLetters={gameState.correctLetters}
              incorrectLetters={gameState.incorrectLetters}
              onLetterClick={handleLetterClick}
              disabled={gameState.gameStatus !== 'playing'}
            />
          </div>
        </div>
      </div>

      {/* Feedback Modal */}
      <FeedbackModal
        isVisible={feedbackModal.isVisible}
        type={feedbackModal.type}
        letter={feedbackModal.letter}
        onClose={closeFeedbackModal}
      />
      
      {/* How to Play Modal */}
      {showHowToPlay && (
        <HowToPlay onClose={() => setShowHowToPlay(false)} />
      )}
    </div>
  );
}
