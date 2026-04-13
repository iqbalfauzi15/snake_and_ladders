import { SNAKES, SNAKE_TAILS, LADDERS, LADDER_TOPS } from '../model/gameConfig'
import { useLang } from '../context/LangContext'

export default function Cell({ num, isLight, players, jumpingPlayer, stepKeys, onJumpEnd }) {
  const { t } = useLang()
  const isSnakeHead = SNAKES[num] !== undefined
  const isSnakeTail = SNAKE_TAILS[num] !== undefined
  const isLadderBot = LADDERS[num] !== undefined
  const isLadderTop = LADDER_TOPS[num] !== undefined
  const hasPlayer   = players.length > 0

  let cls = `cell ${isLight ? 'cell-light' : 'cell-dark'}`
  if (isSnakeHead) cls += ' cell-snake'
  if (isLadderBot) cls += ' cell-ladder'
  if (hasPlayer)   cls += ' cell-player'

  return (
    <div className={cls}>
      <span className="cell-num">{num}</span>

      {isSnakeHead && <span className="icon">🐍</span>}
      {isLadderBot  && <span className="icon">🪜</span>}
      {isSnakeTail  && !isSnakeHead && (
        <span className="icon-sm" title={t.snakeTailTip(SNAKE_TAILS[num])}>🐍</span>
      )}
      {isLadderTop  && !isLadderBot  && (
        <span className="icon-sm" title={t.ladderTopTip(LADDER_TOPS[num])}>🪜</span>
      )}

      {players.map((p, idx) => {
        const xOffset = players.length > 1 ? (idx === 0 ? -9 : 9) : 0
        return (
          <div
            key={`${p}-${stepKeys[p]}`}
            className={`player-token player-token--p${p}${
              jumpingPlayer === p ? ' player-token--jumping' : ''
            }`}
            style={{ transform: `translateX(${xOffset}px)` }}
            onAnimationEnd={(e) => {
              if (e.animationName === 'token-jump') onJumpEnd(p)
            }}
          >
            P{p}
          </div>
        )
      })}
    </div>
  )
}
