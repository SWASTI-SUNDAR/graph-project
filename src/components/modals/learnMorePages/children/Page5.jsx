import { Body, Br, List, Sup, Title, useSlide } from '../kit'

// Children, page 5: Prevention of ID in toddlers, children, and adolescents. Its paragraphs are a little closer than
// a whole line apart, so it all fits the screen.
export default function Page5() {
  const { fixed } = useSlide()
  return (
    <>
      <Title>
        Prevention of ID in toddlers, children, and adolescents<Sup>1</Sup>
      </Title>
      <Body gap={20} className={fixed ? '' : 'pb-[22px]'}>
        <p>
          Iron-fortified formula provides 5–9 mg/day of iron but cow’s milk (and plant-based <Br />
          milk) provides &lt;1 mg/day, meaning toddlers may be vulnerable in their second year.
        </p>
        <p>
          The American Academy of Pediatrics (AAP) advice in <strong>toddlers</strong> is to:
        </p>
        <List
          items={[
            'limit milk (cow or plant-based) to <24 oz/day from 1 to 5 years',
            'offer iron-rich foods',
            'switch from bottle to cup',
            <>
              warn parents about tantrums, and reassure them that cutting milk will <Br />
              increase what the child eats
            </>,
          ]}
        />
        <p>
          <strong>Children up to 5 years</strong> who are at nutritional risk can be referred to the Special <Br />
          Supplemental Nutrition Program for Women, Infants, and Children (WIC) run by the <Br />
          US Department of Agriculture (USDA).
        </p>
        <p>
          AAP also recommends iron-rich foods for <strong>school-aged children and adolescents</strong>, <Br />
          with extra attention around menarche and for vegetarian or vegan diets.
        </p>
      </Body>
    </>
  )
}
