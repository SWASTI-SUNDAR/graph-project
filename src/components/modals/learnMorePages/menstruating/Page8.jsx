import { Body, Br, List, Sup, Title, useSlide } from '../kit'

// Page 8: Treating and managing HMB
export default function Page8() {
  const { fixed } = useSlide()
  return (
    <>
      <Title>Treating and managing HMB</Title>
      <Body className={fixed ? '' : 'pb-[22px]'}>
        <p>
          Effective treatment options to address the underlying bleeding include<Sup>3</Sup>:
        </p>
        <List
          items={[
            [
              'Hormonal:',
              [
                'combined hormonal contraceptives (COCs, patch, vaginal ring)',
                'progestin-only options: high-dose oral progestin, DMPA injection',
                'LNG-IUS',
              ],
            ],
            'Nonhormonal: tranexamic acid',
            <>
              Surgical: considered when medical treatment fails and fertility preservation <Br />
              is not a priority
            </>,
          ]}
        />
        <p>
          Management of HMB should address <strong>both</strong> the ID <strong>and</strong> the underlying bleeding.
        </p>
      </Body>
    </>
  )
}
