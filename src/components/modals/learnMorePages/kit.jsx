import { createContext, useContext } from 'react'

// Shared pieces for the Learn more pages (Page1, Page2, ...).
// Big screens show a page in design px (the white screen is 943 wide) times the popup's scale `s`; use d(n).
// Phones / tablets (fixed = false) show a simple readable layout instead.

export const TEXT = '#15396c'
export const ORANGE = '#e6863c'
export const PEACH = '#f7e4d8'
export const TEAL = '#55abbd'
export const GREY = '#e6e7e8'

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

// Page title, centred on the whole screen: 28 design px bold, its capitals at TITLE_TOP. `sub`: a second line under
// it, not bold, its capitals SUB_TOP (big screens: it takes no room, so the content below stays where it is)
const SUB_TOP = 70.2
export function Title({ sub, children }) {
  const { d, fixed } = useSlide()
  return (
    <h2
      className="text-center font-bold leading-none"
      style={
        fixed
          ? { fontSize: d(28), paddingTop: d(TITLE_TOP - capOffset(28, 28)) }
          : { fontSize: 18, lineHeight: 1.25, padding: '18px 16px 0' }
      }
    >
      {children}
      {sub && (
        <span
          className="block font-normal"
          style={
            fixed
              ? { height: 0, marginTop: d(SUB_TOP - TITLE_BOTTOM - capOffset(28, 28)), lineHeight: `${d(28)}px` }
              : undefined
          }
        >
          {sub}
        </span>
      )}
    </h2>
  )
}

// Body text under the title (big screens: its first line's capitals at CONTENT_TOP, or `top`). `left`: design px in
// from the screen's left edge; `right`: kept free on the right. Paragraphs (and a paragraph after a List) are one line
// apart, or `gap` design px. `scale`: text (and gap) this much smaller, for a page with more on it than fits the screen
// (its first line stays at CONTENT_TOP).
export function Body({
  children,
  top = CONTENT_TOP,
  left = BODY.left,
  right = 0,
  gap = BODY.line,
  scale = 1,
  className = '',
}) {
  const { d, fixed } = useSlide()
  const size = BODY.size * scale
  const line = BODY.line * scale
  return (
    <div
      className={`[&_p+p]:mt-(--gap) [&_ul+p]:mt-(--gap) ${className}`}
      style={
        fixed
          ? {
              '--gap': `${d(gap * scale)}px`,
              margin: `${d(top - capOffset(size, line) - TITLE_BOTTOM)}px ${d(right)}px 0 ${d(left)}px`,
              fontSize: d(size),
              lineHeight: `${d(line)}px`,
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
    <ul
      className="absolute"
      style={{ left: d(x), top: d(CONTENT_START), fontSize: d(BODY.size), lineHeight: `${d(BODY.line)}px` }}
    >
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

// Bullet points inside Body text, straight under a paragraph, on the body's lines (pages 6 on). Lines broken as
// designed (<Br />); a wrapped line lines up with its text. An item is its text, or [text, [sub items]] for "o"
// points under it. Big screens: the design's indents (design px): an item's text LIST.text in from the body text,
// a sub item's LIST.sub further in; each marker LIST.dot / LIST.ring before its text.
// size / subSize: { size, line } (design px) for smaller text than the body's, for the items / the sub items.
const LIST = { text: 73.8, sub: 57.5, dot: 35.72, ring: 34, ringSize: 8.3, ringLine: 1.3 }
export function List({ items, size, subSize }) {
  const { d, fixed } = useSlide()
  const split = (item) => (Array.isArray(item) ? item : [item, null])
  const font = (t) =>
    t && (fixed ? { fontSize: d(t.size), lineHeight: `${d(t.line)}px` } : { fontSize: `${t.size / BODY.size}em` })

  if (!fixed) {
    return (
      <ul className="list-disc pl-5">
        {items.map((item, i) => {
          const [text, sub] = split(item)
          return (
            <li key={i} style={font(size)}>
              {text}
              {sub && (
                <ul
                  className="list-[circle] pl-5"
                  style={font(subSize && { size: (subSize.size / (size?.size ?? BODY.size)) * BODY.size })}
                >
                  {sub.map((s, j) => (
                    <li key={j}>{s}</li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
    )
  }

  // "•" (as on pages 3, 4) or a small ring sitting on the line's baseline, as big as the sub item's text
  const ring = (LIST.ringSize * ((subSize ?? size)?.size ?? BODY.size)) / BODY.size
  const marker = (sub) => (
    <span
      className="absolute"
      style={{ left: d(sub ? LIST.sub - LIST.ring : LIST.text - LIST.dot) }}
      aria-hidden="true"
    >
      {sub ? (
        <span
          className="inline-block rounded-full"
          style={{
            width: d(ring),
            height: d(ring),
            border: `${Math.max(1, d(LIST.ringLine))}px solid currentColor`,
          }}
        />
      ) : (
        '•'
      )}
    </span>
  )
  return (
    <ul>
      {items.map((item, i) => {
        const [text, sub] = split(item)
        return (
          <li key={i} className="relative" style={{ paddingLeft: d(LIST.text), ...font(size) }}>
            {marker(false)}
            {text}
            {sub && (
              <ul>
                {sub.map((s, j) => (
                  <li key={j} className="relative" style={{ paddingLeft: d(LIST.sub), ...font(subSize) }}>
                    {marker(true)}
                    {s}
                  </li>
                ))}
              </ul>
            )}
          </li>
        )
      })}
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
      <span
        className="absolute left-0 top-0 h-full"
        style={{ width: size.box, background: PEACH }}
        aria-hidden="true"
      />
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
    <div
      key={row.letter}
      className="absolute flex items-center"
      style={{ left: d(x), top: d(row.top), height: d(row.h) }}
    >
      {pair(row)}
    </div>
  ))
}

// Everything under the title drawn `by` times its design size (big screens), for a page with more on it than fits
// the screen; a Body's first line still at CONTENT_TOP. Phones lay the page out at its normal size.
export function Scaled({ by, children }) {
  const { s, fixed } = useSlide()
  if (!fixed) return children
  return (
    <SlideContext.Provider value={{ s: s * by, fixed }}>
      <div style={{ paddingTop: s * (1 - by) * (CONTENT_START - TITLE_BOTTOM) }}>{children}</div>
    </SlideContext.Provider>
  )
}

// Grey panel (the children's pages). Big screens: w x h design px; phones: full width, as tall as its text.
export function Panel({ w, h, className = '', style, children }) {
  const { d, fixed } = useSlide()
  return (
    <div
      className={`flex flex-col ${className}`}
      style={{ background: GREY, ...(fixed ? { width: d(w), height: d(h) } : { padding: '10px 12px' }), ...style }}
    >
      {children}
    </div>
  )
}

// Footnotes under a page's text (the children's pages): small text, `top` design px under what's above, a little
// left of the body text as designed. Phones: small text under the rest.
export function Notes({ top = 14, className = '', children }) {
  const { d, fixed } = useSlide()
  return (
    <div
      className={className}
      style={
        fixed
          ? { marginTop: d(top), marginLeft: d(-6), fontSize: d(16.4), lineHeight: `${d(20.4)}px` }
          : { marginTop: 14, fontSize: 12, lineHeight: 1.4 }
      }
    >
      {children}
    </div>
  )
}

// Grey panel with a teal bold heading over centred text (the children's pages). Design px: head / text: { size, line },
// top: space above the heading, gap: between heading and text; middle: the text centred in the space under the heading.
export function TitledPanel({ w, h, heading, head, text, top = 8, gap = 16, middle = false, children }) {
  const { d, fixed } = useSlide()
  const font = (t, phone) =>
    fixed ? { fontSize: d(t.size), lineHeight: `${d(t.line)}px` } : { fontSize: phone, lineHeight: 1.35 }
  return (
    <Panel w={w} h={h} className="text-center" style={fixed ? { paddingTop: d(top) } : undefined}>
      <h3 className="font-bold" style={{ color: TEAL, ...font(head, 17) }}>
        {heading}
      </h3>
      <div
        className={middle && fixed ? 'flex flex-1 flex-col justify-center' : ''}
        style={{ marginTop: fixed ? (middle ? 0 : d(gap)) : 6 }}
      >
        <p style={font(text, 14)}>{children}</p>
      </div>
    </Panel>
  )
}
