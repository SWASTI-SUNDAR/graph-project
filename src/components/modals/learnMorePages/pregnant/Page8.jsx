import { Body, Br, List, Sup } from '../kit'
import { Callout, Footnote, IdentifyingHeader } from './parts'

// Pregnant individuals, page 8: Identifying ID, at the first prenatal visit (risk): smaller text, a callout, a
// footnote. Design px; the gaps a little smaller than designed, so it all fits the screen.
export default function Page8() {
  return (
    <>
      <IdentifyingHeader active={1} />
      {/* 20.6 px text; paragraphs 18 apart */}
      <Body top={145.5} left={12.9} scale={20.6 / 24} gap={21}>
        <p>
          In a US study of 175 pregnant individuals, three features were independently associated with ID <Br />
          during pregnancy<Sup>1</Sup>:
        </p>
        <List
          items={[
            'pica for ice (pagophagia)',
            'higher body mass index',
            'previous use of over-the-counter iron supplements',
          ]}
        />
        <p>
          However, combining these features in a prediction model identified ID only modestly well. <Br />
          <strong>The use of risk factors alone is therefore insufficient to reliably identify ID</strong>.
        </p>
        <p>
          Risk-based testing may also exacerbate health inequities. ID disproportionately affects historically <Br />
          marginalized populations, who may be less likely to be offered ferritin testing. For example, in this <Br />
          study, ID was more common in Hispanic than in non-Hispanic participants.<Sup>1</Sup>
        </p>
      </Body>
      <Callout left={54.9} top={431} w={834.2} h={72} text={17.7} size={20.6} line={24.6} outline={OUTLINE}>
        <strong>Consider measuring serum ferritin at the first prenatal visit,</strong> <Br />
        regardless of Hb level or individual risk factors.*
      </Callout>
      <Footnote left={21.1} top={515}>
        *Whether early screening improves maternal or neonatal outcomes is not yet established.<Sup>1</Sup>
      </Footnote>
    </>
  )
}

// The callout's hand-drawn outline, traced from the design (design px, in an 834.2 × 74.7 box; drawn a little flatter)
// prettier-ignore
const OUTLINE = [
  [1.3, 34.7], [2.8, 29.7], [5.1, 24.6], [8.3, 18.8], [12.5, 12.9], [22.9, 4.7], [39.7, 2], [157.3, 4.5],
  [238.3, 5.6], [293, 6.3], [348.8, 6.6], [394.3, 6.1], [440.4, 5.6], [489.4, 5.1], [541.7, 4.6], [609.6, 3.5],
  [699.6, 2.6], [800.3, 0.5], [821, 3.8], [827.5, 12.9], [829.6, 18.9], [831.1, 24.6], [832.2, 29.7], [832.9, 34.8],
  [833.7, 39.9], [833.7, 45], [833.6, 49.9], [832, 56], [827.4, 62.3], [811, 68.9], [772.7, 73.5], [704.4, 73.3],
  [621.5, 71.8], [543.5, 70.1], [487.7, 69.1], [438.6, 68.2], [394.6, 68.1], [351.2, 67.7], [304.2, 67], [256.5, 67],
  [195.7, 66.2], [116.3, 66.2], [45.9, 67.1], [20.3, 61.2], [10.9, 55.4], [5.3, 50.3], [1.8, 45.3], [0.5, 39.9],
].map(([x, y]) => [x, +((y * 72) / 74.7).toFixed(1)])
