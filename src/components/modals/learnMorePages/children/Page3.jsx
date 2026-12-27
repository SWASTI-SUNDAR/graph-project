import { Body, Br, List, Sup, Title, useSlide } from '../kit'

// Children, page 3: Consequences of ID in children and adolescents (its "o" point in smaller text)
export default function Page3() {
  const { fixed } = useSlide()
  return (
    <>
      <Title>
        Consequences of ID in children and adolescents<Sup>1–3</Sup>
      </Title>
      <Body className={fixed ? '' : 'pb-[22px]'}>
        <p>ID is a multisystem condition with a wide range of clinical features, including:</p>
        <List
          subSize={{ size: 20.4, line: 24.5 }}
          items={[
            [
              'Poor neurological development',
              [
                <>
                  Animal studies have shown iron is essential for brain development, including <Br />
                  myelination, monoamine neurotransmitter function, neuronal and glial energy <Br />
                  metabolism, and hippocampal dendritogenesis<Sup>3</Sup>
                </>,
              ],
            ],
            'Worse cognition',
            'Impact on cardiac and immunologic functioning',
            'Increased fatigue (in older children and adolescents)',
            'Decreased physical performance (in older children and adolescents)',
          ]}
        />
      </Body>
    </>
  )
}
