import { BODY, Body, Br, Sup, Title, useSlide } from '../kit'

// Page 12: Resources. Its text is centred on the screen
export default function Page12() {
  const { fixed } = useSlide()
  return (
    <>
      <Title>Resources</Title>
      <Body right={BODY.left} className={`text-center ${fixed ? '' : 'pb-[22px]'}`}>
        <p>
          <strong>7-2-1: All You Need to Know About Periods</strong> is a podcast from the <Br />
          Foundation for Women &amp; Girls with Blood Disorders (FWGBD).<Sup>5</Sup>
        </p>
        <p>
          Each episode brings together hematology and gynecology experts to discuss <Br />
          HMB, ID, and bleeding disorder evaluation and management—practical, <Br />
          patient-facing context that complements the clinical guidance above for both <Br />
          providers and patients navigating an ID workup.
        </p>
      </Body>
    </>
  )
}
