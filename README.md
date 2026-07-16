# 🇮🇳 Indian Freedom Fighters Hangman Game

An interactive and educational hangman game celebrating the heroes of India's independence movement. Learn about legendary freedom fighters while enjoying a classic word-guessing game with modern animations and responsive design.

## 🌟 Features

### 🎮 Game Mechanics
- **20+ Freedom Fighters**: Comprehensive database including Mahatma Gandhi, Subhash Chandra Bose, Bhagat Singh, Rani Lakshmi Bai, and many more
- **Three Difficulty Levels**: Easy (8 lives), Medium (6 lives), Hard (4 lives)
- **Smart Scoring System**: Points for correct guesses, bonus for lives remaining
- **Keyboard Support**: Type letters directly or use the interactive alphabet grid
- **Progress Tracking**: Visual progress indicators and statistics

### 🎨 User Experience
- **Beautiful Animations**: Framer Motion-powered smooth transitions
- **Responsive Design**: Perfect on mobile, tablet, and desktop
- **Interactive Hangman Drawing**: Progressive SVG animations for each wrong guess
- **Celebration Effects**: Confetti animation on victory
- **Educational Popups**: Learn about each freedom fighter after completing the game

### 📚 Educational Content
- **Detailed Biographies**: Birth year, achievements, and historical significance
- **Categorized Heroes**: Revolutionaries, politicians, activists, and warriors
- **Historical Context**: Learn about India's independence movement
- **Hints System**: Birth year and category hints to help learning

### 🛠 Technical Features
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for responsive styling
- **Framer Motion** for smooth animations
- **React Confetti** for victory celebrations
- **Accessibility Compliant** with WCAG 2.1 AA standards
- **SEO Optimized** with proper meta tags

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation
1. Clone the repository:
```bash
git clone <repository-url>
cd indian-freedom-fighters-hangman
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 How to Play

1. **Start the Game**: A random freedom fighter's name is selected
2. **Choose Difficulty**: Select Easy, Medium, or Hard mode
3. **Guess Letters**: Click alphabet buttons or type on your keyboard
4. **Use Hints**: Birth year and category are provided as hints
5. **Win or Learn**: Complete the word to win, or learn about the fighter if you lose
6. **Continue Playing**: Try another freedom fighter or adjust difficulty

### Game Rules
- **Correct Guess**: Letter appears in the word, you earn 10 points
- **Wrong Guess**: Hangman drawing progresses, you lose a life
- **Victory**: Complete the word before running out of lives
- **Defeat**: Learn about the freedom fighter and try again

## 🏗 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   └── page.tsx           # Main game page
├── src/
│   ├── components/        # React components
│   │   ├── AlphabetGrid.tsx
│   │   ├── DefeatScreen.tsx
│   │   ├── FeedbackModal.tsx
│   │   ├── GameHeader.tsx
│   │   ├── HangmanDrawing.tsx
│   │   ├── VictoryScreen.tsx
│   │   └── WordDisplay.tsx
│   ├── data/
│   │   └── freedomFighters.ts  # Freedom fighters database
│   ├── hooks/
│   │   └── useHangmanGame.ts   # Game logic hook
│   └── types/
│       └── game.ts            # TypeScript interfaces
└── public/               # Static assets
```

## 🎨 Component Architecture

### Core Components
- **GameHeader**: Score, lives, difficulty controls, and new game button
- **HangmanDrawing**: Animated SVG hangman with progressive drawing
- **WordDisplay**: Letter blanks with reveal animations
- **AlphabetGrid**: Interactive keyboard with QWERTY layout
- **FeedbackModal**: Correct/incorrect guess feedback
- **VictoryScreen**: Celebration with freedom fighter information
- **DefeatScreen**: Encouraging message with educational content

### Custom Hook
- **useHangmanGame**: Manages all game state, letter guessing logic, and win/lose conditions

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with optimal Next.js configuration

### Other Platforms
```bash
npm run build
npm start
```

## 📱 Mobile Optimization

- **Touch-friendly**: 44px+ button sizes for touch accessibility
- **Responsive Typography**: Scales perfectly on all screen sizes
- **Fast Loading**: Optimized for mobile networks

## ♿ Accessibility Features

- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Keyboard Navigation**: Full keyboard support for all interactions
- **High Contrast**: Clear visual hierarchy and color contrast
- **Focus Management**: Visible focus indicators

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Add More Freedom Fighters**: Research and add lesser-known heroes
2. **Improve Accessibility**: Enhance screen reader support
3. **Add Features**: Implement new game modes or educational content
4. **Fix Bugs**: Report and fix any issues you encounter

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Indian Freedom Fighters**: Honoring their sacrifice and dedication
- **Educational Purpose**: Promoting awareness of India's independence history
- **Open Source Community**: Built with amazing open source tools

---

**Made with ❤️ to honor India's freedom fighters and educate future generations about their sacrifices.**

🇮🇳 **Jai Hind!** 🇮🇳
