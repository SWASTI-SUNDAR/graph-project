import { Body, Br, Sup, Title, useSlide } from '../kit'

// Pregnant individuals, page 3: Why does ID matter in pregnancy? Infant outcomes. Design px.
export default function Page3() {
  const { fixed } = useSlide()
  return (
    <>
      <Title sub="Infant outcomes">Why does ID matter in pregnancy?</Title>
      <Body top={140} left={31} className={fixed ? '' : 'pb-[22px]'}>
        <p>Maternal anemia may also have an adverse impact on birth and infant outcomes.</p>
        <p>
          In a different, nationwide US cohort of 73,586 commercially insured pregnancies, <Br />
          first-trimester anemia (any cause) was associated with an 18–19% higher adjusted <Br />
          risk of spontaneous and medically indicated preterm birth vs no anemia.<Sup>3</Sup>
        </p>
      </Body>
    </>
  )
}
