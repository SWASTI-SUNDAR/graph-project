import { Body, Br, List, Notes, Sup, Title, useSlide } from '../kit'

// Children, page 10: Diagnosis and treatment of ID in children
export default function Page10() {
  const { fixed } = useSlide()
  return (
    <>
      <Title>Diagnosis and treatment of ID in children</Title>
      <Body className={fixed ? '' : 'pb-[22px]'}>
        <p>
          Unrecognized ID can progress to anemia (IDA), and more severe and/or chronic IDA <Br />
          may be associated with poorer outcomes.<Sup>1</Sup> Prompt diagnosis of ID therefore allows <Br />
          early intervention and potential mitigation of negative effects.<Sup>1,2</Sup>
        </p>
        <p>
          Examples of intervention include:<Sup>2</Sup>
        </p>
        <List items={['dietary counselling', 'iron supplementation']} />
        <p>
          The AAP treatment guidelines for ID and IDA suggest:<Sup>*,1</Sup>
        </p>
        <List
          items={[
            'young children: oral iron 3 mg/kg of elemental iron once daily as ferrous sulfate',
            'adolescents: 1 tablet of ferrous sulfate (65 mg elemental iron) once daily',
          ]}
        />
        <p>
          Oral iron is best administered on an empty stomach or with water; dairy, coffee, and <Br />
          tea products should be avoided as they reduce absorption.<Sup>1</Sup>
        </p>
        <Notes>
          *Iron therapy is recommended even in mild anemia, or ID without anemia.<Sup>1</Sup>
        </Notes>
      </Body>
    </>
  )
}
