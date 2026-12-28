import { Body, Br, ORANGE, Sup, TEXT } from '../kit'
import { Callout, Figure, Footnote, IdentifyingHeader, Label } from './parts'

// Pregnant individuals, page 7: Identifying ID, before pregnancy: text, a bar chart (history of those with ID vs the
// iron replete), a callout, a footnote. Design px; the chart a little shorter than designed, so it all fits the screen.
const BAR_ORANGE = '#da7842'
const PER = 14.33 // bar length per percentage point
const ZERO = 271.2 // where the bars start (right of the axis), in the chart's box
const GROUPS = [
  { top: 39, lines: ['Heavy menstrual', 'bleeding'], id: 35, replete: 12 },
  { top: 84, lines: ['Anemia'], id: 37, replete: 21 },
  { top: 129, lines: ['Previous iron recommendation', 'on prescription'], id: 38, replete: 19 },
]
const ID_BAR = 17.4 // bar heights; the iron replete one 18.4 under the ID one's top
const REPLETE = { top: 18.4, h: 16.4 }
const LEGEND = 185.8

function Chart() {
  return (
    <Figure w={890.5} h={205.2} left={31.4} top={201.8}>
      {(u) => {
        const bar = (left, top, w, h, background) => (
          <span className="absolute" style={{ left: u(left), top: u(top), width: u(w), height: u(h), background }} />
        )
        return (
          <>
            <Label u={u} x={125.9} y={6.1} size={20.6} bold>
              History reported by those with ID vs those who were iron-replete<Sup>1</Sup>
            </Label>
            {bar(268.2, GROUPS[0].top, 3.1, GROUPS[2].top + REPLETE.top + REPLETE.h - GROUPS[0].top, TEXT)}
            {GROUPS.map(({ top, lines, id, replete }) => {
              const middle = top + (ID_BAR + REPLETE.top) / 2 // the tick, and the label centred on it
              const first = middle - ((lines.length - 1) * 22.5 + 0.716 * 18.7) / 2
              return (
                <div key={top}>
                  {bar(259, middle - 1, 9.2, 2, TEXT)}
                  <Label u={u} x={255.9} y={first} line={22.5} align="right">
                    {lines.map((line, i) => (
                      <span key={i}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </Label>
                  {bar(ZERO, top, id * PER, ID_BAR, BAR_ORANGE)}
                  <Label u={u} x={ZERO + id * PER + 18.4} y={top} bold color={ORANGE}>
                    {id}%
                  </Label>
                  {bar(ZERO, top + REPLETE.top, replete * PER, REPLETE.h, TEXT)}
                  <Label u={u} x={ZERO + replete * PER + 17.4} y={top + 24.9} bold>
                    {replete}%
                  </Label>
                </div>
              )
            })}
            {bar(269.2, LEGEND, 19.4, 19.4, BAR_ORANGE)}
            <Label u={u} x={304} y={LEGEND + 3.1}>
              ID (n=104)
            </Label>
            {bar(461.6, LEGEND, 19.4, 19.4, TEXT)}
            <Label u={u} x={494.4} y={LEGEND + 3.1}>
              Iron replete (n=72)
            </Label>
          </>
        )
      }}
    </Figure>
  )
}

export default function Page7() {
  return (
    <>
      <IdentifyingHeader active={0} />
      <Body top={142.4} left={13}>
        <p>
          Findings from a US study suggest that a person’s history could help identify ID <Br />
          before pregnancy:
        </p>
      </Body>
      <Chart />
      <Callout left={37.5} top={422} w={869} h={83.9} text={17.4} outline={OUTLINE}>
        Where possible, <strong>consider treating confirmed ID before conception</strong> <Br />
        in people planning pregnancy.<Sup>8</Sup>
      </Callout>
      <Footnote left={21.2} top={516}>
        See{' '}
        <strong>
          <em>Learn more: menstruating individuals</em>
        </strong>{' '}
        for guidance on evaluating HMB.
      </Footnote>
    </>
  )
}

// The callout's hand-drawn outline, traced from the design (design px, in its 869 × 83.9 box)
// prettier-ignore
const OUTLINE = [
  [1.5, 38.7], [3, 33.8], [5.3, 28.2], [9, 21.6], [14, 14.2], [29.1, 5], [44.5, 3.3], [164.3, 6.2],
  [248.3, 7.3], [312.7, 7.7], [367.8, 8], [411.2, 7.7], [458, 7.3], [507.4, 6.6], [566.4, 5.8], [623.3, 5.6],
  [718.3, 4.4], [834.5, 0.9], [853.8, 4.1], [861.6, 14.5], [864.1, 21.5], [865.7, 28.1], [866.8, 33.8], [867.5, 38.9],
  [868.5, 44.5], [868.5, 50.2], [868.5, 55.8], [866.9, 62.6], [862.4, 69.9], [844.6, 77.5], [805.3, 82.7], [736.6, 82.4],
  [649.4, 80.7], [568.9, 78.8], [508.3, 77.6], [459.6, 77], [411.2, 76.3], [363.6, 76.3], [315.8, 75.5], [262.7, 75.3],
  [206, 74.4], [121.4, 74.3], [48.3, 75.5], [20.7, 68.7], [10.4, 61.9], [4.5, 55.7], [1.5, 50.3], [0.5, 45],
]
