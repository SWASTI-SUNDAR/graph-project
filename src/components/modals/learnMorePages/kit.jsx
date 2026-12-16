import { createContext, useContext } from 'react'

// Shared pieces for the Learn more pages (Page1, Page2, ...).
// Big screens show a page exactly as designed: sizes and positions in design px (the white screen is 943 wide),
// times the popup's scale `s`; use d(n). Phones / tablets (fixed = false) show a simple readable layout instead.

export const TEXT = '#15396c'
export const ORANGE = '#e6863c'
export const PEACH = '#f7e4d8'

export const SlideContext = createContext({ s: 1, fixed: true })

export function useSlide() {
  const { s, fixed } = useContext(SlideContext)
  return { s, fixed, d: (n) => n * s }
}

// Page title, centred on the whole screen: 28 design px bold, its capitals' top `capTop` design px below the top
// of the screen (line-height 1: Arial's capitals start 0.1305em below the line's top)
export function Title({ children, capTop = 39 }) {
  const { d, fixed } = useSlide()
  return (
    <h2
      className="text-center font-bold leading-none"
      style={fixed ? { fontSize: d(28), paddingTop: d(capTop - 0.1305 * 28) } : { fontSize: 18, lineHeight: 1.25, padding: '18px 16px 0' }}
    >
      {children}
    </h2>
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

// Rows of `n` boxes `h` high, `gap` apart, the first at `top` (design px)
export const stack = (items, top, h, gap) => items.map((item, i) => ({ ...item, top: top + i * (h + gap), h }))

// Letter list (PALM, COEIN): each letter, orange and bold, in a peach box, the rest of the word beside it.
// Big screens: rows = [{ letter, rest, top, h }] in design px, boxes `x` from the screen's left; the letter's capitals
// `capTop` below the box's top, the word centred on the box. Phones: a plain list.
export function LetterList({ rows, x = 0, capTop = 11.74 }) {
  const { d, fixed } = useSlide()
  if (!fixed) {
    return (
      <div className="flex flex-col gap-[3px]">
        {rows.map(({ letter, rest }) => (
          <div key={letter} className="flex items-center gap-3">
            <span className="grid h-10 w-9 shrink-0 place-items-center text-[22px] font-bold" style={{ background: PEACH, color: ORANGE }}>
              {letter}
            </span>
            <span className="text-[17px]">{rest}</span>
          </div>
        ))}
      </div>
    )
  }
  return rows.map(({ letter, rest, top, h }) => (
    <div key={letter} className="absolute flex items-center" style={{ left: d(x), top: d(top), height: d(h) }}>
      <span
        className="absolute left-0 top-0 h-full text-center font-bold leading-none"
        style={{ width: d(46.97), paddingTop: d(capTop - 0.1305 * 34), fontSize: d(34), background: PEACH, color: ORANGE }}
      >
        {letter}
      </span>
      <span className="whitespace-nowrap leading-none" style={{ marginLeft: d(60.52), fontSize: d(27.3) }}>
        {rest}
      </span>
    </div>
  ))
}
