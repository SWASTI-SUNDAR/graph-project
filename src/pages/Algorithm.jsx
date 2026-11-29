import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BackButton from '../components/BackButton'
import CharacterCard from '../components/CharacterCard'
import { characters } from '../data/characters'

// Fade others -> glide selected to center -> morph into the flowchart page
const OPEN_DELAY = 950
const STAGGER = 70
// Entrance, in order (ms): top box -> line grows down -> bottom box -> arrow grows down -> characters one by one
const ENTER = { concern: 80, line: 420, considerations: 620, arrow: 940 }
const ENTER_START = 1120
const ENTER_STAGGER = 120
const delay = (ms) => ({ animationDelay: `${ms}ms` })

// Desktop sizes are design px (--u, see index.css), measured from the design
const box =
  'flex items-center justify-center border-2 border-navy text-center font-bold lg:border-[length:calc(var(--u)*2.5)]'

export default function Algorithm() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(null)
  const timer = useRef(null)
  const column = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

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
    <section className="px-6 pt-2 lg:px-0 lg:pr-[calc(var(--u)*38)] lg:pt-0">
      <BackButton to="/" />

      {/* Concern -> Considerations -> arrow down to the characters. The boxes morph into the flowchart's top boxes */}
      <div ref={column} className="flex flex-col items-center font-[Arial,Helvetica,sans-serif] text-navy">
        <div
          style={{ viewTransitionName: 'flow-concern', ...delay(ENTER.concern) }}
          className={`${box} motion-safe:animate-page-in whitespace-nowrap rounded-t-sm rounded-b-xl bg-[#f7e4d8] px-3 py-1.5 text-[15px] lg:h-[calc(var(--u)*64)] lg:min-w-[calc(var(--u)*357)] lg:rounded-t-[calc(var(--u)*4)] lg:rounded-b-[calc(var(--u)*18)] lg:px-[calc(var(--u)*8)] lg:py-0 lg:text-[calc(var(--u)*27)]`}
        >
          Concern for iron deficiency
        </div>

        <span
          style={delay(ENTER.line)}
          className="motion-safe:animate-grow-down h-4 w-0.5 origin-top bg-navy lg:h-[calc(var(--u)*41)] lg:w-[calc(var(--u)*2)]"
        />

        <div
          style={{ viewTransitionName: 'flow-considerations', ...delay(ENTER.considerations) }}
          className={`${box} motion-safe:animate-page-in w-40 rounded-t-sm rounded-b-2xl bg-white py-1.5 text-[14px] leading-tight lg:h-[calc(var(--u)*79)] lg:w-[calc(var(--u)*264)] lg:rounded-t-[calc(var(--u)*4)] lg:rounded-b-[calc(var(--u)*28)] lg:py-0 lg:text-[calc(var(--u)*26)] lg:leading-[calc(var(--u)*32)]`}
        >
          Considerations of
          <br />
          serum ferritin
        </div>

        <svg
          viewBox="0 0 10 36"
          style={delay(ENTER.arrow)}
          className="motion-safe:animate-grow-down aspect-[10/36] h-6 origin-top lg:h-[calc(var(--u)*36)]"
          aria-hidden="true"
        >
          <path d="M5 0V29" stroke="currentColor" strokeWidth="2" />
          <path d="M0.5 27.5H9.5L5 36Z" fill="currentColor" />
        </svg>
      </div>

      <div className="mt-2 flex flex-wrap items-start justify-center gap-x-4 gap-y-6 sm:gap-x-6 lg:mt-0 lg:gap-x-[calc(var(--u)*57)]">
        {characters.map((c, i) => (
          // Wrapper owns the entrance animation so it never clashes with the card's select transform
          <div
            key={c.id}
            className="motion-safe:animate-rise-in"
            style={delay(ENTER_START + i * ENTER_STAGGER)}
          >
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
