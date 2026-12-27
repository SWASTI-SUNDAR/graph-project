import { BODY, Br, Sup, TITLE_BOTTOM, Title, useSlide } from '../kit'
import AapReport from './AapReport'

// Children, page 13: When to give IV iron: centred text on the left (27 px on 32.5 px lines), the AAP report panel on
// the right. Design px.
export default function Page13() {
  const { d, fixed } = useSlide()
  return (
    <>
      <Title>
        When to give IV iron<Sup>1</Sup>
      </Title>
      <div
        className={fixed ? 'flex items-start' : 'flex flex-col items-center gap-4 px-4 pt-4 pb-[22px]'}
        style={fixed ? { margin: `${d(109 - TITLE_BOTTOM)}px 0 0 ${d(BODY.left)}px`, gap: d(19) } : undefined}
      >
        <div
          className="text-center"
          style={
            fixed
              ? { width: d(445), paddingTop: d(11.7), fontSize: d(27), lineHeight: `${d(32.5)}px` }
              : { fontSize: 15, lineHeight: 1.4 }
          }
        >
          <p>
            Potential indications for IV iron <Br />
            therapy include treatment failure <Br />
            (e.g., incorrect dose or formulation <Br />
            of iron given), losses (e.g., <Br />
            menstrual blood loss), anatomic <Br />
            factors (e.g., a duodenal pathology), <Br />
            or excess hepcidin (e.g., from an <Br />
            inflammatory condition).
          </p>
          <p className="font-bold">
            Refer to the AAP guidelines, <Br />
            Table 5, for full indications for <Br />
            IV iron therapy.<Sup>1</Sup>
          </p>
        </div>
        <AapReport />
      </div>
    </>
  )
}
