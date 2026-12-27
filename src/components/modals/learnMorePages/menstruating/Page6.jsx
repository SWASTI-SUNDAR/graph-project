import { Body, Br, List, Sup, Title, useSlide } from '../kit'

// Page 6: Recognizing HMB
export default function Page6() {
  const { fixed } = useSlide()
  return (
    <>
      <Title>
        Recognizing HMB<Sup>2,3</Sup>
      </Title>
      <Body className={fixed ? '' : 'pb-[22px]'}>
        <p>
          Patients may not provide specific details on their menstrual bleeding unless asked. <Br />
          Ask about each part of the 7-2-1 rule directly, as well as taking a history.
          <br />
          For example:
        </p>
        <List
          items={[
            'Do you need to change a pad or tampon every 2 hours or less?',
            'Does your period usually last longer than 7 days?',
            'Are you passing blood clots at least 1 inch (2.5 cm) wide?',
            'Do you know if you have a history of low ferritin?',
          ]}
        />
        <p>
          Bleeding disorders appear to be more common in adolescents with HMB than <Br />
          in adults.<Sup>6</Sup> HMB may be the first or only sign of an underlying bleeding disorder in <Br />
          adolescents, so a structured bleeding history is particularly important.<Sup>7</Sup>
        </p>
      </Body>
    </>
  )
}
