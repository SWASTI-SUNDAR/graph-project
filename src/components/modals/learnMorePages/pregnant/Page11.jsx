import { Body, Br, List, Sup, Title, useSlide } from '../kit'

// Pregnant individuals, page 11: Building the pathway across care teams. Design px.
export default function Page11() {
  const { fixed } = useSlide()
  return (
    <>
      <Title>
        Building the pathway across care teams<Sup>1</Sup>
      </Title>
      <Body top={115.8} left={13.5} className={fixed ? '' : 'pb-[22px]'}>
        <p>
          Testing and treating ID at each stage, from before pregnancy to after delivery, <Br />
          depends on <strong>coordinated care</strong>. ID in pregnancy is often missed because:
        </p>
        <List
          items={[
            'iron studies (ferritin, transferrin saturation) are not routinely ordered',
            <>
              laboratory reference ranges often do not reflect diagnostic thresholds for ID in <Br />
              pregnant individuals
            </>,
            'tests are not always covered by insurance',
          ]}
        />
        <p>
          <strong>Consider system-level measures to ensure timely access to IV iron</strong>, such as<Sup>12</Sup>:
        </p>
        <List items={['dedicated infusion chairs', 'rapid-infusion formulation', 'single-dose formulations']} />
      </Body>
    </>
  )
}
