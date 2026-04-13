import { PLAYERS } from '../model/gameConfig'

/**
 * View: displays the last 2 moves as a log.
 *
 * Props:
 *   moveLog  {Array}  Array of log entries (newest first)
 *     entry: { player, dice, from, to, event, summary }
 */
export default function MoveLog({ moveLog }) {
  return (
    <div className="move-log">
      <div className="move-log-title">📋 Log 2 Langkah Terakhir</div>

      {moveLog.length === 0 ? (
        <div className="log-empty">Belum ada langkah.</div>
      ) : (
        moveLog.map((entry, i) => (
          <div key={i} className={`log-entry log-entry--p${entry.player}`}>
            <span
              className="log-player-label"
              style={{ color: PLAYERS[entry.player].color }}
            >
              {PLAYERS[entry.player].label}
            </span>
            <span className="log-detail">
              {/* strip the "Pemain X: " prefix since we already show the label */}
              {entry.summary.replace(`Pemain ${entry.player}: `, '')}
            </span>
          </div>
        ))
      )}
    </div>
  )
}
