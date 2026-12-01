import { COLORS } from './colors'
import { BookIcon, Certainty, CheckIcon, CrossIcon, InfoIcon } from './Icons'

// Laid out in canvas px exactly like the design (positions relative to the legend's top-left corner).
// Text is placed by its top with line-height 1; for Arial the baseline then sits 0.847em below that.
const W = 365.3
const H = 216.1
const RADIUS = 7

const Text = ({ x, y, size, bold, children }) => (
  <span
    className={`absolute whitespace-nowrap leading-none ${bold ? 'font-bold' : ''}`}
    style={{ left: x, top: y, fontSize: size }}
  >
    {children}
  </span>
)

// Icon centred on (x, y)
const At = ({ x, y, size, children }) => (
  <span className="absolute" style={{ left: x - size / 2, top: y - size / 2, width: size, height: size }}>
    {children}
  </span>
)

const Rule = ({ y, h }) => <span className="absolute inset-x-0" style={{ top: y, height: h, background: COLORS.navy }} />

export default function Legend() {
  return (
    <div className="relative bg-white" style={{ width: W, height: H, color: COLORS.navy, borderRadius: RADIUS }}>
      <span
        className="absolute inset-0 border-solid"
        style={{ borderWidth: 1.6, borderColor: COLORS.navy, borderRadius: RADIUS }}
      />

      <Text x={13.45} y={11.68} size={14.4} bold>
        Recommendation strength
      </Text>
      <At x={20.45} y={49.7} size={23}>
        <CheckIcon size={23} />
      </At>
      <Text x={47} y={42.1} size={12}>
        “Suggests…”
      </Text>
      <At x={20.45} y={77.7} size={23}>
        <CrossIcon size={23} />
      </At>
      <Text x={47} y={71.1} size={12}>
        “Suggests against…”
      </Text>

      <Rule y={99.2} h={2} />

      <Text x={13.45} y={112.7} size={14.4} bold>
        Evidence certainty
      </Text>
      <span className="absolute" style={{ left: 10.85, top: 139.85 }}>
        <Certainty level={2} />
      </span>
      <Text x={120.7} y={143} size={12}>
        Low certainty
      </Text>

      <Rule y={172.4} h={1.9} />

      <At x={20.45} y={193.1} size={22.5}>
        <InfoIcon size={22.5} className="cursor-pointer" />
      </At>
      <At x={47.4} y={193.25} size={22.5}>
        <BookIcon size={22.5} />
      </At>
      <Text x={67.6} y={187.8} size={12}>
        Click to learn more
      </Text>
    </div>
  )
}
