import { Body, Br, List, Sup, Title, useSlide } from '../kit'

// Children, page 1: Iron deficiency in children
export default function Page1() {
  const { fixed } = useSlide()
  return (
    <>
      <Title>Iron deficiency in children</Title>
      <Body className={fixed ? '' : 'pb-[22px]'}>
        <List
          items={[
            <>
              ID, defined as low total body iron stores, affects <strong>~30% of toddlers</strong> (aged <Br />
              ≥12 months to &lt;5 years) in the US<Sup>1,2</Sup>
            </>,
            <>
              Based on body weight (mg/kg), iron requirements in children are substantially <Br />
              higher than for adults because children have <strong>greater iron demands for</strong> <Br />
              <strong>growth</strong> and <strong>expansion of red cell mass</strong>
              <Sup>2</Sup>
            </>,
            <>
              Lower iron stores in children are not problematic if sufficient iron is available <Br />
              to meet these demands; however, it does lead to vulnerability to develop ID <Br />
              in settings of <strong>low dietary iron</strong> or <strong>blood loss</strong>
              <Sup>2</Sup>
            </>,
          ]}
        />
      </Body>
    </>
  )
}
