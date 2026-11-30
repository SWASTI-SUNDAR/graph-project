import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BackButton from '../components/BackButton'
import CharacterCard from '../components/CharacterCard'
import FlowHead from '../components/flow/FlowHead'
import { characters } from '../data/characters'

// Fade others -> glide selected to center -> morph into the flowchart page
const OPEN_DELAY = 950
const STAGGER = 70
// Entrance, in order (ms): top box -> line grows down -> bottom box -> arrow grows down -> all characters together
// (keys: the ids of the graph's top boxes and connectors, see data/flows.js)
const ENTER = { concern: 80, line: 420, considerations: 620, arrow: 940, characters: 1120 }
const delay = (ms) => ({ animationDelay: `${ms}ms` })

// The entrance plays on the first visit only (per browser tab); coming back later shows the page straight away
const INTRO_KEY = 'algorithm-intro-played'
const introPlayed = () => {
  try {
    return sessionStorage.getItem(INTRO_KEY) === '1'
  } catch {
    return false
  }
}

export default function Algorithm() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(null)
  const timer = useRef(null)
  const column = useRef(null)
  const [intro] = useState(() => !introPlayed())
  // Entrance class / delay, only while the intro plays
  const anim = (cls) => (intro ? cls : '')
  const at = (ms) => (intro ? delay(ms) : undefined)

  useEffect(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      // Storage blocked: the intro just plays again next time
    }
    // The graph page shows each character with a navy ring (another image); load them now so the card
    // never morphs into an empty badge
    characters.forEach((c) => {
      new Image().src = c.badgeImage
    })
    return () => clearTimeout(timer.current)
  }, [])

  const handleSelect = (e, id) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    e.preventDefault()
    if (selected) return

    // Glide the card under the boxes' column; the graph page draws its badge at exactly that spot
    const rect = e.currentTarget.getBoundingClientRect()
    const col = column.current.getBoundingClientRect()
    const offset = col.left + col.width / 2 - (rect.left + rect.width / 2)

    setSelected({ id, offset, index: characters.findIndex((c) => c.id === id) })
    timer.current = setTimeout(() => navigate(`/algorithm/${id}`, { viewTransition: true }), OPEN_DELAY)
  }

  const statusOf = (id) => (!selected ? 'idle' : selected.id === id ? 'selected' : 'hidden')

  return (
    <section className="px-6 lg:px-0 lg:pr-[calc(var(--u)*38)]">
      <BackButton label='Back' to="/" animate={intro} />

      {/* Concern -> Considerations -> arrow down to the characters: the graph's own top boxes, in the same spot
          as on the graph page */}
      <FlowHead ref={column} enter={intro ? ENTER : undefined} />

      <div className="flex flex-wrap items-start justify-center gap-x-4 gap-y-6 sm:gap-x-6 lg:gap-x-[calc(var(--u)*57)]">
        {characters.map((c, i) => (
          // Wrapper owns the entrance animation so it never clashes with the card's select transform
          <div key={c.id} className={anim('motion-safe:animate-rise-in')} style={at(ENTER.characters)}>
            <CharacterCard
              character={c}
              status={statusOf(c.id)}
              offset={selected?.id === c.id ? selected.offset : 0}
              // Cards closest to the selected one fade first, rippling outwards
              delay={selected ? (selected.id === c.id ? 120 : (Math.abs(i - selected.index) - 1) * STAGGER) : 0}
              onSelect={handleSelect}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
