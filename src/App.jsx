import { useGame } from './controller/useGame'
import { useLang } from './context/LangContext'
import Board from './views/Board'
import PlayerPanel from './views/PlayerPanel'
import './App.css'

export default function App() {
  const { t, lang, toggleLang } = useLang()
  const {
    positions, currentPlayer, diceValues, displayDice,
    gameStatus, winner, message, rolling, jumpingPlayer,
    stepKeys, moveLog,
    handleRollDice, handleRestart, handleJumpEnd,
  } = useGame(t)

  return (
    <div className="app">
      {/* Language toggle top-right */}
      <button className="btn-lang" onClick={toggleLang}>
        {t.langToggle}
      </button>

      <h1 className="title">{t.title}</h1>

      <div className="message-bar">{message}</div>

      <div className="game-layout">

        <PlayerPanel
          playerNum={1}
          position={positions[1]}
          diceValue={diceValues[1]}
          displayDice={displayDice}
          isActive={currentPlayer === 1 && gameStatus === 'playing'}
          isWinner={winner === 1}
          rolling={rolling}
          gameStatus={gameStatus}
          winner={winner}
          moveLog={moveLog}
          onRoll={handleRollDice}
          onRestart={handleRestart}
        />

        <div className="center-col">
          <Board
            positions={positions}
            jumpingPlayer={jumpingPlayer}
            stepKeys={stepKeys}
            onJumpEnd={handleJumpEnd}
          />
        </div>

        <PlayerPanel
          playerNum={2}
          position={positions[2]}
          diceValue={diceValues[2]}
          displayDice={displayDice}
          isActive={currentPlayer === 2 && gameStatus === 'playing'}
          isWinner={winner === 2}
          rolling={rolling}
          gameStatus={gameStatus}
          winner={winner}
          moveLog={moveLog}
          onRoll={handleRollDice}
          onRestart={handleRestart}
        />

      </div>
    </div>
  )
}

