import { Body, Br, List, Sup, Title, useSlide } from '../kit'

// Page 7: Recognizing underlying bleeding disorders
export default function Page7() {
  const { fixed } = useSlide()
  return (
    <>
      <Title>
        Recognizing underlying bleeding disorders<Sup>2,3</Sup>
      </Title>
      <Body className={fixed ? '' : 'pb-[22px]'}>
        <p>
          Consider further evaluation, including hematology referral and/or von Willebrand <Br />
          factor testing, if any of the following are present:
        </p>
        <List
          items={[
            'Long-standing HMB or HMB that has been present since menarche',
            ['One of:', ['postpartum hemorrhage', 'surgery-related bleeding', 'bleeding associated with dental work']],
            [
              'Two or more of:',
              [
                'bruising 1–2 times per month',
                'nosebleeds 1–2 times per month',
                'frequent gum bleeding',
                'family history of bleeding symptoms',
              ],
            ],
          ]}
        />
      </Body>
    </>
  )
}
