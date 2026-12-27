import { Br, Notes, Panel, Scaled, Sup, TEAL, TITLE_BOTTOM, Title, useSlide } from '../kit'

// Children, page 7: Ferritin thresholds for ID by age groups: three panels (an age group, its threshold big in teal),
// a wide panel pointing to the menstruating individuals' section, footnotes. Drawn a little smaller than designed,
// so it all fits the screen. Design px.
const AGES = [
  {
    label: (
      <>
        9 months to 4 years<Sup>†‡</Sup>
      </>
    ),
    value: '20',
  },
  {
    label: (
      <>
        &gt;4 years, until <Br />
        adolescence<Sup>§</Sup>
      </>
    ),
    value: '20',
  },
  {
    label: (
      <>
        Nonmenstruating <Br />
        adolescents<Sup>¶</Sup>
      </>
    ),
    value: '30',
  },
]

export default function Page7() {
  const { d, fixed } = useSlide()
  const z = (n, phone) => (fixed ? d(n) : phone)

  return (
    <>
      <Title>
        Ferritin thresholds for ID by age groups<Sup>*,2</Sup>
      </Title>
      <Scaled by={0.95}>
        <div
          className={fixed ? 'flex flex-col items-center' : 'flex flex-col gap-2.5 px-4 pt-4'}
          style={fixed ? { marginTop: d(104 - TITLE_BOTTOM), gap: d(25) } : undefined}
        >
          <div className={fixed ? 'flex' : 'flex flex-col gap-2.5'} style={fixed ? { gap: d(31) } : undefined}>
            {AGES.map(({ label, value }, i) => (
              <Panel key={i} w={256} h={193} className="relative">
                {/* The age group: 24 px, top left; the threshold: its baseline 28.5 px over the panel's bottom */}
                <p
                  style={
                    fixed
                      ? { padding: `${d(7.5)}px 0 0 ${d(9.5)}px`, fontSize: d(24), lineHeight: `${d(28.8)}px` }
                      : { fontSize: 15, lineHeight: 1.35 }
                  }
                >
                  {label}
                </p>
                <p
                  className={`flex items-baseline leading-none ${fixed ? 'absolute' : 'mt-2'}`}
                  style={fixed ? { left: d(6.4), bottom: d(14.8) } : undefined}
                >
                  <span className="font-bold" style={{ color: TEAL, fontSize: z(89, 48) }}>
                    ≤{value}
                  </span>
                  <span className="font-bold" style={{ fontSize: z(26, 15), marginLeft: z(1, 2) }}>
                    ng/mL
                  </span>
                </p>
              </Panel>
            ))}
          </div>
          <Panel
            w={832}
            h={122}
            className="text-center"
            style={fixed ? { paddingTop: d(17.5), fontSize: d(24), lineHeight: `${d(28.8)}px` } : { fontSize: 15 }}
          >
            <p>Menstruating adolescents</p>
            <p>
              HMB is the most common cause of ID in female adolescents.<Sup>1</Sup>
            </p>
            <p style={{ color: TEAL }}>
              See the <strong>Menstruating individuals</strong> section for more.
            </p>
          </Panel>
        </div>
        <div style={fixed ? { marginLeft: d(16) } : { padding: '0 16px 22px' }}>
          <Notes top={26}>
            *Because of a lack of direct evidence, <em>specific</em> recommendations for children aged &gt;4 to
            adolescence (defined as <Br />
            age ≥11 years) and nonmenstruating adolescents were not developed. <Sup>†</Sup>Conditional recommendation
            based on low <Br />
            certainty in the evidence about effects. <Sup>‡</Sup>For children without known or suspected inflammation.{' '}
            <Sup>§</Sup>By indirectly applying <Br />
            evidence for young children. <Sup>¶</Sup>By indirectly applying evidence from menstruating adolescents and
            adult populations.
          </Notes>
        </div>
      </Scaled>
    </>
  )
}
