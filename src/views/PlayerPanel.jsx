import { PLAYERS, DICE_FACES } from '../model/gameConfig'
import { useLang } from '../context/LangContext'

export default function PlayerPanel({
  playerNum, position, diceValue, displayDice,
  isActive, isWinner, rolling, gameStatus, winner,
  moveLog, onRoll, onRestart,
}) {
  const { t } = useLang()
  const { color } = PLAYERS[playerNum]
  const label = t.player(playerNum)

  const shownFace = isActive && rolling && displayDice
    ? DICE_FACES[displayDice]
    : diceValue
    ? DICE_FACES[diceValue]
    : '🎲'

  const myLog = moveLog[playerNum] ?? []

  // Strip "Player X: " / "Pemain X: " prefix from log summary
  const stripPrefix = (summary) =>
    summary.replace(t.player(playerNum) + ': ', '')

  return (
    <div
      className={`player-panel${isActive ? ' player-panel--active' : ''}${
        isWinner ? ' player-panel--winner' : ''
      }`}
      style={{ '--player-color': color }}
    >
      <div className="pp-name" style={{ color }}>{label}</div>

      <div className="pp-section">
        <div className="pp-section-label">{t.labelPosition}</div>
        <div className="pp-pos">
          {position === 0 ? t.posStart : t.posSquare(position)}
        </div>
      </div>

      <div className="pp-section">
        <div className="pp-section-label">{t.labelDice}</div>
        <div className={`pp-dice${isActive && rolling ? ' dice-face--rolling' : ''}`}>
          {shownFace}
        </div>
      </div>

      <div className="pp-action">
        {gameStatus !== 'won' ? (
          <button
            className="btn-roll"
            style={{ background: color }}
            onClick={onRoll}
            disabled={!isActive || rolling}
          >
            {isActive && rolling ? t.btnRolling : t.btnRoll}
          </button>
        ) : isWinner ? (
          <>
            <div className="win-text">{t.winBanner}</div>
            <button className="btn-roll btn-restart" onClick={onRestart}>
              {t.btnPlayAgain}
            </button>
          </>
        ) : (
          <div className="pp-badge pp-badge--wait" style={{ textAlign: 'center' }}>
            {t.badgeLose}
          </div>
        )}
      </div>

      <div className="pp-status">
        {isActive && !rolling && gameStatus === 'playing' && (
          <span className="pp-badge pp-badge--active">{t.badgeTurn}</span>
        )}
        {!isActive && !isWinner && gameStatus === 'playing' && (
          <span className="pp-badge pp-badge--wait">{t.badgeWait}</span>
        )}
        {isWinner && (
          <span className="pp-badge pp-badge--winner">{t.badgeWin}</span>
        )}
      </div>

      <div className="pp-log">
        <div className="pp-log-title">{t.labelLog}</div>
        {myLog.length === 0 ? (
          <div className="log-empty">{t.logEmpty}</div>
        ) : (
          myLog.map((entry, i) => (
            <div key={i} className={`log-entry log-entry--p${playerNum}`}>
              <span className="log-detail">{stripPrefix(entry.summary)}</span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
