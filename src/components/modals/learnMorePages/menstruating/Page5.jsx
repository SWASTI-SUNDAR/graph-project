import { Body, Br, Sup, Title, useSlide } from '../kit'

// Page 5: Recognizing HMB, the 7-2-1 rule: three grey cards, each its text and an icon from /images/icons
// (the icon images are the whole card: its grey, empty where the text goes, then the picture with its number; with
// transparent strips to the left of and under the grey, which the card cuts off).
// Card sizes in design px; inside a card everything is a share of its width, so it keeps the design's look at any size.
const CARD = { w: 258.35, gap: 19.4, top: 13.6 } // width, space between cards, space above them (under the text)
const ART = 686 // width of the grey in each icon image (px); its height, 620, sets the card's shape
const CARDS = [
  { lines: ['Cycles lasting', 'longer than…'], src: '/images/icons/7days.png', alt: '7 days', width: 712, left: 26 },
  { lines: ['Changing a', 'pad/tampon every…'], src: '/images/icons/2hours.png', alt: '2 hours', width: 700, left: 14 },
  {
    lines: ['Passing clots', 'more than…'],
    src: '/images/icons/oneinchwide.png',
    alt: '1 inch wide',
    width: 727,
    left: 41,
  },
]

function Card({ lines, src, alt, width, left, style }) {
  return (
    <div className="@container relative overflow-hidden bg-[#e6e7e8]" style={{ aspectRatio: `${ART} / 620`, ...style }}>
      <img
        src={src}
        alt={alt}
        className="absolute top-0 max-w-none"
        style={{ left: `${(-left / ART) * 100}%`, width: `${(width / ART) * 100}%` }}
      />
      {/* 24 px text on 27.6 px lines, 8.9 px from the top and 14.5 px in, for a 258.35 px card */}
      <p className="relative" style={{ fontSize: '9.29cqw', lineHeight: '10.68cqw', padding: '3.43cqw 0 0 5.61cqw' }}>
        {lines[0]}
        <br />
        {lines[1]}
      </p>
    </div>
  )
}

export default function Page5() {
  const { d, fixed } = useSlide()
  return (
    <>
      <Title>
        Recognizing HMB<Sup>2,3</Sup>
      </Title>
      <Body>
        <p>
          HMB is often underrecognized, as people may not report heavier bleeding unless <Br />
          asked. A detailed menstrual history can help identify HMB.
        </p>
        <p>
          The <strong>7-2-1 rule</strong> refers to signs of a heavy period<Sup>5</Sup>:
        </p>
      </Body>
      {fixed ? (
        <div className="flex justify-center" style={{ gap: d(CARD.gap), marginTop: d(CARD.top) }}>
          {CARDS.map((card) => (
            <Card key={card.src} {...card} style={{ width: d(CARD.w) }} />
          ))}
        </div>
      ) : (
        <div className="grid justify-items-center gap-2.5 px-4 pt-4 pb-[22px] min-[480px]:grid-cols-3">
          {CARDS.map((card) => (
            <Card key={card.src} {...card} style={{ width: 'min(100%, 230px)' }} />
          ))}
        </div>
      )}
    </>
  )
}
