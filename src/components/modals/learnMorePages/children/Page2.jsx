import { Sup, TITLE_BOTTOM, Title, capOffset, useSlide } from '../kit'

// Children, page 2: Risk factors for ID or IDA in infants and children: eight grey cards (an icon from /images/icons
// over its label) in two rows, and a footnote. Design px. Inside a card everything is a share of its width (cqw), so a
// card keeps the design's look at any size (the cards on phones too, just smaller).
const CARD = { w: 185, h: 170 }
const GAPS = [21.4, 29.4, 21.4] // between the cards of a row (the middle gap is wider)
const ROW_GAP = 16.7
const TOP = 119 // the cards' top
const LABEL = { size: 16.9, line: 20.6 }
const NOTE_TOP = 506 // the footnote's line top

// lines: the label's lines; top: its first line's capitals, from the card's top.
// art: where the icon's picture is drawn in the card [left, top, width]; file: the image's width, and where the picture
// is in it [left, top, width] (px), so its transparent margins don't count.
const CARDS = [
  {
    lines: ['Low birth weight'],
    top: 142.1,
    src: '/images/icons/lowbirth.png',
    art: [41.3, 28.6, 91.3],
    file: [106, 0, 0, 106],
  },
  {
    lines: ['Early cord clamping'],
    top: 142.1,
    src: '/images/icons/earlycord.png',
    art: [44.4, 12.7, 84.1],
    file: [132, 17, 2, 99],
  },
  {
    lines: ['Male sex'],
    top: 142.1,
    src: '/images/icons/malesex.png',
    art: [51.6, 23.8, 84.1],
    file: [144, 23, 23, 98],
  },
  {
    lines: ['Low socioeconomic', 'or immigrant status'],
    top: 131,
    src: '/images/icons/lowsocieconomic.png',
    art: [45.2, 16.7, 88.1],
    file: [106, 2, 2, 103],
  },
  {
    lines: ['Prolonged exclusive', 'breastfeeding', '>6 months'],
    top: 110.3,
    src: '/images/icons/prolonged.png',
    art: [49.2, 5.6, 91.3],
    file: [106, 0, 1, 106],
  },
  {
    lines: [
      'High milk intake* or',
      'early introduction of',
      <>
        cow’s milk<Sup>†</Sup>
      </>,
    ],
    top: 111.1,
    src: '/images/icons/highmilk.png',
    art: [59.5, 10.3, 66.7],
    file: [108, 15, 6, 77],
  },
  {
    lines: ['Low intake of', 'iron-rich foods or', 'low-iron formula'],
    top: 107.1,
    src: '/images/icons/lowintake.png',
    art: [51.6, 7.1, 86.5],
    file: [102, 1, 1, 101],
  },
  {
    lines: ['Low meat intake or', 'vegetarian/vegan'],
    top: 127.8,
    src: '/images/icons/lowmeat.png',
    art: [48.4, 15.9, 88.9],
    file: [118, 8, 9, 103],
  },
]

const cq = (n) => `${(n / CARD.w) * 100}cqw` // design px in a card, as a share of its width

function Card({ lines, top, src, art, file, style }) {
  const [x, y, w] = art
  const [fileW, fx, fy, fw] = file
  const k = w / fw // design px per image px
  return (
    <div className="@container relative bg-[#e6e7e8]" style={{ aspectRatio: `${CARD.w} / ${CARD.h}`, ...style }}>
      <img
        src={src}
        alt=""
        className="absolute max-w-none"
        style={{ left: cq(x - fx * k), top: cq(y - fy * k), width: cq(fileW * k) }}
      />
      <p
        className="absolute inset-x-0 text-center"
        style={{
          top: cq(top - capOffset(LABEL.size, LABEL.line)),
          fontSize: cq(LABEL.size),
          lineHeight: cq(LABEL.line),
        }}
      >
        {lines.map((line, i) => (
          <span key={i}>
            {i > 0 && <br />}
            {line}
          </span>
        ))}
      </p>
    </div>
  )
}

export default function Page2() {
  const { d, fixed } = useSlide()
  const rows = [CARDS.slice(0, 4), CARDS.slice(4)]
  return (
    <>
      <Title>
        Risk factors for ID or IDA in infants and children<Sup>1,3</Sup>
      </Title>
      {fixed ? (
        <div className="flex flex-col" style={{ marginTop: d(TOP - TITLE_BOTTOM), gap: d(ROW_GAP) }}>
          {rows.map((row, r) => (
            <div key={r} className="flex justify-center">
              {row.map((card, i) => (
                <Card key={i} {...card} style={{ width: d(CARD.w), marginLeft: i ? d(GAPS[i - 1]) : 0 }} />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 px-4 pt-4 min-[600px]:grid-cols-4">
          {CARDS.map((card, i) => (
            <Card key={i} {...card} />
          ))}
        </div>
      )}
      <p
        style={
          fixed
            ? {
                marginTop: d(NOTE_TOP - (TOP + 2 * CARD.h + ROW_GAP)),
                paddingLeft: d(14.3),
                fontSize: d(LABEL.size),
                lineHeight: `${d(LABEL.line)}px`,
              }
            : { padding: '14px 16px 22px', fontSize: 12, lineHeight: 1.4 }
        }
      >
        *&gt;24 oz/day, including plant-based milk. <Sup>†</Sup>Before 12 months.
      </p>
    </>
  )
}
