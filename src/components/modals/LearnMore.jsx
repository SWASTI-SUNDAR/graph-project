import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { images } from '../../data/images'
import { slides } from '../../data/learnMore'
import { isDesktop } from '../flow/geometry'

const CLOSE_MS = 220
const ARROWS = { on: '/images/icons/enable_arrow_icon.png', off: '/images/icons/disable_arrow_icon.png' }
const LADY = '/images/characters/old_lady.svg'

// The presenter image is large (~1 MB): fetch it ahead, e.g. when the pointer reaches the Learn more button
export const preloadLearnMore = () => {
  new Image().src = LADY
}
const TEXT = '#15396c'

// Measured from the client's design, in its px. The stage runs from the left arrow to the right arrow, and from the
// top of the screen's roller to the bottom of its stand.
const STAGE = { w: 1476, h: 768 }
const ARROW = { size: 58, y: 345, prev: 0, next: 1418 }
const PROJECTOR_X = 131
// The presenter's image box (the figure itself, inside the image's margins, runs x 1169-1398, y 52-754)
const LADY_BOX = { x: 1153, y: -27.6, h: 858.8 }

// Big screens: the whole stage, as big as fits. Phones / tablets: just the screen, full width (decorations scaled
// to it), with readable text; arrows below it
const measure = () => {
  const w = window.innerWidth
  const h = window.innerHeight
  return isDesktop()
    ? { desktop: true, s: Math.min((w - 96) / STAGE.w, (h - 80) / STAGE.h) }
    : { desktop: false, s: Math.min((w - 32) / 1050, 0.6) }
}

// Projection screen (design px * s): roller with dark end caps at the top, dark frame round the white screen, bar
// with end caps at the bottom, stand with a ring. `fixed`: the design's screen height (big screens); otherwise the
// screen grows with its text.
function Projector({ s, fixed, children }) {
  const d = (n) => n * s
  const dark = '#231f20'
  const frame = '#2d2d2d'
  const lip = '#8e8e8e'
  const cap = (left, top, w, h, r) => (
    <span className="absolute z-10" style={{ left: d(left), top: d(top), width: d(w), height: d(h), borderRadius: d(r), background: dark }} />
  )
  return (
    <div className="relative isolate" style={{ width: d(1050) }}>
      {/* Roller */}
      <div className="relative" style={{ height: d(49) }}>
        <span className="absolute" style={{ left: d(21), top: d(2), width: d(1008), height: d(20), background: '#f4f4f4' }} />
        <span className="absolute" style={{ left: d(21), top: d(22), width: d(1008), height: d(27), background: '#cccccc' }} />
        <span
          className="absolute -z-10"
          style={{ left: d(23.6), top: d(49), width: d(1001.4), height: d(12), borderRadius: `0 0 ${d(9)}px ${d(9)}px`, background: lip }}
        />
        {cap(0, 0, 21, 62, 8)}
        {cap(1029, 0, 21, 62, 8)}
      </div>

      {/* Frame (top and sides) round the white screen */}
      <div
        // Text longer than the screen scrolls inside it
        className="relative overflow-y-auto overflow-x-hidden overscroll-contain bg-white"
        style={{
          marginLeft: d(30),
          width: d(988),
          height: fixed ? d(597) : undefined,
          borderStyle: 'solid',
          borderColor: frame,
          borderWidth: `${d(14)}px ${d(23)}px 0`,
        }}
      >
        {children}
      </div>

      {/* Bottom bar, stand */}
      <div className="relative" style={{ height: d(17 + 104.5) }}>
        <span
          className="absolute -z-10"
          style={{ left: d(23), top: d(-10), width: d(1002), height: d(10), borderRadius: `${d(9)}px ${d(9)}px 0 0`, background: lip }}
        />
        <span className="absolute" style={{ left: d(21), top: 0, width: d(1008), height: d(9), background: '#d6d4d4' }} />
        <span className="absolute" style={{ left: d(21), top: d(9), width: d(1008), height: d(8), background: '#acacac' }} />
        {cap(7, -11, 14, 28, 6)}
        {cap(1029, -11, 13, 28, 6)}
        <span className="absolute" style={{ left: d(529.5), top: d(17), width: d(7), height: d(73), background: frame }} />
        <svg className="absolute" style={{ left: d(515), top: d(85.5), width: d(36), height: d(36) }} viewBox="0 0 36 36" aria-hidden="true">
          <circle cx="18" cy="18" r="13.5" fill="#dddddd" stroke={frame} strokeWidth="9" />
        </svg>
      </div>
    </div>
  )
}

// Slide text: the design's sizes on big screens (design px * s), readable fixed sizes on phones / tablets.
// dir: which way the last change went, so the new slide comes in from that side.
function Slide({ slide, s, fixed, dir }) {
  const d = (n) => n * s
  const enter = dir === 'next' ? 'motion-safe:animate-slide-next' : dir === 'prev' ? 'motion-safe:animate-slide-prev' : ''
  return (
    <div
      className={`[&_p+p]:mt-[var(--gap)] [&_sup]:text-[0.6em] ${fixed ? 'slide-fixed' : ''} ${enter}`}
      style={{
        color: TEXT,
        '--gap': fixed ? `${d(28)}px` : '0.9em',
        '--s': s,
        ...(fixed
          ? { paddingTop: d(35.35), fontSize: d(24), lineHeight: `${d(28)}px` }
          : { padding: '18px 0 22px', fontSize: 15, lineHeight: 1.4 }),
      }}
    >
      {/* Title centred on the whole screen; the text below sits off-centre (more room on the right), as designed */}
      <h2
        className="text-center font-bold leading-none"
        style={fixed ? { fontSize: d(28), marginBottom: d(64.5) } : { fontSize: 18, lineHeight: 1.25, margin: '0 16px 14px' }}
      >
        {slide.title}
      </h2>
      <div style={fixed ? { padding: `0 ${d(45)}px 0 ${d(18)}px` } : { padding: '0 16px' }}>{slide.body}</div>
    </div>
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

// "Learn more" popup: the client's slide design (projection screen, presenter, arrows), a carousel of `slides`.
// Arrows (or the keyboard's left / right keys, or a swipe on the screen) move between slides; an arrow is greyed out
// when there's no slide that way. Closes with the close button or Escape.
export default function LearnMore({ onClose }) {
  const [{ desktop, s }, setLayout] = useState(measure)
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(null)
  const [closing, setClosing] = useState(false)
  const closeBtn = useRef(null)
  const timer = useRef(null)
  const touchX = useRef(null)

  const hasPrev = index > 0
  const hasNext = index < slides.length - 1
  const go = (step) => {
    const to = index + step
    if (to < 0 || to >= slides.length) return
    setDir(step > 0 ? 'next' : 'prev')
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
    // Lock page scroll while open
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      clearTimeout(timer.current)
    }
  }, [])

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

  const slide = <Slide key={index} slide={slides[index]} s={s} fixed={desktop} dir={dir} />
  const d = (n) => n * s

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Learn more"
      className={`motion-safe:animate-fade-in fixed inset-0 z-50 overflow-y-auto bg-page transition-opacity duration-200 ${closing ? 'opacity-0' : ''}`}
    >
      {desktop && <img src={images.bottomDecoration} alt="" className="pointer-events-none fixed bottom-0 left-0 w-full" />}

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

      {desktop ? (
        <div className="relative flex min-h-full items-center justify-center">
          <div className="relative" style={{ width: d(STAGE.w), height: d(STAGE.h) }}>
            <div className="absolute" style={{ left: d(ARROW.prev), top: d(ARROW.y) }}>
              <Arrow dir="prev" enabled={hasPrev} onClick={() => go(-1)} size={d(ARROW.size)} />
            </div>
            <div className="absolute" style={{ left: d(PROJECTOR_X), top: 0 }} {...swipe}>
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
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center px-4 pb-10 pt-20">
          <div {...swipe}>
            <Projector s={s}>{slide}</Projector>
          </div>
          <div className="mt-5 flex gap-6">
            <Arrow dir="prev" enabled={hasPrev} onClick={() => go(-1)} size={48} />
            <Arrow dir="next" enabled={hasNext} onClick={() => go(1)} size={48} />
          </div>
        </div>
      )}
    </div>,
    document.body,
  )
}
