import { Body, Br, List, Sup, Title, useSlide } from '../kit'

// Children, page 12: Management and treatment of severe or refractory IDA
export default function Page12() {
  const { fixed } = useSlide()
  return (
    <>
      <Title>
        Management and treatment of severe or refractory IDA<Sup>1</Sup>
      </Title>
      <Body className={fixed ? '' : 'pb-[22px]'}>
        <p>
          In children with <strong>severe IDA</strong>, defined as Hb &lt;7 g/dL:
        </p>
        <List
          items={[
            'identify and correct the underlying etiology',
            'promptly initiate oral iron therapy',
            'recheck CBC and reticulocytes at 7–10 days to assess hematologic response',
            <>
              recommend red cell transfusion alongside close monitoring if the child is <Br />
              clinically unstable; they should still receive iron for 3 months after transfusion
            </>,
            <>
              schedule follow-up at 1 week, 1 month, and 3 months with CBC and <Br />
              reticulocyte count, and iron studies at 3 months
            </>,
          ]}
        />
        <p>
          <strong>Refractory or persistent IDA</strong> is defined as IDA that persists beyond 3 months of iron <Br />
          supplementation or recurs within 2 years. Management should include:
        </p>
        <List
          items={[
            'confirmation of IDA diagnosis',
            'review of previous iron treatment and concurrent medication',
            'success or challenges in taking medication',
            're-evaluation of underlying etiology of IDA',
          ]}
        />
      </Body>
    </>
  )
}
