// ── Board dimensions ──────────────────────────────────────────
export const GRID = 10

// ── Snake positions: head → tail ─────────────────────────────
export const SNAKES = { 98: 40, 65: 20, 48: 12 }

// ── Ladder positions: bottom → top ───────────────────────────
export const LADDERS = { 4: 25, 32: 58, 70: 90 }

// ── Derived reverse maps (used to mark destination cells) ────
export const SNAKE_TAILS = Object.fromEntries(
  Object.entries(SNAKES).map(([head, tail]) => [tail, Number(head)])
)
export const LADDER_TOPS = Object.fromEntries(
  Object.entries(LADDERS).map(([bot, top]) => [top, Number(bot)])
)

// ── Dice emoji faces (index 1–6) ─────────────────────────────
export const DICE_FACES = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅']

// ── Animation timing (ms) ────────────────────────────────────
export const DICE_SPIN_DURATION = 2000   // total dice spin time
export const DICE_FRAME_INTERVAL = 80    // how fast faces cycle
export const STEP_DELAY = 220            // delay between board steps
export const SNAKE_LADDER_PAUSE = 500    // pause before teleport

// ── Player definitions ───────────────────────────────────────
export const PLAYERS = {
  1: { label: 'Pemain 1', token: 'P1', color: '#e94560' },
  2: { label: 'Pemain 2', token: 'P2', color: '#3a86ff' },
}
