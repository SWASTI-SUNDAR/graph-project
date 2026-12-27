import { Panel, TEAL, useSlide } from '../kit'

// Children's pages 9 and 13: the grey panel naming the AAP clinical report, with a teal pointer under it.
// Design px: 402 x 392; the title bold 23 px, the authors 24 px, all on 29 px lines; the pointer 90 px, centred.
export default function AapReport() {
  const { d, fixed } = useSlide()
  return (
    <Panel
      w={402}
      h={392}
      className="shrink-0 items-center text-center"
      style={fixed ? { paddingTop: d(10), lineHeight: `${d(29)}px` } : { lineHeight: 1.35 }}
    >
      <p className="font-bold" style={{ fontSize: fixed ? d(23) : 14 }}>
        Prevention, screening, <br />
        diagnosis, and treatment of iron <br />
        deficiency and iron deficiency <br />
        anemia in infants, children, and <br />
        adolescents: Clinical report.
      </p>
      <p style={{ fontSize: fixed ? d(24) : 14 }}>
        Powers JM, et al. <br />
        Pediatrics. 2026.
      </p>
      <Pointer
        style={fixed ? { width: d(90), height: d(90), marginTop: d(34.5) } : { width: 44, height: 44, marginTop: 10 }}
      />
    </Panel>
  )
}

// The design's mouse pointer: an arrow pointing up and left, with a thick tail, rounded corners
function Pointer({ style }) {
  return (
    <svg viewBox="0 0 90 90" style={style} aria-hidden="true">
      <path
        d="M7 7L85 32L57 46L86 75L75 86L46 57L32 85Z"
        fill={TEAL}
        stroke={TEAL}
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </svg>
  )
}
