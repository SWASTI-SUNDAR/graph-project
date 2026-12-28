import { Body, Br, List, Sup } from '../kit'
import { Below, Callout, Footnote, IdentifyingHeader } from './parts'

// Pregnant individuals, page 10: Identifying ID, after pregnancy: text, a callout, more text, a footnote. Design px;
// the footnote higher than designed, so it fits the screen.
export default function Page10() {
  return (
    <>
      <IdentifyingHeader active={3} />
      <Body top={143.4} left={13}>
        <p>
          Anemia (any cause) during pregnancy is associated with approximately 3× higher <Br />
          odds of postpartum anemia.<Sup>*,2</Sup>
        </p>
      </Body>
      <Callout left={29.4} top={224.3} w={885.4} h={90.1} text={21.5} outline={OUTLINE}>
        For patients who require IV iron, consider agreeing on a <strong>long-term</strong> <Br />
        <strong>monitoring and management plan</strong>.<Sup>8</Sup>
      </Callout>
      <Below>
        <Body top={344} left={13}>
          <p>
            The plan should make clear<Sup>8</Sup>:
          </p>
          <List
            items={[
              'when response will be reassessed (no sooner than 4 weeks after IV iron)',
              'whether an underlying cause (such as HMB) needs further evaluation',
            ]}
          />
        </Body>
      </Below>
      <Footnote left={21.2} top={515}>
        *Meta-analysis of 4 observational studies; anemia defined by Hb &lt;11 g/dL; iron status not reported.
      </Footnote>
    </>
  )
}

// The callout's hand-drawn outline, traced from the design (design px, in its 885.4 × 90.1 box)
// prettier-ignore
const OUTLINE = [
  [1.5, 41.7], [3.1, 36.1], [5.6, 30.1], [8.8, 23.7], [13.8, 15.9], [26.8, 5.8], [46.5, 3.9], [173.3, 6.6],
  [255.6, 7.7], [320.6, 8.7], [371.3, 8.7], [420.3, 8.6], [467, 7.7], [517.3, 7.2], [576.1, 6.5], [636.9, 5.6],
  [728.2, 4.6], [849.3, 1.2], [869.9, 4.4], [877.4, 14.6], [880.2, 22.5], [882.1, 29.7], [883.3, 36.3], [883.8, 42],
  [884.9, 47.6], [884.9, 53.7], [884.7, 60.4], [883.2, 67.8], [878.6, 75.1], [861.3, 83.1], [818.1, 88.8], [752.6, 88.4],
  [661.8, 86.6], [581.5, 84.6], [516.4, 83.3], [467, 82.4], [421.1, 82.3], [366.8, 81.6], [320.6, 81.4], [269.3, 80.4],
  [212.5, 80.1], [127.1, 79.5], [48.3, 81], [21.4, 73.9], [10.7, 66.5], [4.5, 60], [1.5, 53.9], [0.5, 48.1],
]
