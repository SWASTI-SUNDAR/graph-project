import CharacterArt from '../CharacterArt'
import { BADGE } from './geometry'
import { Certainty } from './Icons'

const PLUS = 20.5
const GAP = 5.8

// Same art as the selection card, so the graph can open with it exactly where the card was.
// Only the certainty icons are new; they fade in at the design's spot (`at` = centre of the row, canvas px).
// The icons are inside the box the page change moves (character-hero): outside it, that box would cover them
// until the change ends and they'd pop in late.
export default function CharacterBadge({ character, certainty, at, revealDelay }) {
  const rowW = 4 * PLUS + 3 * GAP
  return (
    <div
      className="absolute"
      style={{ left: BADGE.left, top: BADGE.top, width: BADGE.width, viewTransitionName: 'character-hero' }}
    >
      <CharacterArt character={character} />
      <span
        className="motion-safe:animate-node-in absolute"
        style={{ left: at.x - rowW / 2 - BADGE.left, top: at.y - PLUS / 2 - BADGE.top, animationDelay: revealDelay }}
      >
        <Certainty level={certainty} size={PLUS} gap={GAP} />
      </span>
    </div>
  )
}
