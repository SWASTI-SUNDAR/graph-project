import { Fragment } from 'react'
import { ORANGE, TEXT, TITLE_BOTTOM, Title, capOffset, useSlide } from '../kit'

// Shared pieces for the pregnant individuals' Learn more pages. Design px.

const GREY_TEXT = '#7f7f7f'
const BOX_GREY = '#e6e7e8'
const BOX_EDGE = '#bfbfbf'

// "Identifying ID" pages: the title, then the four stages in a row, the page's own stage filled in. Each line between
// two stages ends in a dot on the next stage's edge, a bigger one with a grey ring when that stage is the page's.
const STAGES = [
  'Before pregnancy',
  <>
    At the first
    <br />
    prenatal visit: risk
  </>,
  'During pregnancy',
  'After pregnancy',
]
const STAGE = { left: 31.4, top: 75.9, w: 196.5, h: 48.6, pitch: 229.6, edge: 3, size: 18.7, line: 22.6 }
const LINK = { thick: 2.5, dot: 10.2, ringed: 12.8, ring: 3.1, ringColor: '#d9d9d9' }

export function IdentifyingHeader({ active }) {
  const { d, fixed } = useSlide()
  const dot = (i) => (i === active ? LINK.ringed : LINK.dot)
  const box = (i) => {
    const on = i === active
    return {
      background: on ? TEXT : BOX_GREY,
      color: on ? 'white' : GREY_TEXT,
      fontWeight: on ? 700 : 400,
      border: on ? undefined : `${fixed ? d(STAGE.edge) : 2}px solid ${BOX_EDGE}`,
    }
  }
  return (
    <>
      <Title>Identifying ID</Title>
      {fixed ? (
        <div className="absolute" style={{ left: d(STAGE.left), top: d(STAGE.top), fontSize: d(STAGE.size) }}>
          {STAGES.map((stage, i) => (
            <Fragment key={i}>
              {i > 0 && (
                <>
                  {/* The line from the stage before, and its dot on this stage's edge */}
                  <span
                    className="absolute"
                    style={{
                      left: d((i - 1) * STAGE.pitch + STAGE.w),
                      top: d(STAGE.h / 2 - LINK.thick / 2),
                      width: d(STAGE.pitch - STAGE.w),
                      height: d(LINK.thick),
                      background: TEXT,
                    }}
                  />
                  <span
                    className="absolute z-10 rounded-full"
                    style={{
                      left: d(i * STAGE.pitch - dot(i) / 2),
                      top: d(STAGE.h / 2 - dot(i) / 2),
                      width: d(dot(i)),
                      height: d(dot(i)),
                      background: TEXT,
                      border: i === active ? `${d(LINK.ring)}px solid ${LINK.ringColor}` : undefined,
                    }}
                  />
                </>
              )}
              <div
                className="absolute box-border flex items-center justify-center text-center"
                style={{
                  left: d(i * STAGE.pitch),
                  width: d(STAGE.w),
                  height: d(STAGE.h),
                  lineHeight: `${d(STAGE.line)}px`,
                  ...box(i),
                }}
              >
                <span>{stage}</span>
              </div>
            </Fragment>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-1.5 px-4 pt-3 text-center text-[12px] leading-tight">
          {STAGES.map((stage, i) => (
            <div key={i} className="box-border flex items-center justify-center px-1 py-1.5" style={box(i)}>
              <span>{stage}</span>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
// A closed smooth curve through points (Catmull-Rom, as cubic Béziers), for an SVG path
function curve(points) {
  const n = points.length
  const f = (v) => +v.toFixed(1)
  let path = `M${points[0][0]} ${points[0][1]}`
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [points[(i - 1 + n) % n], points[i], points[(i + 1) % n], points[(i + 2) % n]]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    path += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${p2[0]} ${p2[1]}`
  }
  return `${path}Z`
}

// Text inside a hand-drawn orange outline (traced from the design: `outline` is its points, in design px inside its
// box of w × h). Big screens: the box at left, top; the text centred, its first line's capitals `text` px down.
// Phones: a box as wide as the screen, the outline stretched round the text.
export function Callout({ left, top, w, h, outline, text, size = 24, line = 28.8, children }) {
  const { d, fixed } = useSlide()
  const svg = (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d={curve(outline)}
        fill="none"
        stroke={ORANGE}
        strokeWidth={fixed ? d(2.2) : 1.5}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
  if (!fixed) {
    return (
      <div className="relative mx-4 mt-4 px-5 py-4 text-center text-[15px] leading-[1.4]">
        {svg}
        <p className="relative">{children}</p>
      </div>
    )
  }
  return (
    <div className="absolute" style={{ left: d(left), top: d(top), width: d(w), height: d(h) }}>
      {svg}
      <p
        className="relative text-center"
        style={{ paddingTop: d(text - capOffset(size, line)), fontSize: d(size), lineHeight: `${d(line)}px` }}
      >
        {children}
      </p>
    </div>
  )
}

// A footnote. Big screens: its first line's capitals at `top`, `left` in (design px; under the title, anywhere on the
// screen). Phones: under the page's content.
export function Footnote({ left, top, size = 15.5, line = 17.5, children }) {
  const { d, fixed } = useSlide()
  if (!fixed) return <p className="px-4 pt-4 pb-[22px] text-[12px] leading-[1.4]">{children}</p>
  return (
    <p
      className="absolute"
      style={{
        left: d(left),
        top: d(top - capOffset(size, line)),
        fontSize: d(size),
        lineHeight: `${d(line)}px`,
      }}
    >
      {children}
    </p>
  )
}

// Text further down the page, under a figure or a callout. Big screens: put a Body (with its `top`) in it; phones: in
// the page's flow.
export function Below({ children }) {
  const { d, fixed } = useSlide()
  if (!fixed) return children
  return (
    <div className="absolute inset-x-0" style={{ top: d(TITLE_BOTTOM) }}>
      {children}
    </div>
  )
}

// A chart drawn in design px in a w × h box: big screens, at left, top on the screen; phones, as wide as the screen,
// everything in it a share of its width. children(u): u(n) is n design px inside the box (as a CSS length).
export function Figure({ w, h, left, top, children }) {
  const { d, fixed } = useSlide()
  const u = (n) => `${(n / w) * 100}cqw`
  return (
    <div
      className={`@container ${fixed ? 'absolute' : 'relative mx-4 mt-4'}`}
      style={fixed ? { left: d(left), top: d(top), width: d(w), height: d(h) } : { aspectRatio: `${w} / ${h}` }}
    >
      {children(u)}
    </div>
  )
}

// Text in a Figure: its first line's capitals at y, from x (or centred on x, or ending at x), size on line (design px)
export function Label({ u, x, y, size = 18.7, line, align = 'left', bold, color, children }) {
  const l = line ?? size * 1.2
  const place = {
    left: { left: u(x) },
    center: { left: u(x), transform: 'translateX(-50%)' },
    right: { right: `calc(100% - ${u(x)})` },
  }[align]
  return (
    <p
      className={`absolute whitespace-nowrap ${bold ? 'font-bold' : ''}`}
      style={{
        top: u(y - capOffset(size, l)),
        fontSize: u(size),
        lineHeight: u(l),
        textAlign: align,
        color,
        ...place,
      }}
    >
      {children}
    </p>
  )
}
