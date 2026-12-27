import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { images } from '../../data/images'
import { isDesktop } from '../flow/geometry'
import { learnMoreFor } from './learnMorePages'
import Abbreviations from './learnMorePages/Abbreviations'
import References from './learnMorePages/References'
import { SlideContext, TEXT } from './learnMorePages/kit'
import { keepLastWordsTogether } from './learnMorePages/keepWords'

const CLOSE_MS = 220
const ARROWS = { on: '/images/icons/enable_arrow_icon.png', off: '/images/icons/disable_arrow_icon.png' }
const LADY = '/images/characters/old_lady.svg'

// The presenter image is large (~1 MB): fetch it ahead, e.g. when the pointer reaches the Learn more button
export const preloadLearnMore = () => {
  new Image().src = LADY
}

// Measured from the client's design, in its px. The stage runs from the left arrow to the right arrow, and from the
// top of the screen's roller to the bottom of its stand.
const STAGE = { w: 1476, h: 768 }
// The board sits a little higher than in the design (BOARD_Y) and its white screen is a little shorter (SCREEN_H,
// design 583); the arrows stay centred on the screen
const BOARD_Y = -30
const SCREEN_H = 533
const ARROW = { size: 58, y: 345 + BOARD_Y - (583 - SCREEN_H) / 2, prev: 0, next: 1418 }
const PROJECTOR_X = 131
// Abbreviations: their rule starts just under the presenter's feet
const ABBR_TOP = STAGE.h - 8
// Page dots, on a white pill: centred under the board's stand (its ring's centre is 532.5 into the board), half way
// between the ring's bottom and the abbreviations
const RING_BOTTOM = BOARD_Y + 49 + 13.5 + SCREEN_H + 121
const DOTS = { x: PROJECTOR_X + 532.5, y: (RING_BOTTOM + ABBR_TOP) / 2, size: 17, gap: 13, pad: [10, 16] }
// The presenter's image box (the figure itself, inside the image's margins, runs x 1169-1398, y 52-754)
const LADY_BOX = { x: 1153, y: -27.6, h: 858.8 }

// Big screens: the whole stage, as big as fits. Phones / tablets: just the screen, full width (decorations scaled
// to it), with readable text; arrows below it
const measure = () => {
  const w = window.innerWidth
  const h = window.innerHeight
  return isDesktop()
    ? { desktop: true, s: Math.min((w - 96) / STAGE.w, (h - 80) / (STAGE.h - BOARD_Y)) }
    : { desktop: false, s: Math.min((w - 32) / 1050, 0.6) }
}

// Projection screen (design px * s, measured from the design): roller at the top, dark frame round the white screen,
// bar at the bottom, stand with a ring. The roller and the bar end in dark caps, flat where they meet the bar and
// rounded on the outside; a dark grey piece with rounded outer corners sits behind each end of the frame, on the
// roller / bar's band (which runs on behind the frame). `fixed`: the design's screen height (big screens); otherwise
// the screen grows with its text.
function Projector({ s, fixed, children }) {
  const d = (n) => n * s
  const capColour = '#252120'
  const frame = '#2d2d2d'
  const lip = '#8e8e8e'
  // Dark end cap: flat inner side, outer corners rounded rx x ry
  const cap = (side, left, top, w, h, rx, ry) => (
    <span
      className="absolute z-10"
      style={{
        left: d(left),
        top: d(top),
        width: d(w),
        height: d(h),
        background: capColour,
        borderRadius:
          side === 'left'
            ? `${d(rx)}px 0 0 ${d(rx)}px / ${d(ry)}px 0 0 ${d(ry)}px`
            : `0 ${d(rx)}px ${d(rx)}px 0 / 0 ${d(ry)}px ${d(ry)}px 0`,
      }}
    />
  )
  const box = (left, top, w, h, background, extra = {}) => (
    <span className="absolute" style={{ left: d(left), top: d(top), width: d(w), height: d(h), background, ...extra }} />
  )
  return (
    <div className="relative isolate" style={{ width: d(1050) }}>
      {/* Roller: light band, grey band (on down behind the frame), dark grey piece behind the frame's top corners */}
      <div className="relative" style={{ height: d(49) }}>
        {box(21, 2, 1008, 20, '#f4f4f4')}
        {box(21, 22, 1008, 39, '#cccccc', { zIndex: -2 })}
        {box(24, 49, 999, 12, lip, { zIndex: -1, borderRadius: `${d(8)}px ${d(8)}px 0 0` })}
        {cap('left', 0, 0.5, 21, 61.5, 11, 13)}
        {cap('right', 1029, 0.5, 21, 61.5, 11, 13)}
      </div>

      {/* Frame (top and sides) round the white screen */}
      <div
        // Text longer than the screen would scroll inside it; otherwise (and once it reaches its end) the mouse wheel
        // scrolls the popup, so no overscroll-contain here: that kept the wheel from ever reaching the popup
        className="relative overflow-y-auto overflow-x-hidden bg-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{
          marginLeft: d(30),
          width: d(988),
          height: fixed ? d(13.5 + SCREEN_H) : undefined,
          borderStyle: 'solid',
          borderColor: frame,
          borderWidth: `${d(13.5)}px ${d(23)}px 0`,
        }}
      >
        {children}
      </div>

      {/* Bottom bar: light band (from behind the frame), dark band, dark grey piece behind the frame's bottom
          corners; then the stand */}
      <div className="relative" style={{ height: d(121) }}>
        {box(21, -10.5, 1008, 19.5, '#d8d6d6', { zIndex: -2 })}
        {box(24, -10.5, 999, 10.5, lip, { zIndex: -1, borderRadius: `0 0 ${d(8)}px ${d(8)}px` })}
        {box(21, 9, 1008, 7.5, '#adadad')}
        {cap('left', 7, -11.5, 14, 28, 11, 8)}
        {cap('right', 1029, -11.5, 14, 28, 11, 8)}
        {box(529.5, 16, 6.5, 70, frame)}
        <svg className="absolute" style={{ left: d(514.5), top: d(85), width: d(36), height: d(36) }} viewBox="0 0 36 36" aria-hidden="true">
          <circle cx="18" cy="18" r="13.5" fill="#dddddd" stroke={frame} strokeWidth="9" />
        </svg>
      </div>
    </div>
  )
}

// The current page (see learnMorePages/): the design's sizes on big screens (design px * s), a readable layout on phones /
// tablets. dir: which way the last change went, so the new page comes in from that side.
function Slide({ Page, s, fixed, dir }) {
  const enter = dir === 'next' ? 'motion-safe:animate-slide-next' : dir === 'prev' ? 'motion-safe:animate-slide-prev' : ''
  return (
    <SlideContext.Provider value={{ s, fixed }}>
      <div className={`relative ${enter}`} style={{ color: TEXT, minHeight: fixed ? s * SCREEN_H : undefined }}>
        <Page />
      </div>
    </SlideContext.Provider>
  )
}

function Arrow({ dir, enabled, onClick, size }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!enabled}
      aria-label={dir === 'prev' ? 'Previous slide' : 'Next slide'}
      className={`block shrink-0 rounded-full transition-transform ${enabled ? 'cursor-pointer hover:scale-105' : 'cursor-default'}`}
      style={{ width: size, height: size }}
    >
      <img src={enabled ? ARROWS.on : ARROWS.off} alt="" className={`h-full w-full ${dir === 'prev' ? '-scale-x-100' : ''}`} />
    </button>
  )
}

// Page dots on a rounded white pill: one per page, the current one orange, the others pale orange; click one to go
// to that page. pad: [vertical, horizontal] padding of the pill
function Dots({ count, index, onSelect, size, gap, pad }) {
  return (
    <div className="flex items-center rounded-full bg-white shadow-sm" style={{ gap, padding: `${pad[0]}px ${pad[1]}px` }}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={`Page ${i + 1}`}
          aria-current={i === index ? 'step' : undefined}
          className={`block shrink-0 rounded-full transition-colors ${i === index ? 'cursor-default bg-brand-orange' : 'cursor-pointer bg-brand-orange/30 hover:bg-brand-orange/60'}`}
          style={{ width: size, height: size }}
        />
      ))}
    </div>
  )
}

// "Learn more" popup: the client's slide design (projection screen, presenter, arrows), a carousel of the character's
// pages (see learnMorePages/).
// Arrows (or the keyboard's left / right keys, or a swipe on the screen) move between slides; an arrow is greyed out
// when there's no slide that way; the dots under the board go straight to a page. Below: the character's abbreviations
// and references (if it has them), then the site's footer decoration at the very end. The popup scrolls when that's taller than the screen.
// Closes with the close button or Escape.
export default function LearnMore({ character, onClose }) {
  const { pages, abbreviations, references } = learnMoreFor(character)
  const [{ desktop, s }, setLayout] = useState(measure)
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(null)
  const [closing, setClosing] = useState(false)
  const dialog = useRef(null)
  const closeBtn = useRef(null)
  const timer = useRef(null)
  const touchX = useRef(null)

  const hasPrev = index > 0
  const hasNext = index < pages.length - 1
  const go = (step) => {
    const to = index + step
    if (to < 0 || to >= pages.length) return
    setDir(step > 0 ? 'next' : 'prev')
    setIndex(to)
  }
  const goTo = (to) => {
    if (to === index) return
    setDir(to > index ? 'next' : 'prev')
    setIndex(to)
  }
  const close = () => {
    if (closing) return
    setClosing(true)
    timer.current = setTimeout(onClose, CLOSE_MS)
  }

  // Latest handlers for the key listener
  const keys = useRef({})
  keys.current = { go, close }

  useLayoutEffect(() => {
    const onResize = () => setLayout(measure())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') keys.current.close()
      if (e.key === 'ArrowLeft') keys.current.go(-1)
      if (e.key === 'ArrowRight') keys.current.go(1)
    }
    document.addEventListener('keydown', onKey)
    // Lock page scroll while open, and hide the page's scrollbar and the space kept for it (big screens always show
    // it, see index.css). The page behind is covered, so it re-flowing to the full width doesn't show.
    const root = document.documentElement
    const prevOverflow = document.body.style.overflow
    const prevRoot = { overflow: root.style.overflow, gutter: root.style.scrollbarGutter }
    document.body.style.overflow = 'hidden'
    root.style.overflow = 'hidden'
    root.style.scrollbarGutter = 'auto'
    closeBtn.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      root.style.overflow = prevRoot.overflow
      root.style.scrollbarGutter = prevRoot.gutter
      clearTimeout(timer.current)
    }
  }, [])

  // No word alone on a line anywhere in the popup (the page, the abbreviations, the references): again for each page,
  // and when the layout changes (phones show the text without the design's line breaks)
  useLayoutEffect(() => keepLastWordsTogether(dialog.current), [index, desktop])

  // Swipe left / right on the screen (touch)
  const swipe = {
    onTouchStart: (e) => (touchX.current = e.touches[0].clientX),
    onTouchEnd: (e) => {
      if (touchX.current == null) return
      const dx = e.changedTouches[0].clientX - touchX.current
      touchX.current = null
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
    },
  }

  const slide = <Slide key={index} Page={pages[index]} s={s} fixed={desktop} dir={dir} />
  const d = (n) => n * s

  return createPortal(
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label="Learn more"
      className={`motion-safe:animate-fade-in fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-page transition-opacity duration-200 ${closing ? 'opacity-0' : ''}`}
    >
      <button
        ref={closeBtn}
        type="button"
        onClick={close}
        aria-label="Close"
        className="fixed right-4 top-4 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-brand-orange text-white shadow-md transition hover:scale-105 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy lg:right-6 lg:top-6 lg:h-12 lg:w-12"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 lg:h-6 lg:w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <div className="flex min-h-full flex-col">
        {desktop ? (
          <>
            {/* The board's top 40px from the top of the screen */}
            <div className="flex justify-center" style={{ paddingTop: 40 + d(-BOARD_Y) }}>
              <div className="relative" style={{ width: d(STAGE.w), height: d(STAGE.h) }}>
                <div className="absolute" style={{ left: d(ARROW.prev), top: d(ARROW.y) }}>
                  <Arrow dir="prev" enabled={hasPrev} onClick={() => go(-1)} size={d(ARROW.size)} />
                </div>
                <div className="absolute" style={{ left: d(PROJECTOR_X), top: d(BOARD_Y) }} {...swipe}>
                  <Projector s={s} fixed>
                    {slide}
                  </Projector>
                </div>
                <img
                  src={LADY}
                  alt=""
                  className="absolute"
                  style={{ left: d(LADY_BOX.x), top: d(LADY_BOX.y), height: d(LADY_BOX.h) }}
                />
                <div className="absolute" style={{ left: d(ARROW.next), top: d(ARROW.y) }}>
                  <Arrow dir="next" enabled={hasNext} onClick={() => go(1)} size={d(ARROW.size)} />
                </div>
                <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: d(DOTS.x), top: d(DOTS.y) }}>
                  <Dots
                    count={pages.length}
                    index={index}
                    onSelect={goTo}
                    size={d(DOTS.size)}
                    gap={d(DOTS.gap)}
                    pad={DOTS.pad.map(d)}
                  />
                </div>
              </div>
            </div>
            {/* Abbreviations, then references: as wide as the board, just under the presenter's feet */}
            <div
              className="mx-auto"
              style={{ width: d(STAGE.w), margin: `${d(ABBR_TOP - STAGE.h)}px auto 0`, padding: `0 0 ${d(48)}px ${d(PROJECTOR_X)}px` }}
            >
              {abbreviations && (
                <Abbreviations items={abbreviations} style={{ width: d(1050) }} sizes={{ text: d(17), heading: d(20), gap: d(14) }} />
              )}
              {references && (
                <References items={references} style={{ width: d(1050) }} sizes={{ text: d(17), heading: d(20), gap: d(14) }} />
              )}
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-col items-center px-4 pt-20">
              <div {...swipe}>
                <Projector s={s}>{slide}</Projector>
              </div>
              <div className="mt-5 flex items-center gap-5">
                <Arrow dir="prev" enabled={hasPrev} onClick={() => go(-1)} size={44} />
                <Dots count={pages.length} index={index} onSelect={goTo} size={12} gap={10} pad={[8, 13]} />
                <Arrow dir="next" enabled={hasNext} onClick={() => go(1)} size={44} />
              </div>
            </div>
            <div className="mx-auto w-full px-4 pb-8 pt-5" style={{ maxWidth: 1050 * s + 32 }}>
              {abbreviations && <Abbreviations items={abbreviations} sizes={{ text: 13, heading: 15, gap: 10 }} />}
              {references && <References items={references} sizes={{ text: 13, heading: 15, gap: 10 }} />}
            </div>
          </>
        )}

        {/* The site's footer decoration, at the end of the popup */}
        <img src={images.bottomDecoration} alt="" className="pointer-events-none mt-auto block w-full" />
      </div>
    </div>,
    document.body,
  )
}
