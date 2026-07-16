'use client';

import { useState, useCallback, useEffect } from 'react';
import { GameState, Difficulty, GameStats, MAX_WRONG_GUESSES } from '../types/game';
import { getRandomFreedomFighter, getFreedomFighterByName, FreedomFighter } from '../data/freedomFighters';

const useHangmanGame = () => {
  const [currentFreedomFighter, setCurrentFreedomFighter] = useState<FreedomFighter | null>(null);
  const [currentRound, setCurrentRound] = useState<string>('team1_round1');
  
  // Define slogans for each round (8 rounds total)
  const roundFighters: Record<string, string> = {
    'team1_round1': 'TUMMUJHEKHUNDOAZAADIDOONGA',
    'team2_round1': 'SARFAROSHIKITAMANNAABDILMEINHAI',
    'team3_round1': 'HUMMARNGEEPARKABHIGHULAMINAMANENGE',
    'team4_round1': 'SAREJAHANSACHEHINDUSTANHAMARA',
    'team1_round2': 'VIDESHIVASTRONKATYAGKARO',
    'team2_round2': 'SWARAJMERJANAMSIDHAADHIKARHAIAURAMAISELAKARRAHUNGA',
    'team3_round2': 'JABTAKKHOONKIEKBOONDBAAKIHAI',
    'team4_round2': 'HARAANSODESHKOSAMARAPITHAI',
  };
  const [gameState, setGameState] = useState<GameState>({
    currentWord: '',
    displayWord: [],
    selectedLetters: [],
    correctLetters: [],
    incorrectLetters: [],
    hangmanStage: 0,
    gameStatus: 'playing',
    score: 6, // Start with maximum score to prevent initial drop
    livesRemaining: 6,
    startTime: Date.now(),
    difficulty: 'medium',
  });

  // Initialize new game
  const initializeGame = useCallback((difficulty: Difficulty = 'medium', sameFighter = false) => {
    let fighter: FreedomFighter;
    
    if (sameFighter && currentFreedomFighter) {
      fighter = currentFreedomFighter;
    } else {
      // Get fighter for current round
      const fighterName = roundFighters[currentRound];
      fighter = getFreedomFighterByName(fighterName) || getRandomFreedomFighter();
    }
    
    const word = fighter.name;
    const maxWrong = MAX_WRONG_GUESSES[difficulty];
    
    setCurrentFreedomFighter(fighter);
    setGameState({
      currentWord: word,
      displayWord: word.split('').map(() => '_'),
      selectedLetters: [],
      correctLetters: [],
      incorrectLetters: [],
      hangmanStage: 0,
      gameStatus: 'playing',
      score: 6, // Start with maximum score (all 6 body parts intact)
      livesRemaining: maxWrong,
      startTime: Date.now(),
      difficulty,
    });
  }, [currentFreedomFighter, currentRound]);

  // Make a guess
  const makeGuess = useCallback((letter: string) => {
    if (gameState.gameStatus !== 'playing' || gameState.selectedLetters.includes(letter)) {
      return { isCorrect: false, alreadyGuessed: true };
    }

    const word = gameState.currentWord;
    const isCorrect = word.includes(letter);
    
    setGameState(prevState => {
      const newSelectedLetters = [...prevState.selectedLetters, letter];
      const newCorrectLetters = isCorrect ? [...prevState.correctLetters, letter] : prevState.correctLetters;
      const newIncorrectLetters = !isCorrect ? [...prevState.incorrectLetters, letter] : prevState.incorrectLetters;
      
      // Update display word
      const newDisplayWord = word.split('').map((char, index) => 
        newCorrectLetters.includes(char) ? char : prevState.displayWord[index]
      );
      
      // Calculate new hangman stage and lives
      const newHangmanStage = newIncorrectLetters.length;
      const maxWrong = MAX_WRONG_GUESSES[prevState.difficulty];
      const newLivesRemaining = maxWrong - newHangmanStage;
      
      // Calculate score based on hangman body parts (6 parts total)
      // Score = 6 - number of wrong guesses (body parts drawn)
      // Only recalculate if we actually have wrong guesses, otherwise keep current score
      let newScore = prevState.score;
      if (newIncorrectLetters.length > 0) {
        const bodyPartsDrawn = Math.min(newHangmanStage, 6); // Cap at 6 body parts
        newScore = Math.max(0, 6 - bodyPartsDrawn); // Score = remaining body parts
      } else {
        newScore = 6; // Ensure score stays at 6 if no wrong guesses
      }
      
      // Check win/lose conditions
      let newGameStatus = prevState.gameStatus;
      let endTime = prevState.endTime;
      
      if (newDisplayWord.join('') === word) {
        newGameStatus = 'won';
        endTime = Date.now();
      } else if (newHangmanStage >= maxWrong) {
        newGameStatus = 'lost';
        endTime = Date.now();
      }
      
      
      return {
        ...prevState,
        selectedLetters: newSelectedLetters,
        correctLetters: newCorrectLetters,
        incorrectLetters: newIncorrectLetters,
        displayWord: newDisplayWord,
        hangmanStage: newHangmanStage,
        livesRemaining: newLivesRemaining,
        gameStatus: newGameStatus,
        score: newScore,
        endTime,
      };
    });
    
    return { isCorrect, alreadyGuessed: false };
  }, [gameState.gameStatus, gameState.selectedLetters, gameState.currentWord]);

  // Reveal the complete name
  const revealName = useCallback(() => {
    if (gameState.gameStatus !== 'playing') {
      return;
    }

    const word = gameState.currentWord;
    const allLetters = [...new Set(word.split(''))]; // Get unique letters in the word
    
    setGameState(prevState => {
      // Add all word letters to correct letters
      const newCorrectLetters = [...new Set([...prevState.correctLetters, ...allLetters])];
      
      // Add missing letters to selected letters
      const missingLetters = allLetters.filter(letter => !prevState.selectedLetters.includes(letter));
      const newSelectedLetters = [...prevState.selectedLetters, ...missingLetters];
      
      // Display word should show complete word
      const newDisplayWord = word.split('');
      
      return {
        ...prevState,
        selectedLetters: newSelectedLetters,
        correctLetters: newCorrectLetters,
        displayWord: newDisplayWord,
        gameStatus: 'won',
        endTime: Date.now(),
      };
    });
  }, [gameState.gameStatus, gameState.currentWord]);

  // Get game statistics
  const getGameStats = useCallback((): GameStats => {
    const timeTaken = Math.floor((Date.now() - gameState.startTime) / 1000);
    return {
      timeTaken,
      attempts: gameState.selectedLetters.length,
      difficulty: gameState.difficulty,
      word: gameState.currentWord,
      success: gameState.gameStatus === 'won',
      score: gameState.score
    };
  }, [gameState]);


  // Keyboard input handling
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Only handle keyboard input if game is playing and the event target is not a button or interactive element
      if (gameState.gameStatus !== 'playing') return;
      
      const target = event.target as HTMLElement;
      if (target && (target.tagName === 'BUTTON' || target.tagName === 'SELECT' || target.closest('button') || target.closest('select'))) {
        return; // Don't handle keyboard events from buttons or selects
      }
      
      const letter = event.key.toUpperCase();
      if (letter >= 'A' && letter <= 'Z') {
        event.preventDefault();
        makeGuess(letter);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameState.gameStatus, makeGuess]);

  // Initialize game on first load only if no current word exists
  useEffect(() => {
    if (!gameState.currentWord) {
      // Get fighter for initial round
      const fighterName = roundFighters['team1_round1'];
      const fighter = getFreedomFighterByName(fighterName) || getRandomFreedomFighter();
      const word = fighter.name;
      const maxWrong = MAX_WRONG_GUESSES['medium'];
      
      setCurrentFreedomFighter(fighter);
      setGameState(prevState => ({
        ...prevState,
        currentWord: word,
        displayWord: word.split('').map(() => '_'),
        selectedLetters: [],
        correctLetters: [],
        incorrectLetters: [],
        hangmanStage: 0,
        gameStatus: 'playing',
        score: 6, // Start with maximum score (all 6 body parts intact)
        livesRemaining: maxWrong,
        startTime: Date.now(),
        difficulty: 'medium',
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle round selection
  const selectRound = useCallback((roundKey: string) => {
    setCurrentRound(roundKey);
    // Auto-start new game with the selected round's fighter
    const fighterName = roundFighters[roundKey];
    const fighter = getFreedomFighterByName(fighterName) || getRandomFreedomFighter();
    const word = fighter.name;
    const maxWrong = MAX_WRONG_GUESSES['medium'];
    
    setCurrentFreedomFighter(fighter);
    setGameState({
      currentWord: word,
      displayWord: word.split('').map(() => '_'),
      selectedLetters: [],
      correctLetters: [],
      incorrectLetters: [],
      hangmanStage: 0,
      gameStatus: 'playing',
      score: 6, // Start with maximum score (all 6 body parts intact)
      livesRemaining: maxWrong,
      startTime: Date.now(),
      difficulty: 'medium',
    });
  }, []);

  return {
    gameState,
    currentFreedomFighter,
    makeGuess,
    initializeGame,
    getGameStats,
    selectRound,
    currentRound,
    revealName,
  };
};

export default useHangmanGame;
