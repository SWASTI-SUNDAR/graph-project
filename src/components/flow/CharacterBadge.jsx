import CharacterArt from '../CharacterArt'
import { BADGE } from './geometry'
import { Certainty } from './Icons'

// Same art as the selection card, so the graph can open with it exactly where the card was.
// Only the certainty icons are new; they fade in under the label.
export default function CharacterBadge({ character, certainty, revealDelay }) {
  return (
    <div className="absolute" style={{ left: BADGE.left, top: BADGE.top, width: BADGE.width }}>
      <CharacterArt character={character} style={{ viewTransitionName: 'character-hero' }}>
        <span className="motion-safe:animate-node-in" style={{ animationDelay: revealDelay }}>
          <Certainty level={certainty} />
        </span>
      </CharacterArt>
    </div>
  )
}
