import { Br, Sup, Title, useSlide } from './kit'

// Page 1: What are AUB and HMB?
export default function Page1() {
  const { d, fixed } = useSlide()
  // The design's footnote numbers sit at cap height and add 3px under their line
  const note = fixed
    ? { display: 'inline-block', lineHeight: 0, verticalAlign: d(-12.67), top: d(-19.6) }
    : undefined

  return (
    <>
      <Title>What are AUB and HMB?</Title>
      <div
        className="[&_p+p]:mt-[var(--gap)]"
        style={
          fixed
            ? { '--gap': `${d(28)}px`, margin: `${d(64.5)}px ${d(45)}px 0 ${d(18)}px`, fontSize: d(24), lineHeight: `${d(28)}px` }
            : { '--gap': '0.9em', padding: '14px 16px 22px', fontSize: 15, lineHeight: 1.4 }
        }
      >
        <p>
          <strong>AUB</strong> is defined as bleeding from the uterus that is abnormal in regularity, volume, frequency,
          or duration, has been present for most of the preceding 6 months and occurs in the absence of pregnancy.
          <Sup style={note}>1</Sup> It is a common complaint encountered by healthcare professionals and may reflect an
          underlying pathology.
        </p>
        <p>
          <strong>HMB</strong> is defined as menstrual blood loss exceeding 80 mL per cycle <Br />
          or clinically excessive bleeding that interferes with a patient's physical, <Br />
          social, emotional, or material quality of life.
        </p>
        <p>
          <strong>HMB is a specific subtype of AUB</strong> and is an important cause of iron deficiency (ID).{' '}
          <br />
          In people with HMB, ID is often a consequence of ongoing menstrual blood loss, and a ferritin level of ≤50
          ng/mL supports a diagnosis of ID.<Sup style={note}>2–4</Sup>
        </p>
      </div>
    </>
  )
}
