import OddsPage from './OddsPage'

// Pregnant individuals, page 2: Why does ID matter in pregnancy? Maternal outcomes: five cards, three then two. Design
// px (see OddsPage). The clock's face and the monitor's heart, stand and plus are drawn (the icon files lack them).
const LAYOUT = {
  lead: { top: 158.3, line: 24.1, shift: 6.9 },
  card: { w: 177.3, h: 105, pad: 13, value: 15.9, outcome: 54.6, line: 24 },
  rows: [
    { top: 235.1, h: 105, lefts: [198.2, 391, 583.7] },
    { top: 352.1, h: 106.7, lefts: [294.6, 489.1] },
  ],
}

const CARDS = [
  {
    value: '3.2×',
    lines: ['maternal', 'mortality'],
    src: '/images/icons/heartbeat.png',
    art: [118.8, 12, 48.2],
    file: [58, 1, 1, 57],
  },
  {
    value: '3.1×',
    lines: ['postpartum', 'anemia'],
    src: '/images/icons/drop.png',
    art: [131.7, 9.5, 33.6],
    file: [72, 16, 8, 40],
  },
  {
    value: '2.9×',
    lines: ['blood', 'transfusion'],
    src: '/images/icons/bloodbag.png',
    art: [121.3, 10.3, 40.4],
    file: [48, 1, 0, 47],
  },
  {
    value: '1.7×',
    lines: ['cesarean', 'delivery'],
    src: '/images/icons/monitor.png',
    art: [106.7, 7.7, 56.3],
    file: [66, 0, 1, 65],
    face: 'monitorParts',
    over: [106.7, 7.7, 66.3],
  },
  {
    value: '1.3×',
    lines: ['labor', 'induction'],
    src: '/images/icons/clock.png',
    art: [111, 7.7, 56.8],
    file: [68, 1, 1, 66],
    face: 'clockFace',
    over: [111, 7.7, 56.8],
  },
]

export default function Page2() {
  return <OddsPage sub="Maternal outcomes" layout={LAYOUT} cards={CARDS} />
}
