import { useLayoutEffect, useRef, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import BackButton from '../components/BackButton'
import Flowchart from '../components/flow/Flowchart'
import { BADGE, CANVAS_H, CANVAS_W, MOBILE_TOP, SPINE_X, cardWidth, designPx, isDesktop } from '../components/flow/geometry'
import { characters } from '../data/characters'
import { flows } from '../data/flows'

const SIDE_GAP = 16

// The chart is scaled so its badge is exactly the size of the selection card, with its spine on the
// selection page's center column and (desktop) the badge exactly where the card was. So opening a
// character doesn't look like a new page: the character stays put, the two boxes glide into place and the
// rest of the graph appears around them. The page then scrolls down for the rest.
function measure() {
  const scale = cardWidth() / BADGE.width
  const u = designPx()
  // Same right padding as the selection page (lg:pr 38 design px), so the spine sits on its column
  const center = (document.documentElement.clientWidth - (isDesktop() ? 38 * u : 0)) / 2
  const left = center - SPINE_X * scale
  // Desktop: the selection page puts the card 220 design px below the header (boxes + arrow above it)
  const top = isDesktop() ? 220 * u - BADGE.top * scale : -MOBILE_TOP * scale
  return { scale, left, top }
}

export default function CharacterDetail() {
  const { id } = useParams()
  const character = characters.find((c) => c.id === id)
  const stageRef = useRef(null)
  const [{ scale, left, top }, setLayout] = useState(measure)

  useLayoutEffect(() => {
    const onResize = () => setLayout(measure())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Phones: the chart is wider than the screen, so start scrolled with the character in the middle
  useLayoutEffect(() => {
    if (stageRef.current) stageRef.current.scrollLeft = Math.max(0, SIDE_GAP - left)
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!character) return <Navigate to="/algorithm" replace />

  return (
    <>
      {/* Outside the chart's section (which is shifted up and scrolls sideways) so it sits where it does on /algorithm */}
      <BackButton to="/algorithm" />

      <section
        ref={stageRef}
        className="overflow-x-auto overflow-y-hidden overscroll-x-contain pb-10 pr-4 lg:pr-0"
        style={{ marginTop: top }}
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
