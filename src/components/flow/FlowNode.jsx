import { CheckIcon, InfoIcon } from './Icons'

const variants = {
  default: 'border-navy bg-white text-navy',
  muted: 'border-[#cfcfcf] bg-white text-[#bdbdbd]',
  orange: 'border-navy bg-brand-orange text-white',
  lavender: 'border-navy bg-[#a9acd2] text-navy',
  yellow: 'border-navy bg-[#fdf0c2] text-navy',
}

// shared: one of the two top boxes that are also on the selection page. They are on screen from the first
// frame (the browser glides them over from that page); every other node fades in after `revealDelay`.
export default function FlowNode({ node, shared = false, revealDelay, onInfo, infoOpen }) {
  const { id, x, y, w, h, variant = 'default', shape = 'box', icon, info, lines, radius = [12, 12], size } = node
  const diamond = shape === 'diamond'

  const style = {
    left: x,
    top: y,
    width: w,
    height: h,
    ...(size && { fontSize: size }),
    ...(!diamond && { borderRadius: `${radius[0]}px ${radius[0]}px ${radius[1]}px ${radius[1]}px` }),
    ...(shared ? { viewTransitionName: `flow-${id}` } : { animationDelay: revealDelay }),
  }

  return (
    <div
      className={`absolute flex flex-col items-center justify-center text-center text-[12px] leading-[1.25] ${
        diamond ? 'text-navy' : `border-2 px-1.5 ${variants[variant]}`
      } ${icon ? 'pl-3' : ''} ${shared ? '' : 'motion-safe:animate-node-in'}`}
      style={style}
    >
      {diamond && (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polygon points="50,0 100,50 50,100 0,50" fill="#f5c542" />
        </svg>
      )}

      {icon &&
        (info ? (
          <button
            type="button"
            onClick={() => onInfo?.(info)}
            aria-label="More info"
            aria-expanded={infoOpen}
            className="absolute -left-2.5 top-1/2 z-10 -translate-y-1/2 rounded-full transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            <InfoIcon />
          </button>
        ) : (
          <span className="absolute -left-2.5 top-1/2 -translate-y-1/2">
            <CheckIcon />
          </span>
        ))}

      {lines.map((line, i) => (
        <span key={i} className={`relative ${line.bold ? 'font-bold' : ''}`}>
          {line.text}
        </span>
      ))}
    </div>
  )
}
