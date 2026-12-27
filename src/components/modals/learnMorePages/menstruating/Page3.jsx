import { Br, CONTENT_START, LettersAndBullets, Sup, Title, stack } from '../kit'

// Page 3: PALM causes of AUB. Left: the PALM letters; right: bullet points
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
  return (
    <>
      <Title>
        PALM causes of AUB<Sup>1–3</Sup>
      </Title>
      <LettersAndBullets
        rows={PALM}
        bullets={[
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
        ]}
      />
    </>
  )
}
