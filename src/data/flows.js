import { SPINE_X } from '../components/flow/geometry'

// Graph layout in canvas px, measured from the graph design (see components/flow/geometry.js).
//
// Layout and wording follow the graph design; the look (box types, colours, curved connectors) follows the
// "Algorithm redesign" legend.
//
// Boxes: x, y, w, h = outer edges (2px border inside). radius: [top-left, top-right, bottom-right, bottom-left]
//   (PILL = fully round ends). variant = the legend's box type: input | process | threshold | lowThreshold |
//   highThreshold. lines: text lines (13.2px Arial Nova), each { text, bold } or a list of those (mixed weights).
//   lh: line height (default 16). dy/dx: nudge the text so its baselines sit where the design has them.
// Diamonds: cx, cy = centre, side = side of the square (drawn turned 45deg), radius = corner radius.
// Lower part (from the threshold row): our layout, spread out so every box's text fits on one line.
// icon: { type: info | check, x, y } = icon centre. info: key into `infos` (popover opened by the icon).
// Edges: SVG paths (2px, same as the box borders); corners curve with radius CURVE. arrow: 'end' | 'both'
// (each arrowhead's tip is 5.5px past the end of the path).

const PILL = 999
// Corner radius where a connector turns
const CURVE = 12
// One-line boxes: height (as the Concern box), corner radius of the white ones, width of the three threshold pills
const LINE_H = 29
const BOX_R = 12.5
const PILL_W = 196
// Spine (under the character); centre of the right-hand column (31–50 -> High-risk group? -> No diagnosis)
const SPINE = SPINE_X
const RIGHT = 599
// The threshold row (top), and the line it branches off from
const ROW_Y = 502.4
const BAR_Y = 477.1

// The top of every graph: Concern -> Considerations -> arrow down to the character. The selection page draws
// exactly this above its characters (see FlowHead), so opening a character leaves it where it is.
// Edge ids name the two connectors for the selection page's entrance.
export const head = {
  nodes: [
    {
      id: 'concern',
      x: 271.43, y: 125.12, w: 203.04, h: 29.01, variant: 'input', radius: [1, 1, 10.5, 10.5], dy: -2.03,
      lines: [{ text: 'Concern for iron deficiency', bold: true }],
    },
    {
      id: 'considerations',
      x: 271.44, y: 176.82, w: 203.04, h: 42.37, variant: 'process', radius: [1, 1, 14, 14], dy: -0.15,
      lines: [
        { text: 'Considerations of serum', bold: true },
        { text: 'ferritin assay limitations', bold: true },
      ],
    },
  ],
  edges: [
    { id: 'line', d: 'M373 154 V177' },
    { id: 'arrow', d: 'M373 219 V240.6', arrow: 'end' },
  ],
}

const graph = {
  certainty: 2,
  nodes: [
    ...head.nodes,
    // One row of equal pills: ≤30 straight under the character, ≤15 to its left, 31–50 branching off to the right
    {
      id: 'ferritin-15',
      x: 49, y: ROW_Y, w: PILL_W, h: LINE_H, variant: 'lowThreshold', radius: PILL,
      icon: { type: 'info', x: 50.8, y: ROW_Y + LINE_H / 2 }, info: 'ferritin-15',
      lines: [{ text: 'Serum ferritin ≤15 ng/mL', bold: true }],
    },
    {
      id: 'ferritin-30',
      x: SPINE - PILL_W / 2, y: ROW_Y, w: PILL_W, h: LINE_H, variant: 'threshold', radius: PILL,
      icon: { type: 'check', x: SPINE - PILL_W / 2 + 2.4, y: ROW_Y + LINE_H / 2 },
      lines: [[{ text: 'Serum ferritin ' }, { text: '≤30 ng/mL', bold: true }]],
    },
    {
      id: 'ferritin-31-50',
      x: RIGHT - PILL_W / 2, y: ROW_Y, w: PILL_W, h: LINE_H, variant: 'highThreshold', radius: PILL,
      lines: [[{ text: 'Serum ferritin ' }, { text: '31–50 ng/mL', bold: true }]],
    },
    {
      id: 'diagnosis-30',
      shape: 'diamond', cx: SPINE, cy: 637.91, side: 89.6, radius: 16.6, dy: -3,
      lines: [{ text: 'Diagnosis of', bold: true }, { text: 'iron deficiency', bold: true }],
    },
    {
      id: 'high-risk',
      x: RIGHT - 65, y: 586.1, w: 130, h: LINE_H, variant: 'process', radius: BOX_R,
      icon: { type: 'info', x: RIGHT - 64, y: 586.1 + LINE_H / 2 }, info: 'high-risk',
      lines: [{ text: 'High-risk group?' }],
    },
    {
      id: 'diagnosis-50',
      shape: 'diamond', cx: 440, cy: 747.57, side: 89.6, radius: 16.6, lh: 15, dy: -4.06,
      lines: [{ text: 'Diagnosis of', bold: true }, { text: 'iron deficiency', bold: true }],
    },
    {
      id: 'no-diagnosis',
      x: RIGHT - 106, y: 693.6, w: 212, h: LINE_H, variant: 'process', radius: BOX_R,
      lines: [{ text: 'No diagnosis of iron deficiency' }],
    },
  ],
  learnMore: { x: 440 - 115.25 / 2, y: 814.75, w: 115.25, h: 43.25, radius: 15.6, dy: -1.37, icon: { x: 440 - 115.25 / 2 + 2.6, y: 836.9 } },
  legend: { x: 29.8, y: 909.9 },
  // Certainty icons on the badge (centre)
  certaintyAt: { x: 372.25, y: 413.75 },
  // Popovers opened by the "i" icons. x, y = top-left corner; bottom = bottom edge instead of y (for a pointer at
  // the bottom, so its tip stays put whatever the height). pointer: side, offset along that side.
  infos: {
    'ferritin-15': {
      // Pointer tip just on the top of the ≤15 pill
      x: 36.8, bottom: ROW_Y + 1 - 18, w: 228, pointer: { side: 'bottom', at: 34 },
      text: 'ASH suggests against using a serum ferritin threshold of ≤15 ng/mL for the diagnosis of iron deficiency',
      recommendation: 'against', certainty: 2,
    },
    'high-risk': {
      // Pointer tip at the left of the "i" (its centre is 4.35px above the icon's centre)
      x: RIGHT - 64 - 11.25 - 28 - 224 - 1.75, y: 586.1 + LINE_H / 2 - 57 - 4.35, w: 224, pointer: { side: 'right', at: 34 },
      intro: 'For people with:',
      bullets: [
        'Heavy menstrual bleeding (HMB) or other forms of abnormal uterine bleeding (AUB) resulting in excessive blood loss',
        'Symptoms associated with iron deficiency',
        'Additional risk factors for iron deficiency',
        'Upcoming surgery',
        'Plans for pregnancy',
      ],
      text: 'A serum ferritin threshold of ≤50 ng/mL is appropriate to diagnose iron deficiency and guide management decisions.',
    },
  },
  edges: [
    ...head.edges,
    // From under the badge (its tip covers the start) straight down into ≤30, with a branch off to 31–50
    { d: `M${SPINE} 430 V${ROW_Y}` },
    { d: `M${SPINE} ${BAR_Y} H${RIGHT - CURVE} A${CURVE} ${CURVE} 0 0 1 ${RIGHT} ${BAR_Y + CURVE} V${ROW_Y}` },
    { d: `M${SPINE} ${ROW_Y + LINE_H} V575.2`, arrow: 'end' },
    { d: `M${RIGHT} ${ROW_Y + LINE_H} V586.1` },
    // High-risk group? -> straight down to "No diagnosis", with a branch off to the left to "Diagnosis"
    { d: `M${RIGHT} ${586.1 + LINE_H} V${693.6 - 5.5}`, arrow: 'end' },
    { d: `M${RIGHT} 656.1 H${440 + CURVE} A${CURVE} ${CURVE} 0 0 0 440 ${656.1 + CURVE} V684.2`, arrow: 'end' },
  ],
}

// The graph with another "High-risk group?" label, in a box `w` wide: still centred on its branch, so its left end
// (with the "i") moves out by half the extra width, and the popover with it
function withHighRisk(base, label, w) {
  const box = base.nodes.find((n) => n.id === 'high-risk')
  const dx = (box.w - w) / 2
  return {
    ...base,
    nodes: base.nodes.map((n) =>
      n === box ? { ...n, x: n.x + dx, w, icon: { ...n.icon, x: n.icon.x + dx }, lines: [{ text: label }] } : n,
    ),
    infos: { ...base.infos, 'high-risk': { ...base.infos['high-risk'], x: base.infos['high-risk'].x + dx } },
  }
}

// Same graph for every character until their own designs arrive; only the character art changes, and pregnant
// individuals are asked "Anemia or high-risk group?" (box widened to fit, same side margins as the usual label)
export const flows = {
  children: graph,
  adults: graph,
  menstruating: graph,
  pregnant: withHighRisk(graph, 'Anemia or high-risk group?', 192),
  inflammation: graph,
}
