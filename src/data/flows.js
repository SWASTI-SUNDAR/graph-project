// Graph layout in canvas px, measured from the graph design (see components/flow/geometry.js).
//
// Layout and wording follow the graph design; the look (box types, colours, curved connectors) follows the
// "Algorithm redesign" legend.
//
// Boxes: x, y, w, h = outer edges (2px border inside). radius: [top-left, top-right, bottom-right, bottom-left]
//   (PILL = fully round ends). variant = the legend's box type: input | process | threshold | lowThreshold |
//   highThreshold. lines: text lines (13.2px Arial Nova), bold per line.
//   lh: line height (default 16). dy/dx: nudge the text so its baselines sit where the design has them.
// Diamonds: cx, cy = centre, side = side of the square (drawn turned 45deg), radius = corner radius.
// icon: { type: info | check, x, y } = icon centre. info: key into `infos` (popover opened by the icon).
// Edges: SVG paths (2px, same as the box borders); corners curve with radius CURVE. arrow: 'end' | 'both'
// (each arrowhead's tip is 5.5px past the end of the path).

const PILL = 999
// Corner radius where a connector turns
const CURVE = 12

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
    {
      id: 'ferritin-15',
      x: 41.2, y: 495.2, w: 115.6, h: 43.35, variant: 'lowThreshold', radius: PILL, dy: -0.93,
      icon: { type: 'info', x: 43, y: 518.25 }, info: 'ferritin-15',
      lines: [{ text: 'Serum ferritin', bold: true }, { text: '≤15 ng/mL', bold: true }],
    },
    {
      id: 'ferritin-30',
      x: 201.38, y: 495.25, w: 115.25, h: 43.25, variant: 'threshold', radius: PILL, dy: -1.02,
      icon: { type: 'check', x: 203.75, y: 516.4 },
      lines: [{ text: 'Serum ferritin' }, { text: '≤30 ng/mL', bold: true }],
    },
    {
      id: 'ferritin-31-50',
      x: 438, y: 495.25, w: 115.25, h: 43.25, variant: 'highThreshold', radius: PILL, dy: -1.04,
      lines: [{ text: 'Serum ferritin' }, { text: '31–50 ng/mL', bold: true }],
    },
    {
      id: 'diagnosis-30',
      shape: 'diamond', cx: 259.98, cy: 637.91, side: 89.6, radius: 16.6, dx: -1.36, dy: -3,
      icon: { type: 'info', x: 198.75, y: 638.15 },
      lines: [{ text: 'Diagnosis of', bold: true }, { text: 'iron deficiency', bold: true }],
    },
    {
      id: 'high-risk',
      x: 438, y: 579, w: 115.25, h: 43.25, variant: 'process', radius: [1, 1, 14, 14], lh: 15.1, dy: 0,
      icon: { type: 'info', x: 439, y: 602.35 }, info: 'high-risk',
      lines: [{ text: 'High-risk' }, { text: 'group?' }],
    },
    {
      id: 'diagnosis-50',
      shape: 'diamond', cx: 427, cy: 747.57, side: 89.6, radius: 16.6, lh: 15, dx: -0.25, dy: -4.06,
      icon: { type: 'info', x: 367.26, y: 748.25 },
      lines: [{ text: 'Diagnosis of', bold: true }, { text: 'iron deficiency', bold: true }],
    },
    {
      id: 'no-diagnosis',
      x: 502.25, y: 686.5, w: 115, h: 43.25, variant: 'process', radius: [1, 1, 14, 14], dy: -0.18,
      lines: [{ text: 'No diagnosis of' }, { text: 'iron deficiency' }],
    },
  ],
  learnMore: { x: 370, y: 814.75, w: 115.25, h: 43.25, radius: 15.6, dy: -1.37, icon: { x: 372.6, y: 836.9 } },
  legend: { x: 29.8, y: 909.9 },
  // Certainty icons on the badge (centre)
  certaintyAt: { x: 372.25, y: 413.75 },
  // Popovers opened by the "i" icons (pointer offset along that side)
  infos: {
    'ferritin-15': {
      x: 29.2, y: 362.2, w: 228, pointer: { side: 'bottom', at: 34 },
      text: 'ASH suggests against using a serum ferritin threshold of ≤15 ng/mL for the diagnosis of iron deficiency',
      recommendation: 'against', certainty: 2,
    },
    'high-risk': {
      x: 174, y: 541, w: 224, pointer: { side: 'right', at: 34 },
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
    // From under the badge (its tip covers the start) down to the branch line
    { d: 'M373 430 V477.1' },
    { d: `M259.5 495.3 V${477.1 + CURVE} A${CURVE} ${CURVE} 0 0 1 ${259.5 + CURVE} 477.1 H${495.5 - CURVE} A${CURVE} ${CURVE} 0 0 1 495.5 ${477.1 + CURVE} V495.3` },
    { d: 'M259.5 538.5 V575.2', arrow: 'end' },
    { d: 'M495.5 538.5 V579.1' },
    { d: 'M495.5 622.2 V656.1' },
    { d: `M427.5 684.2 V${656.1 + CURVE} A${CURVE} ${CURVE} 0 0 1 ${427.5 + CURVE} 656.1 H${560.4 - CURVE} A${CURVE} ${CURVE} 0 0 1 560.4 ${656.1 + CURVE} V680.8`, arrow: 'both' },
  ],
}

// Same graph for every character until their own designs arrive; only the character art changes
export const flows = {
  children: graph,
  adults: graph,
  menstruating: graph,
  pregnant: graph,
  inflammation: graph,
}
