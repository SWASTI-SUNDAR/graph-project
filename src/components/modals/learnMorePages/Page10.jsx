import { Body, Br, ORANGE, Sup, TEXT, Title, useSlide } from './kit'

// Page 10: VTE risk with hormonal HMB treatments: text, a two-column table (no increased / increased risk), text,
// footnotes. The fullest page: to fit the screen, everything under the title is drawn at F of the design's size, and
// the bigger gaps are a little tighter than designed.
const F = 0.95

const NO_RISK = [
  ['LNG-IUS', '†'],
  ['Low-dose POP', '†'],
  ['Subdermal implant', '†'],
]
const RISK = [
  ['COC', '‡§'],
  ['Vaginal ring', '‡'],
  ['Transdermal patch', '‡'],
  ['Injectable DMPA', '†'],
  ['High-dose POP for menstrual bleeding', '†'],
]

// Warning sign of the design: a rounded triangle outline with a "!", white
function Warning({ style }) {
  return (
    <svg viewBox="0 0 62 52" style={style} fill="none" aria-hidden="true">
      <path
        d="M26.7 6.5Q31 .5 35.3 6.5L58 44Q61 50 54 50H8Q1 50 4 44Z"
        stroke="#fff"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d="M27.4 14.5Q31 11 34.6 14.5L32.4 32.5Q31 34 29.6 32.5Z" fill="#fff" />
      <circle cx="31" cy="41" r="3.4" fill="#fff" />
    </svg>
  )
}

export default function Page10() {
  const { d, fixed } = useSlide()
  // design px (times F) on big screens; px on phones
  const z = (n, phone) => (fixed ? d(n * F) : phone)
  const head = { height: z(46, 40), fontSize: z(20, 13) }
  const cell = {
    fontSize: z(20, 13),
    lineHeight: fixed ? `${z(26)}px` : 1.5,
    padding: fixed ? `${z(1.6)}px 0 ${z(1)}px ${z(8.8)}px` : '5px 0 6px 8px',
  }
  const items = (list) => (
    <ul>
      {list.map(([text, notes]) => (
        <li key={text}>
          {text}
          <Sup>{notes}</Sup>
        </li>
      ))}
    </ul>
  )

  return (
    <>
      <Title>
        VTE risk with hormonal HMB treatments<Sup>8</Sup>
      </Title>
      <Body scale={F} className={fixed ? '' : 'pb-[22px]'}>
        <p>
          Baseline VTE risk in menstruating individuals without hormone exposure is low <Br />
          (~1.9–3.7 per 10,000 person-years). For most individuals without additional risk <Br />
          factors, absolute VTE risk with contraception remains low, but does vary by <Br />
          contraceptive method.
        </p>

        <figure style={fixed ? { marginTop: z(12.12), marginLeft: z(3.8), width: z(876) } : { marginTop: 14 }}>
          <figcaption
            className="text-center font-bold"
            style={{ fontSize: z(20, 13), lineHeight: fixed ? `${z(24)}px` : 1.3, marginBottom: fixed ? 0 : 6 }}
          >
            Adjusted relative risk of VTE vs nonusers by contraception type*
          </figcaption>
          <table className="w-full table-fixed border-collapse" style={{ border: `1px solid ${TEXT}` }}>
            <thead>
              <tr className="text-white">
                <th className="p-0 text-left font-bold" style={{ background: TEXT }}>
                  <div
                    className="flex items-center leading-none"
                    style={{ ...head, paddingLeft: z(12.3, 8), gap: z(10.8, 6) }}
                  >
                    <img src="/images/icons/tick.png" alt="" aria-hidden="true" style={{ width: z(35.7, 20) }} />
                    No increased VTE risk
                  </div>
                </th>
                <th className="p-0 text-left font-bold" style={{ background: ORANGE }}>
                  <div
                    className="flex items-center leading-none"
                    style={{ ...head, paddingLeft: z(8.2, 7), gap: z(7, 5) }}
                  >
                    <Warning style={{ width: z(42.5, 24), height: z(35.7, 20), flexShrink: 0 }} />
                    Increased VTE risk
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="align-top">
                <td style={cell}>{items(NO_RISK)}</td>
                <td style={{ ...cell, borderLeft: `1px solid ${TEXT}` }}>{items(RISK)}</td>
              </tr>
            </tbody>
          </table>
        </figure>

        <p style={{ marginTop: z(10.47, 14) }}>
          Where other risk factors are present, specialist input is recommended before <Br />
          starting hormonal treatment.
        </p>

        <div
          style={
            fixed
              ? { marginTop: d(6.87), marginLeft: d(12.3), fontSize: d(14.4), lineHeight: `${d(17.3)}px` }
              : { marginTop: 14, fontSize: 12, lineHeight: 1.4 }
          }
        >
          *Adjusted RRs from Danish cohort studies (COC, patch, ring, implant), a meta-analysis (LNG-IUS, low-dose{' '}
          <Br />
          POP, DMPA), and case-control studies (high-dose POP). <Sup>†</Sup>Progestin-only contraceptive. <Sup>‡</Sup>
          Combined hormonal <Br />
          contraceptive. <Sup>§</Sup>Overall (includes first, second, third, and fourth/unclassified generations).
        </div>
      </Body>
    </>
  )
}
