// Flowchart canvas, in canvas px (= px of the graph design). The page scales it (see CharacterDetail).
export const CANVAS_W = 640
export const CANVAS_H = 1052

// x of the chart's spine (top boxes + badge). The page lines it up with the selection page's column.
export const SPINE_X = 368

// The badge is the selection card's art (725 x 1143) drawn 140px wide, circle top at y = 160
export const BADGE = { left: SPINE_X - 70, top: 160, width: 140 }

// 1 design px of the 1868 x 1052 page design (same as --u in index.css)
export const designPx = () => Math.min(window.innerWidth / 1868, window.innerHeight / 1052)

export const isDesktop = () => window.innerWidth >= 1024

// On-screen width of a character card on the selection page (mirrors CharacterCard's width classes)
export const cardWidth = () => {
  if (isDesktop()) return 260 * designPx()
  if (window.innerWidth >= 640) return 176
  return Math.min(160, (window.innerWidth - 64) / 2)
}
