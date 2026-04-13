# Snake and Ladder

A browser-based two-player Snake & Ladder game built with **React** and **Vite**. Supports bilingual UI (Indonesian / English) with animated dice rolls and step-by-step piece movement.

## Features

- 10×10 board with classic snakes and ladders
- Two-player hot-seat gameplay (Player 1 vs Player 2)
- Animated dice spin and smooth piece stepping
- Move log per player showing each turn history
- Language toggle between **Indonesian** and **English**
- Responsive layout

## Board Layout

| Element | From → To |
|---------|-----------|
| 🪜 Ladder | 4 → 25, 32 → 58, 70 → 90 |
| 🐍 Snake  | 98 → 40, 65 → 20, 48 → 12 |

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/your-username/snake-and-ladder.git
cd snake-and-ladder

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build optimized production bundle to `dist/` |
| `npm run preview` | Locally preview the production build |

## How to Play

1. **Player 1** starts the game. Click **Roll Dice** to roll.
2. Your piece advances by the rolled number.
3. Land on a **ladder bottom** → climb up to the top.
4. Land on a **snake head** → slide down to the tail.
5. Reach **exactly square 100** to win. If the roll overshoots, the move is skipped.
6. Players alternate turns until someone wins.
7. Click **Play Again** to start a new game.

## Project Structure

```
src/
├── context/
│   └── LangContext.jsx   # Language state (id / en)
├── controller/
│   └── useGame.js        # Game logic hook (state, dice, movement)
├── model/
│   ├── gameConfig.js     # Board settings (snakes, ladders, timing)
│   ├── gameLogic.js      # Pure helpers (roll, resolve position)
│   └── i18n.js           # UI strings in Indonesian and English
└── views/
    ├── Board.jsx          # 10×10 board grid
    ├── Cell.jsx           # Individual board cell
    ├── MoveLog.jsx        # Per-player move history list
    ├── PlayerPanel.jsx    # Player info panel (dice, log, buttons)
    └── Sidebar.jsx        # Optional sidebar wrapper
```

## Tech Stack

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)

## License

MIT
