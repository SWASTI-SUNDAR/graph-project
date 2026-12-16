import { Br, LetterList, Sup, Title, useSlide } from './kit'

// Page 3: PALM causes of AUB. Left: the PALM letters (each box its own height, as designed); right: bullet points.
// Design px below.
const PALM = [
  { letter: 'P', rest: 'olyp', top: 97.55, h: 65.03 },
  { letter: 'A', rest: 'denomyosis', top: 164.39, h: 63.23 },
  { letter: 'L', rest: 'eiomyoma', top: 229.43, h: 52.39 },
  { letter: 'M', rest: 'alignancy/hyperplasia', top: 283.62, h: 64.13 },
]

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
    <Title capTop={37.94}>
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
      <ul className="absolute" style={{ left: d(374.85), top: d(93.86), fontSize: d(24), lineHeight: `${d(28.74)}px` }}>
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
