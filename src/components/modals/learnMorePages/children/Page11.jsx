import { Body, Br, List, Notes, Scaled, Sup, Title, useSlide } from '../kit'

// Children, page 11: Treatment follow-up of IDA in children (its points in smaller text). Drawn a little smaller than
// designed, so it all fits the screen.
export default function Page11() {
  const { fixed } = useSlide()
  return (
    <>
      <Title>
        Treatment follow-up of IDA in children<Sup>*,1</Sup>
      </Title>
      <Scaled by={0.9}>
        <Body gap={23} className={fixed ? '' : 'pb-[22px]'}>
          <p>
            HCPs should re-evaluate patients after <strong>one month</strong> with CBC and reticulocyte count.
          </p>
          <List
            size={{ size: 20.4, line: 24.7 }}
            items={[
              <>
                Mild IDA (Hb ≥9 g/dL): normal Hb for age is expected within 4 weeks of therapeutic <Br />
                iron therapy
              </>,
              <>
                Moderate IDA (Hb 7–9 g/dL): an increment in Hb of ≥2 g/dL above baseline is expected <Br />
                within 4 weeks
              </>,
              <>
                In case of suboptimal response<Sup>†</Sup> underlying etiology should be reassessed, as should <Br />
                iron dosing
              </>,
              'If Hb normalizes, children should continue same therapeutic dose for a total of 3 months',
            ]}
          />
          <p>
            All children with IDA receiving therapeutic iron, whose diet has improved and/or <Br />
            who have had abnormal blood loss corrected, <strong>should achieve normal Hb within</strong> <Br />
            <strong>3 months</strong>, regardless of severity of IDA at diagnosis.
          </p>
          <p>
            At 3 months, recheck ferritin in all children. If ferritin is ≤20 ng/mL or ≤30 ng/mL, <Br />
            depending on age group, AAP recommends continuing iron supplementation for an <Br />
            <strong>additional 3 months</strong> and to reassess for ongoing ID and IDA clinical risk factors.
          </p>
          <Notes top={10}>
            *The AAP follow-up recommendations are specific to IDA; specific follow-up recommendations for ID without
            anemia <Br />
            in children are not provided.<Sup>1</Sup> <Sup>†</Sup>Suboptimal response: Mild IDA: failure to normalize
            Hb; Moderate-to-severe IDA: &lt;2 g/dL <Br />
            increase in Hb.
          </Notes>
        </Body>
      </Scaled>
    </>
  )
}
