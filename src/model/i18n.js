/**
 * All UI strings in Indonesian (id) and English (en).
 * Keys are used via the `useLang` hook: t('key') or t('key', { n: 3 })
 */

export const LANGS = ['id', 'en']

export const STRINGS = {
  id: {
    // App title
    title: '🐍 Ular & Tangga 🪜',

    // Game start message
    gameStart: 'Pemain 1 mulai! Klik "Lempar Dadu".',

    // Player names
    player: (n) => `Pemain ${n}`,

    // Panel labels
    labelPosition: 'Posisi',
    labelDice: 'Dadu',
    labelLog: '📋 Log',
    posStart: 'Start',
    posSquare: (n) => `Kotak ${n}`,

    // Buttons
    btnRoll: 'Lempar Dadu',
    btnRolling: 'Melempar…',
    btnPlayAgain: 'Main Lagi',

    // Status badges
    badgeTurn: 'Giliran!',
    badgeWait: 'Menunggu…',
    badgeWin: '🏆 Menang!',
    badgeLose: 'Kalah 😔',

    // Win banner
    winBanner: '🎉 Menang!',

    // Log
    logEmpty: 'Belum ada langkah.',

    // Legend
    legendTitle: 'Legenda',
    legendSnake: '🐍 Ular (kepala)',
    legendLadder: '🪜 Tangga (bawah)',
    legendPlayer: 'P Pemain',
    snakeLabel: 'Ular',
    ladderLabel: 'Tangga',

    // Cell tooltips
    snakeTailTip: (from) => `Ekor ular dari ${from}`,
    ladderTopTip: (from) => `Ujung tangga dari ${from}`,

    // Move messages
    msgOverflow: (player, dice, needed, stay) =>
      `Pemain ${player}: 🎲 Dadu: ${dice} — Butuh tepat ${needed}. Tetap di kotak ${stay}.`,
    msgMove: (player, dice, to) =>
      `Pemain ${player}: 🎲 Dadu: ${dice} — Pindah ke kotak ${to}`,
    msgSnake: (to) => `. 🐍 Kena ular! Turun ke kotak ${to}.`,
    msgLadder: (to) => `. 🪜 Naik tangga! Lompat ke kotak ${to}.`,
    msgNormal: '.',

    // Language toggle label
    langToggle: 'English',
  },

  en: {
    title: '🐍 Snakes & Ladders 🪜',

    gameStart: 'Player 1 starts! Click "Roll Dice".',

    player: (n) => `Player ${n}`,

    labelPosition: 'Position',
    labelDice: 'Dice',
    labelLog: '📋 Log',
    posStart: 'Start',
    posSquare: (n) => `Square ${n}`,

    btnRoll: 'Roll Dice',
    btnRolling: 'Rolling…',
    btnPlayAgain: 'Play Again',

    badgeTurn: 'Your Turn!',
    badgeWait: 'Waiting…',
    badgeWin: '🏆 Winner!',
    badgeLose: 'You Lost 😔',

    winBanner: '🎉 Winner!',

    logEmpty: 'No moves yet.',

    legendTitle: 'Legend',
    legendSnake: '🐍 Snake (head)',
    legendLadder: '🪜 Ladder (bottom)',
    legendPlayer: 'P Player',
    snakeLabel: 'Snakes',
    ladderLabel: 'Ladders',

    snakeTailTip: (from) => `Snake tail from ${from}`,
    ladderTopTip: (from) => `Ladder top from ${from}`,

    msgOverflow: (player, dice, needed, stay) =>
      `Player ${player}: 🎲 Dice: ${dice} — Need exactly ${needed}. Stay on square ${stay}.`,
    msgMove: (player, dice, to) =>
      `Player ${player}: 🎲 Dice: ${dice} — Move to square ${to}`,
    msgSnake: (to) => `. 🐍 Hit a snake! Down to square ${to}.`,
    msgLadder: (to) => `. 🪜 Climbed a ladder! Up to square ${to}.`,
    msgNormal: '.',

    langToggle: 'Indonesia',
  },
}

/**
 * Get the translation object for a given language code.
 * @param {'id'|'en'} lang
 * @returns {Object}
 */
export function getT(lang) {
  return STRINGS[lang] ?? STRINGS.id
}
