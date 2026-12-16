import { Br, LetterList, Sup, Title, stack, useSlide } from './kit'

// Page 2: Causes of AUB. Two paragraphs, then the PALM-COEIN letters in two columns. Design px below.
// In the design the COEIN column runs past the bottom of the screen ("N" is cut off), so here the rows are a little
// shorter (same letters, words and spacing across), and both columns fit on the screen.
const ROW = { top: 285, h: 44.4, gap: 2.8 }
const PALM = stack(
  [
    { letter: 'P', rest: 'olyp' },
    { letter: 'A', rest: 'denomyosis' },
    { letter: 'L', rest: 'eiomyoma' },
    { letter: 'M', rest: 'alignancy/hyperplasia' },
  ],
  ROW.top,
  ROW.h,
  ROW.gap,
)
const COEIN = stack(
  [
    { letter: 'C', rest: 'oagulopathy' },
    { letter: 'O', rest: 'vulatory dysfunction' },
    { letter: 'E', rest: 'ndometrial' },
    { letter: 'I', rest: 'atrogenic' },
    { letter: 'N', rest: 'ot yet classified' },
  ],
  ROW.top,
  ROW.h,
  ROW.gap,
)
// The letter's capitals sit in the middle of these shorter boxes
const CAP_TOP = (ROW.h - 0.716 * 34) / 2

export default function Page2() {
  const { d, fixed } = useSlide()

  const title = (
    <Title capTop={37.94}>
      Causes of AUB<Sup>1–3</Sup>
    </Title>
  )

  const text = (
    <>
      <p>
        While treating ID is important, addressing the underlying cause of AUB is also <Br />
        essential to reduce ongoing blood loss and the risk of recurrent ID.
      </p>
      <p>
        The International Federation of Gynecology and Obstetrics (FIGO) classification <Br />
        provides a framework for identifying the possible causes of AUB; PALM-COEIN. <Br />
        PALM for structural causes and COEIN for nonstructural causes.
      </p>
    </>
  )

  if (!fixed) {
    return (
      <>
        {title}
        <div style={{ padding: '14px 16px 22px', fontSize: 15, lineHeight: 1.4 }}>
          <div className="space-y-[0.9em]">{text}</div>
          <div className="mt-4 space-y-4">
            <LetterList rows={PALM} />
            <LetterList rows={COEIN} />
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      {title}
      <div
        className="whitespace-nowrap [&_p+p]:mt-[var(--gap)]"
        style={{ '--gap': `${d(28.9)}px`, margin: `${d(27.9)}px 0 0 ${d(14.5)}px`, fontSize: d(24), lineHeight: `${d(28.9)}px` }}
      >
        {text}
      </div>
      <LetterList rows={PALM} x={121.9} capTop={CAP_TOP} />
      <LetterList rows={COEIN} x={495.9} capTop={CAP_TOP} />
    </>
  )
}
