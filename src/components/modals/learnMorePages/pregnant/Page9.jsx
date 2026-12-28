import { Body, Br, Sup } from '../kit'
import { Callout, Footnote, IdentifyingHeader } from './parts'

// Pregnant individuals, page 9: Identifying ID, during pregnancy: text, a callout, a footnote. Design px; the
// footnote higher than designed, so it fits the screen.
export default function Page9() {
  return (
    <>
      <IdentifyingHeader active={2} />
      <Body top={142.4} left={14}>
        <p>
          ID becomes more common as pregnancy progresses, and patients who are iron <Br />
          sufficient early in pregnancy <strong>may develop ID later</strong>.<Sup>1</Sup> In a prospective cohort of
          629 <Br />
          low-risk pregnancies,* around half were iron deficient by 33 weeks’ gestation.<Sup>9</Sup>
        </p>
        <p>
          <strong>When ID develops later, IV iron may still correct it before delivery</strong>. In a <Br />
          prospective single-arm US study of pregnant individuals with IDA, a single IV iron <Br />
          dose, which was given mostly in the third trimester, was associated with a mean Hb <Br />
          increase of 1.3 g/dL by delivery.<Sup>10</Sup>
        </p>
      </Body>
      <Callout left={29.4} top={390.1} w={885.4} h={81.9} text={16.4} outline={OUTLINE}>
        <strong>Consider repeat testing early enough to allow time for</strong> <Br />
        <strong>IV iron treatment</strong>
        <Sup>11</Sup> before delivery, if needed.
      </Callout>
      <Footnote left={21.2} top={515}>
        *Women with anemia were excluded at the first prenatal visit.
      </Footnote>
    </>
  )
}

// The callout's hand-drawn outline, traced from the design (design px, in its 885.4 × 81.9 box)
// prettier-ignore
const OUTLINE = [
  [1.5, 37.6], [3.1, 32.8], [5.6, 27.1], [9.2, 21], [14, 14.2], [28.4, 5.2], [45.6, 3.3], [168.2, 6],
  [251.8, 7.2], [319.8, 7.7], [370.5, 7.7], [418.9, 7.7], [467.3, 7.1], [516.9, 6.6], [573.2, 5.6], [645.6, 5.2],
  [734.6, 4.1], [850.8, 0.9], [869.6, 4], [877.5, 13.3], [880.2, 21], [882, 27], [883.2, 32.8], [883.8, 37.9],
  [884.9, 43.5], [884.9, 49.1], [884.8, 54.5], [883.4, 60.9], [878.8, 67.8], [861.7, 75.5], [820.1, 80.6], [748.1, 80.4],
  [658.9, 78.7], [579.7, 77], [517.4, 75.6], [467, 75.2], [416.7, 74.3], [370.5, 74.2], [322.5, 73.8], [268.3, 73.2],
  [212.3, 72.7], [126, 72.3], [49.5, 73.5], [21.3, 67.2], [11.5, 61], [5, 55], [1.5, 49.1], [0.5, 44],
]
