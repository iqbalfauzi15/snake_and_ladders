import { GRID } from '../model/gameConfig'
import { cellNumber } from '../model/gameLogic'
import Cell from './Cell'

/**
 * View: renders the 10×10 game board.
 *
 * Props:
 *   positions     {{ 1: number, 2: number }}  Current cell for each player
 *   jumpingPlayer {number|null}
 *   stepKeys      {{ 1: number, 2: number }}
 *   onJumpEnd     {Function}  Called with player number
 */
export default function Board({ positions, jumpingPlayer, stepKeys, onJumpEnd }) {
  // Build map: cellNum → [players on that cell]
  const playerMap = {}
  Object.entries(positions).forEach(([p, pos]) => {
    if (pos > 0) {
      if (!playerMap[pos]) playerMap[pos] = []
      playerMap[pos].push(Number(p))
    }
  })

  const cells = []
  for (let vr = 0; vr < GRID; vr++) {
    for (let col = 0; col < GRID; col++) {
      const num     = cellNumber(vr, col)
      const isLight = (vr + col) % 2 === 0

      cells.push(
        <Cell
          key={num}
          num={num}
          isLight={isLight}
          players={playerMap[num] || []}
          jumpingPlayer={jumpingPlayer}
          stepKeys={stepKeys}
          onJumpEnd={onJumpEnd}
        />
      )
    }
  }

  return <div className="board">{cells}</div>
}
