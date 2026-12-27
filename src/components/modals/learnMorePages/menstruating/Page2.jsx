import { Body, Br, LetterList, Sup, Title, stack, useSlide } from '../kit'

// Page 2: Causes of AUB. Two paragraphs, then the PALM-COEIN letters in two columns (design px below).
// The rows are a little shorter than in the design so that all five COEIN rows fit on the screen.
const GRID_TOP = 279
const PALM = stack(
  [
    { letter: 'P', rest: 'olyp' },
    { letter: 'A', rest: 'denomyosis' },
    { letter: 'L', rest: 'eiomyoma' },
    { letter: 'M', rest: 'alignancy/hyperplasia' },
  ],
  GRID_TOP,
)
const COEIN = stack(
  [
    { letter: 'C', rest: 'oagulopathy' },
    { letter: 'O', rest: 'vulatory dysfunction' },
    { letter: 'E', rest: 'ndometrial' },
    { letter: 'I', rest: 'atrogenic' },
    { letter: 'N', rest: 'ot yet classified' },
  ],
  GRID_TOP,
)

export default function Page2() {
  const { fixed } = useSlide()

  return (
    <>
      <Title>
        Causes of AUB<Sup>1–3</Sup>
      </Title>
      <Body className={fixed ? 'whitespace-nowrap' : ''}>
        <p>
          While treating ID is important, addressing the underlying cause of AUB is also <Br />
          essential to reduce ongoing blood loss and the risk of recurrent ID.
        </p>
        <p>
          The International Federation of Gynecology and Obstetrics (FIGO) classification <Br />
          provides a framework for identifying the possible causes of AUB; PALM-COEIN. <Br />
          PALM for structural causes and COEIN for nonstructural causes.
        </p>
      </Body>
      {fixed ? (
        <>
          <LetterList rows={PALM} x={121.9} />
          <LetterList rows={COEIN} x={495.9} />
        </>
      ) : (
        <div className="space-y-4 px-4 pb-[22px] pt-4">
          <LetterList rows={PALM} />
          <LetterList rows={COEIN} />
        </div>
      )}
    </>
  )
}
