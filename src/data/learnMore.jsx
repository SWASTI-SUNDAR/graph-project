// "Learn more" slides (the graph page's Learn more button opens them as a carousel), in order.
// body: the slide's paragraphs. Line breaks marked {' '}<Br /> are the design's own; they apply on big screens only
// (on phones the text just wraps).
export const Br = () => <br className="max-lg:hidden" />

export const slides = [
  {
    title: 'What are AUB and HMB?',
    body: (
      <>
        <p>
          <strong>AUB</strong> is defined as bleeding from the uterus that is abnormal in regularity, volume, frequency,
          or duration, has been present for most of the preceding 6 months and occurs in the absence of pregnancy.
          <sup>1</sup> It is a common complaint encountered by healthcare professionals and may reflect an underlying
          pathology.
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
          ng/mL supports a diagnosis of ID.<sup>2–4</sup>
        </p>
      </>
    ),
  },
]
