// Flowchart canvas, in canvas px (= px of the graph design, 646 x 1152, widened on the right for the one-line boxes).
// The page scales it (see CharacterDetail).
export const CANVAS_W = 735
export const CANVAS_H = 1152

// x of the chart's spine (top boxes, badge, connectors). The page lines it up with the selection page's column.
export const SPINE_X = 373

// The badge is the selection card's art (721px-wide image, tip at 1117.5), sized so its circle meets the arrow
// (y 247.5) and its tip meets the branch line (y 456.5), where the design's badge sits
const BADGE_W = 134.85
export const BADGE = { left: SPINE_X - BADGE_W / 2, top: 247.5, width: BADGE_W }

// Phones show the canvas from here (just above the "Concern" box); the design's top area holds a slide title we don't use
export const MOBILE_TOP = 70

// 1 design px of the 1868 x 1052 page design (same as --u in index.css)
export const designPx = () => Math.min(window.innerWidth / 1868, window.innerHeight / 1052)

export const isDesktop = () => window.innerWidth >= 1024

// On-screen width of a character card on the selection page (mirrors CharacterCard's width classes)
export const cardWidth = () => {
  if (isDesktop()) return 260 * designPx()
  if (window.innerWidth >= 640) return 176
  return Math.min(160, (window.innerWidth - 64) / 2)
}

// Scale of the graph on screen: its badge is exactly the size of a selection card
export const flowScale = () => cardWidth() / BADGE.width

// Screen px from the top of the page content to the character card (selection page) / badge (graph page);
// the top boxes sit in this space on both pages. Desktop: 220 design px; phones: the graph from MOBILE_TOP.
export const headSpace = (scale) => (isDesktop() ? 220 * designPx() : (BADGE.top - MOBILE_TOP) * scale)
