import { Body, Br, Sup, Title, useSlide } from '../kit'

// Pregnant individuals, page 1: Why does ID matter in pregnancy? Maternal outcomes. Design px.
export default function Page1() {
  const { d, fixed } = useSlide()
  return (
    <>
      <Title sub="Maternal outcomes">Why does ID matter in pregnancy?</Title>
      <Body top={140} left={31} className={fixed ? '' : 'pb-[22px]'}>
        <p>ID is the leading cause of anemia in pregnancy.</p>
        <p>
          Pregnancy increases vulnerability to ID because of higher iron requirements, <Br />
          and physiological hemodilution lowers Hb concentration. Obstetric bleeding can <Br />
          further worsen ID.<Sup>1</Sup>
        </p>
        {/* Further down than a line, as designed */}
        <p style={fixed ? { marginTop: d(42.8) } : undefined}>
          Even without anemia, ID in pregnancy can contribute to fatigue, impaired quality <Br />
          of life, and a higher risk of anemia as pregnancy advances.<Sup>1</Sup>
        </p>
      </Body>
    </>
  )
}
