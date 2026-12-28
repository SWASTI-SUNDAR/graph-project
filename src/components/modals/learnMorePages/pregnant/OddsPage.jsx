import { Br, Sup, Title, capOffset, useSlide } from '../kit'
import { Footnote } from './parts'

// Pregnant individuals, pages 2 and 4 (Why does ID matter in pregnancy?): a bold lead-in, grey cards (the odds, an
// icon from /images/icons, the outcome) in rows, and a footnote (a little higher than designed, so it fits the screen).
// Design px; each page gives its own measures (`layout`), as its design differs a little. Inside a card everything is a
// share of its width (cqw), so a card keeps the design's look at any size (phones too).

const ICON = '#26aec0' // the icon files' teal, for the parts drawn here
const LEAD = { size: 20.6 }
const VALUE = { size: 29.5 }
const OUTCOME = { size: 20 }

// Parts of icons the exported files lack, drawn over the picture: view is the picture's size in the design image (px)
// that the drawing is in; it covers the card's `over` box ([left, top, width], design px).
const FACES = {
  // the clock inside the calendar
  calendarClock: {
    view: [51, 52],
    draw: (
      <g fill="none" stroke={ICON} strokeWidth="2.2">
        <circle cx="26.5" cy="35.5" r="10.9" />
        <path d="M26.5 28.5V35H32" />
      </g>
    ),
  },
  // the clock's face inside its arrow: a ring, the four ticks, three hands
  clockFace: {
    view: [66, 66],
    draw: (
      <g fill="none" stroke={ICON}>
        <circle cx="33" cy="32.75" r="24.3" strokeWidth="2.2" />
        <path d="M33 12.5V17M33 48.5V53M12.75 32.75H17.25M48.75 32.75H53.25" strokeWidth="2.2" />
        <path d="M33 32.75L27 16" strokeWidth="2.2" />
        <path d="M33 32.75L46.2 26.4" strokeWidth="2.6" />
        <path d="M33 32.75L19.5 41.5" strokeWidth="1.4" />
        <circle cx="33" cy="32.75" r="1.6" fill={ICON} stroke="none" />
      </g>
    ),
  },
  // the monitor's heart, the bar and button under the screen, its stand, and the circled plus
  monitorParts: {
    view: [77, 62],
    draw: (
      <g fill="none" stroke={ICON}>
        <path
          d="M32.5 13C30.5 9.2 22.5 9.2 22.5 15.5C22.5 21.5 28 25.5 32.5 29.8C37 25.5 42.5 21.5 42.5 15.5C42.5 9.2 34.5 9.2 32.5 13Z"
          strokeWidth="2.6"
        />
        <rect x="0" y="38" width="65" height="3" fill={ICON} stroke="none" />
        <circle cx="32.5" cy="44" r="2.5" strokeWidth="2" />
        <path d="M24.4 56L25.4 51.2H38.6L39.6 56" strokeWidth="2.2" />
        <rect x="20.5" y="57" width="24" height="4" strokeWidth="2.2" />
        <circle cx="66.5" cy="20" r="9.4" strokeWidth="2.5" />
        <path d="M66.5 14V26M60.5 20H72.5" strokeWidth="2.2" />
      </g>
    ),
  },
}

function Card({ card, layout, style }) {
  const { w, h, pad, value: valueTop, outcome, line } = layout.card
  const { value, size = VALUE.size, lines, src, art, file, face, over } = card
  const cq = (n) => `${(n / w) * 100}cqw` // design px in the card, as a share of its width
  const [x, y, aw] = art
  const [fileW, fx, fy, fw] = file
  const k = aw / fw // design px per image px
  const top = outcome + (2 - lines.length) * line // a one-line outcome is on the second line
  return (
    <div className="@container relative bg-[#e6e7e8]" style={{ aspectRatio: `${w} / ${h}`, ...style }}>
      <img
        src={src}
        alt=""
        className="absolute max-w-none"
        style={{ left: cq(x - fx * k), top: cq(y - fy * k), width: cq(fileW * k) }}
      />
      {face && (
        <svg
          className="absolute overflow-visible"
          viewBox={`0 0 ${FACES[face].view.join(' ')}`}
          style={{
            left: cq(over[0]),
            top: cq(over[1]),
            width: cq(over[2]),
            height: cq((over[2] * FACES[face].view[1]) / FACES[face].view[0]),
          }}
          aria-hidden="true"
        >
          {FACES[face].draw}
        </svg>
      )}
      <p
        className="absolute font-bold whitespace-nowrap"
        style={{ left: cq(pad), top: cq(valueTop - capOffset(size, size)), fontSize: cq(size), lineHeight: 1 }}
      >
        {value}
      </p>
      <p
        className="absolute whitespace-nowrap"
        style={{
          left: cq(pad),
          top: cq(top - capOffset(OUTCOME.size, line)),
          fontSize: cq(OUTCOME.size),
          lineHeight: cq(line),
        }}
      >
        {lines.map((text, i) => (
          <span key={i}>
            {i > 0 && <br />}
            {text}
          </span>
        ))}
      </p>
    </div>
  )
}

// sub: the title's second line. layout: lead { top (its first line's capitals), line, shift (its centre, right of the
// screen's) }; card { w, h, pad (the text's left), value (the odds' capitals), outcome (a two-line outcome's first
// line's capitals), line }; rows [{ top, h, lefts }] (one left per card). cards: { value, size?, lines, src, art,
// file, face?, over? } (art: where the icon's picture is drawn in the card [left, top, width]; file: the image's width,
// and where the picture is in it [left, top, width] (px), so its transparent margins don't count; face: a FACES drawing,
// over its `over` box).
export default function OddsPage({ sub, layout, cards }) {
  const { d, fixed } = useSlide()
  const { lead, rows } = layout
  const lines = (
    <>
      In a meta-analysis of 117 studies, anemia <Br />
      (any cause) was associated with higher odds of<Sup>*,2</Sup>
    </>
  )
  let next = 0
  return (
    <>
      <Title sub={sub}>Why does ID matter in pregnancy?</Title>
      {fixed ? (
        <>
          <p
            className="absolute right-0 text-center font-bold"
            style={{
              left: d(2 * lead.shift),
              top: d(lead.top - capOffset(LEAD.size, lead.line)),
              fontSize: d(LEAD.size),
              lineHeight: `${d(lead.line)}px`,
            }}
          >
            {lines}
          </p>
          {rows.map((row) =>
            row.lefts.map((left) => {
              const i = next++
              return (
                <Card
                  key={i}
                  card={cards[i]}
                  layout={layout}
                  style={{
                    position: 'absolute',
                    left: d(left),
                    top: d(row.top),
                    width: d(layout.card.w),
                    height: d(row.h),
                    aspectRatio: 'auto',
                  }}
                />
              )
            }),
          )}
        </>
      ) : (
        <>
          <p className="px-4 pt-4 text-center text-[15px] leading-[1.4] font-bold">{lines}</p>
          <div className="flex flex-wrap justify-center gap-2.5 px-4 pt-4">
            {cards.map((card, i) => (
              <Card
                key={i}
                card={card}
                layout={layout}
                style={{ width: 'calc(50% - 5px)', maxWidth: layout.card.w * 1.4 }}
              />
            ))}
          </div>
        </>
      )}
      <Footnote left={21.7} top={500}>
        *Anemia definitions varied between studies; iron status not reported. Selected significant outcomes shown.
        Studies included were <Br />
        observational. Some estimates are based on a small number of studies, and results varied considerably between
        studies.
      </Footnote>
    </>
  )
}
