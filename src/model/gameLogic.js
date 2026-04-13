import { GRID, SNAKES, LADDERS } from './gameConfig'

/**
 * Return a random integer between 1 and 6 (inclusive).
 * @returns {number}
 */
export function rollDice() {
  return Math.floor(Math.random() * 6) + 1
}

/**
 * Convert a visual grid coordinate to a board cell number (1–100).
 * The board is numbered zig-zag from the bottom:
 *   row 0 (bottom): 1–10 left→right
 *   row 1         : 11–20 right→left
 *   … and so on up to 100 at top-left.
 *
 * @param {number} vr  Visual row index, 0 = top of screen
 * @param {number} col Column index, 0 = left
 * @returns {number}
 */
export function cellNumber(vr, col) {
  const gameRow = GRID - 1 - vr        // 0 = bottom, 9 = top
  if (gameRow % 2 === 0) {
    return gameRow * GRID + col + 1    // left → right
  } else {
    return gameRow * GRID + (GRID - 1 - col) + 1  // right → left
  }
}

/**
 * Check whether a position lands on a snake head or ladder bottom.
 * Returns the teleport destination, or `pos` unchanged when neither applies.
 *
 * @param {number} pos
 * @returns {{ finalPos: number, event: 'snake' | 'ladder' | null }}
 */
export function checkSnakeLadder(pos) {
  if (SNAKES[pos] !== undefined) {
    return { finalPos: SNAKES[pos], event: 'snake' }
  }
  if (LADDERS[pos] !== undefined) {
    return { finalPos: LADDERS[pos], event: 'ladder' }
  }
  return { finalPos: pos, event: null }
}

/**
 * Build the status message shown after a move.
 * Uses the translation object `t` so messages honour the active language.
 *
 * @param {number} dice
 * @param {number} landedPos
 * @param {number} finalPos
 * @param {'snake'|'ladder'|null} event
 * @param {number|null} player
 * @param {Object} t  Translation object from getT(lang)
 * @returns {string}
 */
export function buildMessage(dice, landedPos, finalPos, event, player = null, t) {
  let msg = t.msgMove(player, dice, landedPos)
  if (event === 'snake')  msg += t.msgSnake(finalPos)
  else if (event === 'ladder') msg += t.msgLadder(finalPos)
  else msg += t.msgNormal
  return msg
}
