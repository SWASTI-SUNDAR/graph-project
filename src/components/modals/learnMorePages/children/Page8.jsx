import { Body, Br, List, Sup, Title, useSlide } from '../kit'

// Children, page 8: Children with inflammation
export default function Page8() {
  const { fixed } = useSlide()
  return (
    <>
      <Title>Children with inflammation</Title>
      <Body className={fixed ? '' : 'pb-[22px]'}>
        <p>
          Serum ferritin is an acute-phase reactant, limiting its usefulness for the diagnosis of <Br />
          ID in states of infection or inflammation.<Sup>3</Sup>
        </p>
        <p>
          The ASH guidance on identifying ID in children therefore applies to those without <Br />
          known or suspected inflammation. A higher serum ferritin threshold may be required in <Br />
          children with inflammation.<Sup>2</Sup>
        </p>
        <p>
          Common causes of inflammation that can raise ferritin in children include<Sup>1</Sup>:
        </p>
        <List
          items={[
            'acute infection',
            'chronic infection',
            'inflammatory bowel disease',
            'rheumatologic disorders',
            'chronic kidney disease',
          ]}
        />
      </Body>
    </>
  )
}
