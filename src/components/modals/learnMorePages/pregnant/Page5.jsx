import { Body, Br, List, Sup, Title } from '../kit'
import { Footnote } from './parts'

// Pregnant individuals, page 5: Iron and the developing brain. Design px; the footnote a little higher than designed,
// so it fits the screen.
export default function Page5() {
  return (
    <>
      <Title>Iron and the developing brain</Title>
      <Body top={117} left={13}>
        <p>
          Beyond its role in Hb synthesis, iron supports myelination, neurotransmitter <Br />
          production, and energy metabolism in the developing brain,<Sup>4,5</Sup> processes that may be <Br />
          affected by ID.
        </p>
        <p>Studies have evaluated the impact of ID on the developing brain.*</p>
        <List
          items={[
            <>
              In a systematic review, 12 of 20 neurodevelopmental studies found better <Br />
              outcomes in children whose mothers had higher iron status in pregnancy<Sup>4</Sup>
            </>,
            <>
              In a prospective cohort study, nonanemic ID in early pregnancy was associated <Br />
              with poorer language and motor development in children at 2 years<Sup>5</Sup>
            </>,
            <>
              In a cohort study, infants with fetal–neonatal ID<Sup>†</Sup> did not show brain-response <Br />
              evidence of recognizing their mother’s voice at 2 months, unlike <Br />
              iron-sufficient infants<Sup>6</Sup>
            </>,
          ]}
        />
      </Body>
      <Footnote left={21} top={500} line={16.4}>
        *Findings are associations from heterogeneous studies. Routine antenatal iron supplementation has not been shown
        to improve <Br />
        infant neurodevelopment.<Sup>7</Sup> <Sup>†</Sup>Defined as high cord blood zinc protoporphyrin/heme ratio
        (&gt;118 μmol/mol).
      </Footnote>
    </>
  )
}
