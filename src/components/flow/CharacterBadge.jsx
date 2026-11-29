import CharacterArt from '../CharacterArt'
import { Certainty } from './Icons'

// Same art as the selection card, shrunk to 108px, with the certainty icons under the label
export default function CharacterBadge({ character, x, y, certainty }) {
  return (
    <div className="absolute w-27" style={{ left: x - 54, top: y - 47 }}>
      <CharacterArt character={character} style={{ viewTransitionName: 'character-hero' }}>
        <span className="mt-[5cqw]">
          <Certainty level={certainty} />
        </span>
      </CharacterArt>
    </div>
  )
}
