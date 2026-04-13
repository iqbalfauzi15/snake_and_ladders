import { SNAKES, LADDERS, DICE_FACES } from '../model/gameConfig'

/**
 * View: right-hand sidebar containing player info, dice, message, and legend.
 *
 * Props:
 *   playerPosition {number}
 *   diceValue      {number|null}
 *   displayDice    {number|null}
 *   gameStatus     {'playing'|'won'}
 *   message        {string}
 *   rolling        {boolean}
 *   onRoll         {Function}
 *   onRestart      {Function}
 */
export default function Sidebar({
  playerPosition,
  diceValue,
  displayDice,
  gameStatus,
  message,
  rolling,
  onRoll,
  onRestart,
}) {
  const shownFace = displayDice
    ? DICE_FACES[displayDice]
    : diceValue
    ? DICE_FACES[diceValue]
    : '🎲'

  return (
    <div className="sidebar">

      {/* Player position */}
      <div className="card">
        <div className="card-label">Posisi Pemain</div>
        <div className="pos-value">
          {playerPosition === 0 ? 'Start' : `Kotak ${playerPosition}`}
        </div>
      </div>

      {/* Dice */}
      <div className="card dice-card">
        <div className={`dice-face${rolling ? ' dice-face--rolling' : ''}`}>
          {shownFace}
        </div>

        {gameStatus !== 'won' ? (
          <button
            className="btn-roll"
            onClick={onRoll}
            disabled={rolling}
          >
            {rolling ? 'Melempar…' : 'Lempar Dadu'}
          </button>
        ) : (
          <>
            <div className="win-text">🎉 Kamu Menang!</div>
            <button className="btn-roll btn-restart" onClick={onRestart}>
              Main Lagi
            </button>
          </>
        )}
      </div>

      {/* Message */}
      <div className="card message-card">{message}</div>

      {/* Legend */}
      <div className="card legend">
        <div className="legend-title">Legenda</div>

        <div className="legend-badges">
          <div className="badge badge-snake">🐍 Ular (kepala)</div>
          <div className="badge badge-ladder">🪜 Tangga (bawah)</div>
          <div className="badge badge-player">P Pemain</div>
        </div>

        <div className="sl-list">
          <div>
            <strong>Ular</strong>
            {Object.entries(SNAKES)
              .sort(([a], [b]) => b - a)
              .map(([h, t]) => (
                <div key={h} className="sl-row snake-row">▼ {h} → {t}</div>
              ))}
          </div>
          <div>
            <strong>Tangga</strong>
            {Object.entries(LADDERS)
              .sort(([a], [b]) => a - b)
              .map(([bot, top]) => (
                <div key={bot} className="sl-row ladder-row">▲ {bot} → {top}</div>
              ))}
          </div>
        </div>
      </div>

    </div>
  )
}
