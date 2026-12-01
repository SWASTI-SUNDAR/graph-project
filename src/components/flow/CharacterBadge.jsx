import CharacterArt from '../CharacterArt'
import { BADGE } from './geometry'
import { Certainty } from './Icons'

const PLUS = 20.5
const GAP = 5.8

// The character on the graph page: the selection card's own art, drawn exactly like the card (same width in screen
// px, no scaling), on the spot the card glides to. So when the graph opens, the character doesn't change at all.
// Placed in the chart's box (screen px); `scale` = the chart's scale, so BADGE.width * scale = the card's width.
// Only the certainty icons are new; they fade in at the design's spot (`at` = centre of the row, canvas px).
export default function CharacterBadge({ character, certainty, at, scale, revealDelay }) {
  const rowW = 4 * PLUS + 3 * GAP
  return (
    <div className="absolute" style={{ left: BADGE.left * scale, top: BADGE.top * scale, width: BADGE.width * scale }}>
      <CharacterArt character={character} />
      <span
        className="absolute origin-top-left"
        style={{
          left: (at.x - rowW / 2 - BADGE.left) * scale,
          top: (at.y - PLUS / 2 - BADGE.top) * scale,
          transform: `scale(${scale})`,
        }}
      >
        <span className="motion-safe:animate-node-in block" style={{ animationDelay: revealDelay }}>
          <Certainty level={certainty} size={PLUS} gap={GAP} />
        </span>
      </span>
    </div>
  )
}
