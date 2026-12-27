import { BODY, Br, Sup, TITLE_BOTTOM, Title, useSlide } from '../kit'
import AapReport from './AapReport'

// Children, page 9: Normal laboratory ranges in children: centred text on the left (27 px on 32.5 px lines), the AAP
// report panel on the right. Design px.
export default function Page9() {
  const { d, fixed } = useSlide()
  return (
    <>
      <Title>
        Normal laboratory ranges in children<Sup>1,3,5</Sup>
      </Title>
      <div
        className={fixed ? 'flex items-start' : 'flex flex-col items-center gap-4 px-4 pt-4 pb-[22px]'}
        style={fixed ? { margin: `${d(109 - TITLE_BOTTOM)}px 0 0 ${d(BODY.left)}px`, gap: d(10) } : undefined}
      >
        <div
          className="text-center"
          style={
            fixed ? { width: d(460), fontSize: d(27), lineHeight: `${d(32.5)}px` } : { fontSize: 15, lineHeight: 1.4 }
          }
        >
          <p>
            A normal Hb or MCV changes <Br />
            throughout childhood. Hb is high at <Br />
            birth, falls to a natural low point at <Br />
            ~2 months, then rises gradually <Br />
            throughout childhood.<Sup>3,5</Sup> MCV is also <Br />
            naturally lower in young children.<Sup>1</Sup> <Br />
            Lab and EHR ranges may not reflect <Br />
            these differences; ranges defined for <Br />
            older ages are often inappropriate <Br />
            for young children.<Sup>3</Sup>
          </p>
          <p className="font-bold">
            Refer to the AAP guidelines, <Br />
            Table 1, for reference ranges.<Sup>1</Sup>
          </p>
        </div>
        <AapReport />
      </div>
    </>
  )
}
