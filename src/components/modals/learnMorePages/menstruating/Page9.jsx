import { Body, Br, List, Sup, Title, useSlide } from '../kit'

// Page 9: HMB treatment selection
export default function Page9() {
  const { fixed } = useSlide()
  return (
    <>
      <Title>HMB treatment selection</Title>
      <Body className={fixed ? '' : 'pb-[22px]'}>
        <p>
          Treatment selection should consider more than bleeding control. It should weigh up<Sup>3,8</Sup>:
        </p>
        <List
          items={[
            <>
              VTE risk (including personal or family history, thrombophilia, and <Br />
              concurrent anticoagulation)
            </>,
            'fertility plans',
            'patient preference',
            'side-effect profile',
            'other relevant indications or contraindications',
          ]}
        />
        <p>
          Treatment selection should be a <strong>shared decision</strong> with the patient.
        </p>
      </Body>
    </>
  )
}
