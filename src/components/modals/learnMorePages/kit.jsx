import { createContext, useContext } from 'react'

// Shared pieces for the Learn more pages (Page1, Page2, ...).
// Big screens show a page in design px (the white screen is 943 wide) times the popup's scale `s`; use d(n).
// Phones / tablets (fixed = false) show a simple readable layout instead.

export const TEXT = '#15396c'
export const ORANGE = '#e6863c'
export const PEACH = '#f7e4d8'

// One layout for every page (design px): the title's capitals at TITLE_TOP, the first line of the page's content
// at CONTENT_TOP (its capitals), body text BODY.size on BODY.line, text BODY.left in from the screen's left edge
export const TITLE_TOP = 38
export const CONTENT_TOP = 96
export const BODY = { size: 24, line: 28.8, left: 18 }

// Arial: how far below the top of a line its capitals start, for a font size on a line height
export const capOffset = (size, line) => (line - 1.117 * size) / 2 + (0.905 - 0.716) * size
// Bottom of the title's line box (design px)
export const TITLE_BOTTOM = TITLE_TOP - capOffset(28, 28) + 28
// Where a block of body text starts so its first line's capitals are at CONTENT_TOP (design px)
export const CONTENT_START = CONTENT_TOP - capOffset(BODY.size, BODY.line)

export const SlideContext = createContext({ s: 1, fixed: true })

export function useSlide() {
  const { s, fixed } = useContext(SlideContext)
  return { s, fixed, d: (n) => n * s }
}

// Page title, centred on the whole screen: 28 design px bold, its capitals at TITLE_TOP
export function Title({ children }) {
  const { d, fixed } = useSlide()
  return (
    <h2
      className="text-center font-bold leading-none"
      style={fixed ? { fontSize: d(28), paddingTop: d(TITLE_TOP - capOffset(28, 28)) } : { fontSize: 18, lineHeight: 1.25, padding: '18px 16px 0' }}
    >
      {children}
    </h2>
  )
}

// Body text under the title (big screens: its first line's capitals at CONTENT_TOP). `right`: design px kept free on
// the right. Paragraphs are one line apart.
export function Body({ children, right = 0, className = '' }) {
  const { d, fixed } = useSlide()
  return (
    <div
      className={`[&_p+p]:mt-[var(--gap)] ${className}`}
      style={
        fixed
          ? {
              '--gap': `${d(BODY.line)}px`,
              margin: `${d(CONTENT_START - TITLE_BOTTOM)}px ${d(right)}px 0 ${d(BODY.left)}px`,
              fontSize: d(BODY.size),
              lineHeight: `${d(BODY.line)}px`,
            }
          : { '--gap': '0.9em', padding: '14px 16px 0', fontSize: 15, lineHeight: 1.4 }
      }
    >
      {children}
    </div>
  )
}

// A line break of the design: big screens only (phones just wrap). Put a space before it: "end of line <Br />next"
export function Br() {
  return useSlide().fixed ? <br /> : null
}

// Footnote / reference number
export function Sup({ children, style }) {
  return (
    <sup className="text-[0.6em]" style={style}>
      {children}
    </sup>
  )
}

// Bullet points beside a letter list (pages 3, 4). Big screens: from `x` design px, the first line's capitals at
// CONTENT_TOP, lines broken as designed (<Br />). Phones: a plain list under the letters.
export function Bullets({ items, x = 374.85 }) {
  const { d, fixed } = useSlide()
  if (!fixed) {
    return (
      <ul className="mt-4 list-disc space-y-1.5 pl-5">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    )
  }
  return (
    <ul className="absolute" style={{ left: d(x), top: d(CONTENT_START), fontSize: d(BODY.size), lineHeight: `${d(BODY.line)}px` }}>
      {items.map((item, i) => (
        <li key={i} className="relative whitespace-nowrap" style={{ paddingLeft: d(34.32) }}>
          <span className="absolute" style={{ left: d(-1.4) }} aria-hidden="true">
            •
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}

// Letter list on the left with bullet points beside it (pages 3, 4); phones: letters, then the bullets
export function LettersAndBullets({ rows, bullets }) {
  const { fixed } = useSlide()
  if (!fixed) {
    return (
      <div style={{ padding: '14px 16px 22px', fontSize: 15, lineHeight: 1.4 }}>
        <LetterList rows={rows} />
        <Bullets items={bullets} />
      </div>
    )
  }
  return (
    <>
      <LetterList rows={rows} x={22.58} />
      <Bullets items={bullets} />
    </>
  )
}

// Letter rows (PALM, COEIN), the same on every page: boxes ROW.h high, ROW.gap apart (design px)
export const ROW = { h: 46, gap: 3 }
// The rows of a letter list, the first box's top at `top` (design px)
export const stack = (items, top) => items.map((item, i) => ({ ...item, top: top + i * (ROW.h + ROW.gap), h: ROW.h }))

// Letter list (PALM, COEIN): each letter, orange and bold, in a peach box, the rest of the word beside it on the
// same baseline (so it reads as one word), the pair centred on the box.
// Big screens: rows from stack(), boxes `x` design px from the screen's left. Phones: a plain list.
export function LetterList({ rows, x = 0 }) {
  const { d, fixed } = useSlide()
  const size = fixed
    ? { box: d(46.97), letter: d(34), word: d(27.3), space: d(13.55) }
    : { box: 36, h: 40, letter: 22, word: 17, space: 12 }

  const pair = ({ letter, rest }) => (
    <>
      <span className="absolute left-0 top-0 h-full" style={{ width: size.box, background: PEACH }} aria-hidden="true" />
      <span className="relative flex items-baseline leading-none">
        <span className="text-center font-bold" style={{ width: size.box, fontSize: size.letter, color: ORANGE }}>
          {letter}
        </span>
        <span className="whitespace-nowrap" style={{ marginLeft: size.space, fontSize: size.word }}>
          {rest}
        </span>
      </span>
    </>
  )

  if (!fixed) {
    return (
      <div className="flex flex-col gap-[3px]">
        {rows.map((row) => (
          <div key={row.letter} className="relative flex items-center" style={{ height: size.h }}>
            {pair(row)}
          </div>
        ))}
      </div>
    )
  }
  return rows.map((row) => (
    <div key={row.letter} className="absolute flex items-center" style={{ left: d(x), top: d(row.top), height: d(row.h) }}>
      {pair(row)}
    </div>
  ))
}
