// Graph layout in canvas px, measured from the graph design (see components/flow/geometry.js).
// Node variants: default | muted | orange | lavender | yellow. Shapes: box | diamond.
// radius: [top, bottom] corner radius. icon: info | check. info: key into `infos` (popover opened by the icon).
// The top boxes and the badge sit on the spine (x = 368) so the page can keep them where they were on the
// selection page.

const graph = {
  certainty: 2,
  nodes: [
    {
      id: 'concern',
      x: 268, y: 55, w: 200, h: 26, variant: 'yellow', radius: [3, 6], size: 13,
      lines: [{ text: 'Concern for iron deficiency', bold: true }],
    },
    {
      id: 'considerations',
      x: 268, y: 103, w: 200, h: 43, radius: [3, 14], size: 13,
      lines: [{ text: 'Considerations of serum', bold: true }, { text: 'ferritin assay limitations', bold: true }],
    },
    {
      id: 'ferritin-15',
      x: 42, y: 420, w: 113, h: 40, variant: 'muted', icon: 'info', info: 'ferritin-15',
      lines: [{ text: 'Serum ferritin' }, { text: '≤15 ng/mL' }],
    },
    {
      id: 'ferritin-30',
      x: 190, y: 420, w: 120, h: 40, variant: 'orange', icon: 'check',
      lines: [{ text: 'Serum ferritin' }, { text: '≤30 ng/mL', bold: true }],
    },
    {
      id: 'ferritin-31-50',
      x: 432, y: 420, w: 111, h: 40, variant: 'lavender',
      lines: [{ text: 'Serum ferritin' }, { text: '31–50 ng/mL', bold: true }],
    },
    {
      id: 'high-risk',
      x: 432, y: 503, w: 111, h: 38, radius: [19, 19], icon: 'info', info: 'high-risk',
      lines: [{ text: 'High-risk' }, { text: 'group?' }],
    },
    {
      id: 'diagnosis',
      x: 360, y: 607, w: 120, h: 106, shape: 'diamond',
      lines: [{ text: 'Diagnosis of', bold: true }, { text: 'iron deficiency', bold: true }],
    },
    {
      id: 'no-diagnosis',
      x: 495, y: 607, w: 113, h: 41,
      lines: [{ text: 'No diagnosis of' }, { text: 'iron deficiency' }],
    },
  ],
  learnMore: { x: 357, y: 735, w: 121, h: 40 },
  legend: { x: 30, y: 828 },
  // Popovers opened by the "i" icons (positions from the design, pointer offset along that side)
  infos: {
    'ferritin-15': {
      x: 30, y: 287, w: 226, pointer: { side: 'bottom', at: 34 },
      text: 'ASH suggests against using a serum ferritin threshold of ≤15 ng/mL for the diagnosis of iron deficiency',
      recommendation: 'against', certainty: 2,
    },
    'high-risk': {
      x: 168, y: 465, w: 222, pointer: { side: 'right', at: 34 },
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
    { d: 'M368 81 V103' },
    { d: 'M368 146 V160', arrow: true },
    { d: 'M368 380 V400 M250 400 H488 M250 400 V420 M488 400 V420' },
    { d: 'M488 460 V503', arrow: true },
    // ≤30 -> diagnosis (in the design this part is under the open popover)
    { d: 'M250 460 V660 H360', arrow: true },
    { d: 'M488 541 V580 M420 580 H552' },
    { d: 'M420 580 V607', arrow: true },
    { d: 'M552 580 V607', arrow: true },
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
