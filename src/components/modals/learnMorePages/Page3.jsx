import { BODY, Br, CONTENT_START, LetterList, Sup, Title, stack, useSlide } from './kit'

// Page 3: PALM causes of AUB. Left: the PALM letters; right: bullet points. Both start where every page's content
// starts (design px below).
const PALM = stack(
  [
    { letter: 'P', rest: 'olyp' },
    { letter: 'A', rest: 'denomyosis' },
    { letter: 'L', rest: 'eiomyoma' },
    { letter: 'M', rest: 'alignancy/hyperplasia' },
  ],
  CONTENT_START,
)

export default function Page3() {
  const { d, fixed } = useSlide()

  const bullets = [
    <>
      PALM causes are typically identified through <Br />
      imaging and/or histopathology
    </>,
    <>
      As multiple causes can coexist, identifying one <Br />
      cause does not exclude others
    </>,
    <>
      Structural causes of AUB (PALM) become more <Br />
      common with age, and clinical assessment alone <Br />
      may miss them
    </>,
    <>
      In a study of perimenopausal women with AUB, <Br />
      histology identified more cases of structural <Br />
      pathology than clinical assessment alone, <Br />
      particularly malignancy/hyperplasia and <Br />
      coexisting adenomyosis and leiomyoma<Sup>1</Sup>
    </>,
  ]

  const title = (
    <Title>
      PALM causes of AUB<Sup>1–3</Sup>
    </Title>
  )

  if (!fixed) {
    return (
      <>
        {title}
        <div style={{ padding: '14px 16px 22px', fontSize: 15, lineHeight: 1.4 }}>
          <LetterList rows={PALM} />
          <ul className="mt-4 list-disc space-y-1.5 pl-5">
            {bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>
      </>
    )
  }

  return (
    <>
      {title}
      <LetterList rows={PALM} x={22.58} />
      <ul
        className="absolute"
        style={{ left: d(374.85), top: d(CONTENT_START), fontSize: d(BODY.size), lineHeight: `${d(BODY.line)}px` }}
      >
        {bullets.map((b, i) => (
          <li key={i} className="relative whitespace-nowrap" style={{ paddingLeft: d(34.32) }}>
            <span className="absolute" style={{ left: d(-1.4) }} aria-hidden="true">
              •
            </span>
            {b}
          </li>
        ))}
      </ul>
    </>
  )
}
