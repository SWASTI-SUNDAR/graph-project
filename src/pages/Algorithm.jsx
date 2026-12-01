import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CharacterCard from '../components/CharacterCard'
import FlowHead from '../components/flow/FlowHead'
import { characters } from '../data/characters'

// Fade others (and the footer) -> glide selected to the badge's spot -> the graph page opens around it.
// Everything else is gone by then and the graph page draws the top boxes and the character with the very same pieces
// at the very same spot, so the selection page's last frame is the graph page's first: the switch can't be seen.
// No browser page-change animation (it would redraw them as stretched snapshots). Opens just after the glide ends.
const GLIDE_DELAY = 60
const OPEN_DELAY = GLIDE_DELAY + 650 + 40
// Other cards fade one after another from the selected one outwards (450ms each), all gone by OPEN_DELAY
const STAGGER = 60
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
    return () => clearTimeout(timer.current)
  }, [])

  const handleSelect = (e, id) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    e.preventDefault()
    if (selected) return

    // Glide the card straight to where the graph page draws its badge: under the boxes' column, in the first row
    // (phones / tablets have several rows: a lower card glides up diagonally, in one move)
    const rect = e.currentTarget.getBoundingClientRect()
    const col = column.current.getBoundingClientRect()
    const cell = e.currentTarget.parentElement
    const offset = {
      x: col.left + col.width / 2 - (rect.left + rect.width / 2),
      y: cell.parentElement.firstElementChild.offsetTop - cell.offsetTop,
    }
    // Scrolled down to a lower card (phones): back to the top with it, so the graph opens at its top
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'smooth' })

    setSelected({ id, offset, index: characters.findIndex((c) => c.id === id) })
    timer.current = setTimeout(() => navigate(`/algorithm/${id}`), OPEN_DELAY)
  }

  const statusOf = (id) => (!selected ? 'idle' : selected.id === id ? 'selected' : 'hidden')

  return (
    // data-opening: a character is opening (the footer slides away, see index.css)
    <section data-opening={selected ? '' : undefined} className="px-6 lg:px-0 lg:pr-[calc(var(--u)*38)]">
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
              offset={selected?.id === c.id ? selected.offset : undefined}
              // Cards closest to the selected one fade first, rippling outwards
              delay={selected ? (selected.id === c.id ? GLIDE_DELAY : (Math.abs(i - selected.index) - 1) * STAGGER) : 0}
              onSelect={handleSelect}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
