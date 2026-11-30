import { useLayoutEffect, useRef, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import BackButton from '../components/BackButton'
import Flowchart from '../components/flow/Flowchart'
import { BADGE, CANVAS_H, CANVAS_W, SPINE_X, designPx, flowScale, headSpace, isDesktop } from '../components/flow/geometry'
import { characters } from '../data/characters'
import { flows } from '../data/flows'

const SIDE_GAP = 16

// The chart is scaled so its badge is exactly the size of the selection card, with its spine on the
// selection page's center column and (desktop) the badge exactly where the card was. So opening a
// character doesn't look like a new page: the character and the two boxes above it (drawn the same on both
// pages) stay put and the rest of the graph appears around them. The page then scrolls down for the rest.
function measure() {
  const scale = flowScale()
  // Same right padding as the selection page (lg:pr 38 design px), so the spine sits on its column
  const width = document.documentElement.clientWidth
  const center = (width - (isDesktop() ? 38 * designPx() : 0)) / 2
  const left = center - SPINE_X * scale
  // Room right of the chart with the spine on that center (negative: the chart runs off the screen)
  const right = width - (left + CANVAS_W * scale)
  // The badge sits where the selection page has the card (the top boxes above it are in the same spot too)
  const top = headSpace(scale) - BADGE.top * scale
  return { scale, left, right, top }
}

export default function CharacterDetail() {
  const { id } = useParams()
  const character = characters.find((c) => c.id === id)
  const stageRef = useRef(null)
  const [{ scale, left, right, top }, setLayout] = useState(measure)

  useLayoutEffect(() => {
    const onResize = () => setLayout(measure())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Phones / tablets: the chart is wider than the screen, so start scrolled with the character in the middle
  const scrolls = left < SIDE_GAP
  useLayoutEffect(() => {
    if (stageRef.current) stageRef.current.scrollLeft = Math.max(0, SIDE_GAP - left)
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!character) return <Navigate to="/algorithm" replace />

  return (
    <>
      {/* Outside the chart's section (which is shifted up and scrolls sideways) so it sits where it does on /algorithm */}
      <BackButton label='Home' to="/" />

      <section
        ref={stageRef}
        className="overflow-x-auto overflow-y-hidden overscroll-x-contain pb-10 pr-4 lg:pr-0"
        // When it scrolls, enough room on the right that it can scroll as far as that
        style={{ marginTop: top, paddingRight: scrolls ? Math.max(SIDE_GAP, right) : undefined }}
      >
        <div
          className="relative"
          style={{ width: CANVAS_W * scale, height: CANVAS_H * scale, marginLeft: Math.max(SIDE_GAP, left) }}
        >
          <Flowchart flow={flows[id]} character={character} style={{ transform: `scale(${scale})` }} />
        </div>
      </section>
    </>
  )
}
