import { Link } from 'react-router-dom'
import CharacterArt from './CharacterArt'

// status: idle | selected | hidden. Only transform + opacity are animated so it stays on the GPU.
// Card box is fixed (measured from the design) so the exported image size doesn't matter
export default function CharacterCard({ character, status = 'idle', offset = { x: 0, y: 0 }, delay = 0, onSelect }) {
  const selected = status === 'selected'
  const hidden = status === 'hidden'

  const style = {
    transitionDelay: `${delay}ms`,
    // No scale: the graph page shows the character at exactly this size and spot
    ...(selected && { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }),
    ...(hidden && { transform: 'translate3d(0, 14px, 0) scale(0.94)' }),
  }

  return (
    <Link
      to={`/algorithm/${character.id}`}
      onClick={(e) => onSelect?.(e, character.id)}
      aria-label={character.label.replace('\n', ' ')}
      style={style}
      // Phones: two cards per row; desktop: 260 design px
      className={`group relative block w-[min(10rem,calc((100vw-4rem)/2))] transition-[transform,opacity] will-change-transform sm:w-44 lg:w-[calc(var(--u)*260)] ${
        selected ? 'z-10 duration-[650ms] ease-glide' : hidden ? 'duration-[450ms] ease-glide' : 'ease-soft'
      } ${hidden ? 'pointer-events-none opacity-0' : ''}`}
    >
      <CharacterArt
        character={character}
        // Shared with the flowchart badge so the browser morphs one into the other
        style={selected ? { viewTransitionName: 'character-hero' } : undefined}
        className={`transition-transform duration-500 ease-soft ${status === 'idle' ? 'group-hover:scale-105' : ''}`}
      />
    </Link>
  )
}
