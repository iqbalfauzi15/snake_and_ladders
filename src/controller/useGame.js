import { useState, useRef } from 'react'
import {
  DICE_SPIN_DURATION,
  DICE_FRAME_INTERVAL,
  STEP_DELAY,
  SNAKE_LADDER_PAUSE,
} from '../model/gameConfig'
import { rollDice, checkSnakeLadder, buildMessage } from '../model/gameLogic'

/**
 * Controller: owns all game state and orchestrates turns for 2 players.
 * Accepts `t` (translation object) so all messages honour the active language.
 *
 * @param {Object} t  Translation object from useLang()
 */
export function useGame(t) {
  const [positions, setPositions]         = useState({ 1: 0, 2: 0 })
  const [currentPlayer, setCurrentPlayer] = useState(1)
  const [diceValues, setDiceValues]       = useState({ 1: null, 2: null })
  const [displayDice, setDisplayDice]     = useState(null)
  const [gameStatus, setGameStatus]       = useState('playing')
  const [winner, setWinner]               = useState(null)
  const [message, setMessage]             = useState(() => t.gameStart)
  const [rolling, setRolling]             = useState(false)
  const [jumpingPlayer, setJumpingPlayer] = useState(null)
  const [stepKeys, setStepKeys]           = useState({ 1: 0, 2: 0 })
  const [moveLog, setMoveLog]             = useState({ 1: [], 2: [] })

  const diceIntervalRef = useRef(null)

  function addLog(entry) {
    setMoveLog(prev => ({
      ...prev,
      [entry.player]: [entry, ...prev[entry.player]].slice(0, 2),
    }))
  }

  // ── Actions ────────────────────────────────────────────────

  function handleRollDice() {
    if (gameStatus === 'won' || rolling) return

    const player      = currentPlayer          // snapshot
    const startPos    = positions[player]      // snapshot
    const dice        = rollDice()
    const nextPlayer  = player === 1 ? 2 : 1

    setRolling(true)
    setJumpingPlayer(null)

    // Phase 1: Spin dice faces
    diceIntervalRef.current = setInterval(() => {
      setDisplayDice(Math.floor(Math.random() * 6) + 1)
    }, DICE_FRAME_INTERVAL)

    setTimeout(() => {
      clearInterval(diceIntervalRef.current)
      setDisplayDice(dice)
      setDiceValues(prev => ({ ...prev, [player]: dice }))

      const rawPos = startPos + dice

      // Can't overshoot 100
      if (rawPos > 100) {
        const msg = t.msgOverflow(player, dice, 100 - startPos, startPos)
        setMessage(msg)
        addLog({ player, dice, from: startPos, to: startPos, event: 'overflow', summary: msg })
        setRolling(false)
        setCurrentPlayer(nextPlayer)
        return
      }

      // Phase 2: Walk one cell at a time (chained)
      function walk(step) {
        const pos = startPos + step
        setPositions(prev => ({ ...prev, [player]: pos }))
        setStepKeys(prev => ({ ...prev, [player]: prev[player] + 1 }))

        if (step < dice) {
          setTimeout(() => walk(step + 1), STEP_DELAY)
          return
        }

        // Last step — check snake / ladder
        const { finalPos, event } = checkSnakeLadder(pos)
        const msg = buildMessage(dice, pos, finalPos, event, player, t)
        setMessage(msg)

        if (finalPos !== pos) {
          // Phase 3: Teleport after brief pause
          setTimeout(() => {
            setPositions(prev => ({ ...prev, [player]: finalPos }))
            setStepKeys(prev => ({ ...prev, [player]: prev[player] + 1 }))
            setJumpingPlayer(player)
            addLog({ player, dice, from: startPos, to: finalPos, event, summary: msg })
            setRolling(false)
            if (finalPos === 100) { setGameStatus('won'); setWinner(player) }
            else setCurrentPlayer(nextPlayer)
          }, SNAKE_LADDER_PAUSE)
        } else {
          addLog({ player, dice, from: startPos, to: finalPos, event, summary: msg })
          setRolling(false)
          if (finalPos === 100) { setGameStatus('won'); setWinner(player) }
          else setCurrentPlayer(nextPlayer)
        }
      }

      setTimeout(() => walk(1), STEP_DELAY)
    }, DICE_SPIN_DURATION)
  }

  function handleRestart() {
    setPositions({ 1: 0, 2: 0 })
    setCurrentPlayer(1)
    setDiceValues({ 1: null, 2: null })
    setDisplayDice(null)
    setGameStatus('playing')
    setWinner(null)
    setMessage(t.gameStart)
    setRolling(false)
    setJumpingPlayer(null)
    setStepKeys({ 1: 0, 2: 0 })
    setMoveLog({ 1: [], 2: [] })
  }

  function handleJumpEnd(player) {
    setJumpingPlayer(prev => (prev === player ? null : prev))
  }

  return {
    positions, currentPlayer, diceValues, displayDice,
    gameStatus, winner, message, rolling, jumpingPlayer,
    stepKeys, moveLog,
    handleRollDice, handleRestart, handleJumpEnd,
  }
}
