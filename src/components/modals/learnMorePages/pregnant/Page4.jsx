import OddsPage from './OddsPage'

// Pregnant individuals, page 4: Why does ID matter in pregnancy? Infant outcomes: six cards in two rows. Design px
// (see OddsPage). The calendar's clock is drawn (the icon file has none).
const LEFTS = [199.8, 392.2, 584.6]
const LAYOUT = {
  lead: { top: 160.3, line: 24.6, shift: 7.2 },
  card: { w: 175, h: 104, pad: 12, value: 13.3, outcome: 52.7, line: 24.6 },
  rows: [
    { top: 236.6, h: 104, lefts: LEFTS },
    { top: 357.3, h: 104, lefts: LEFTS },
  ],
}

const CARDS = [
  {
    value: '1.6–2.1×',
    size: 26.6,
    lines: ['low Apgar', 'score'],
    src: '/images/icons/stethoscope.png',
    art: [134.1, 8.2, 32.8],
    file: [40, 0, 1, 39],
  },
  {
    value: '1.7×',
    lines: ['low birth', 'weight'],
    src: '/images/icons/scales.png',
    art: [113.6, 6.1, 55.3],
    file: [66, 1, 0, 64],
  },
  {
    value: '2.0×',
    lines: ['childhood', 'anemia'],
    src: '/images/icons/drop.png',
    art: [131, 8.2, 33.8],
    file: [72, 16, 8, 40],
  },
  {
    value: '2.0×',
    lines: ['stillbirth'],
    src: '/images/icons/heart.png',
    art: [117.7, 10.2, 49.1],
    file: [78, 11, 12, 56],
  },
  {
    value: '2.1×',
    lines: ['preterm', 'birth'],
    src: '/images/icons/calendar.png',
    art: [113.6, 7.2, 52.2],
    file: [62, 0, 0, 61],
    face: 'calendarClock',
    over: [113.6, 7.2, 52.2],
  },
  {
    value: '3.0×',
    lines: ['perinatal', 'mortality'],
    src: '/images/icons/heartbeat.png',
    art: [117.7, 10.2, 48.1],
    file: [58, 1, 1, 57],
  },
]

export default function Page4() {
  return <OddsPage sub="Infant outcomes" layout={LAYOUT} cards={CARDS} />
}
