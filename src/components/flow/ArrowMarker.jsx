import { COLORS } from './colors'

// Arrowhead for connector paths (markerEnd={`url(#${id})`}). Goes inside the connectors' <svg>.
// The redesign's wide, flat arrowhead (4x the line width, half as long), its tip 5.5px past the end of the path;
// a short stub of line joins it to the path (overlapping it by 1px, so no seam shows)
export default function ArrowMarker({ id = 'flow-arrow' }) {
  return (
    <defs>
      <marker
        id={id}
        viewBox="-1 0 6.5 8"
        refX="0"
        refY="4"
        markerWidth="6.5"
        markerHeight="8"
        markerUnits="userSpaceOnUse"
        orient="auto-start-reverse"
      >
        <path d="M-1 3H1.1V0L5.5 4L1.1 8V5H-1Z" fill={COLORS.navy} />
      </marker>
    </defs>
  )
}
