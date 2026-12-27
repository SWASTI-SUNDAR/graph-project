import { Body, Br, ORANGE, Sup, TEXT, Title, useSlide } from '../kit'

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
      <Body scale={F} className={fixed ? "" : "pb-[22px]"}>
        <p>
          Baseline VTE risk in menstruating individuals without hormone exposure
          is low <Br />
          (~1.9–3.7 per 10,000 person-years). For most individuals without
          additional risk <Br />
          factors, absolute VTE risk with contraception remains low, but does
          vary by <Br />
          contraceptive method.
        </p>

        <figure
          style={
            fixed
              ? { marginTop: z(12.12), marginLeft: z(3.8), width: z(876) }
              : { marginTop: 14 }
          }
        >
          <figcaption
            className="text-center font-bold"
            style={{
              fontSize: z(20, 13),
              lineHeight: fixed ? `${z(24)}px` : 1.3,
              marginBottom: fixed ? 0 : 6,
            }}
          >
            Adjusted relative risk of VTE vs nonusers by contraception type*
          </figcaption>
          {/* Two columns, each its heading over its list; narrow phones stack them, so a heading fits on one line */}
          <div
            className={`grid border ${fixed ? "grid-cols-2" : "min-[400px]:grid-cols-2"}`}
            style={{ borderColor: TEXT }}
          >
            <section>
              <h4
                className="flex items-center font-bold leading-none text-white"
                style={{
                  ...head,
                  background: TEXT,
                  paddingLeft: z(12.3, 8),
                  gap: z(10.8, 6),
                }}
              >
                <img
                  src="/images/icons/tick.png"
                  alt=""
                  aria-hidden="true"
                  style={{ width: z(35.7, 20) }}
                />
                No increased VTE risk
              </h4>
              <div style={cell}>{items(NO_RISK)}</div>
            </section>
            <section
              className={
                fixed
                  ? "border-l"
                  : "border-t min-[400px]:border-t-0 min-[400px]:border-l"
              }
              style={{ borderColor: TEXT }}
            >
              <h4
                className="flex items-center font-bold leading-none text-white"
                style={{
                  ...head,
                  background: ORANGE,
                  paddingLeft: z(7.4, 7),
                  gap: z(6.2, 5),
                }}
              >
                {/* The design's sign is 42.5 x 35.7: the image (52 x 44) has a clear 1 px edge round it, so it is drawn
                    a little bigger, and its padding and gap are that edge less */}
                <img
                  src="/images/icons/!icon.png"
                  alt=""
                  aria-hidden="true"
                  className="shrink-0"
                  style={{ width: z(44.2, 25) }}
                />
                Increased VTE risk
              </h4>
              <div style={cell}>{items(RISK)}</div>
            </section>
          </div>
        </figure>

        <p style={{ marginTop: z(10.47, 14) }}>
          Where other risk factors are present, specialist input is recommended
          before <Br />
          starting hormonal treatment.
        </p>

        <div
          style={
            fixed
              ? {
                  marginTop: d(6.87),
                  marginLeft: d(12.3),
                  fontSize: d(14.4),
                  lineHeight: `${d(17.3)}px`,
                }
              : { marginTop: 14, fontSize: 12, lineHeight: 1.4 }
          }
        >
          *Adjusted RRs from Danish cohort studies (COC, patch, ring, implant),
          a meta-analysis (LNG-IUS, low-dose <Br />
          POP, DMPA), and case-control studies (high-dose POP). <Sup>†</Sup>
          Progestin-only contraceptive. <Sup>‡</Sup>
          Combined hormonal <Br />
          contraceptive. <Sup>§</Sup>Overall (includes first, second, third, and
          fourth/unclassified generations).
        </div>
      </Body>
    </>
  );
}
