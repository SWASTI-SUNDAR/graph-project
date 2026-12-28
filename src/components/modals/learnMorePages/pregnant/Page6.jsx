import { Body, Br, ORANGE, Sup, TEXT, Title } from '../kit'
import { Below, Figure, Footnote, Label } from './parts'

// Pregnant individuals, page 6: ID in pregnancy is common, and often unrecognized: text, a bar of the 175 individuals
// (nonanemic ID, IDA, iron replete) under a bracket over the iron deficient ones, more text, a footnote.
// Design px; all a little higher than designed (from the first line down), so it fits the screen.
const BAR = { w: 647.9, top: 43, h: 51.2 } // the bar, in the chart's box
const PARTS = [
  { share: 0.54, color: ORANGE },
  { share: 0.05, color: TEXT },
  { share: 0.41, color: '#d9d9d9' },
]

function Chart() {
  return (
    <Figure w={BAR.w} h={152} left={146.5} top={248.4}>
      {(u) => {
        const x = (share) => share * BAR.w
        const line = { position: 'absolute', background: TEXT }
        return (
          <>
            <Label u={u} x={95.2} y={4.1} bold>
              59% iron deficient
            </Label>
            {/* The bracket over the iron deficient (nonanemic ID and IDA) */}
            <span style={{ ...line, left: 0, top: u(26.6), width: u(382.8), height: u(2) }} />
            <span style={{ ...line, left: 0, top: u(26.6), width: u(2), height: u(13.3) }} />
            <span style={{ ...line, left: u(380.8), top: u(26.6), width: u(2), height: u(13.3) }} />
            {PARTS.map(({ share, color }, i) => {
              const before = PARTS.slice(0, i).reduce((sum, p) => sum + p.share, 0)
              return (
                <span
                  key={i}
                  className="absolute"
                  style={{
                    left: u(x(before)),
                    top: u(BAR.top),
                    width: u(x(share)),
                    height: u(BAR.h),
                    background: color,
                  }}
                />
              )
            })}
            <Label u={u} x={x(0.27)} y={49.1} align="center" bold color="white">
              54%
            </Label>
            <Label u={u} x={x(0.27)} y={71.6} align="center" color="white">
              nonanemic ID
            </Label>
            <Label u={u} x={x(0.795)} y={49.1} align="center" bold>
              41%
            </Label>
            <Label u={u} x={x(0.795)} y={71.6} align="center">
              iron replete
            </Label>
            {/* From the IDA part down to its label */}
            <span style={{ ...line, left: u(x(0.565) - 1.5), top: u(BAR.top + BAR.h), width: u(3), height: u(14.3) }} />
            <Label u={u} x={x(0.565)} y={113.6} align="center" bold>
              5% IDA
            </Label>
            <Label u={u} x={x(0.565)} y={135.1} size={17.2} align="center">
              the only group a CBC would detect
            </Label>
          </>
        )
      }}
    </Figure>
  )
}

export default function Page6() {
  return (
    <>
      <Title>
        ID in pregnancy is common, and often unrecognized<Sup>1</Sup>
      </Title>
      {/* Its longest line runs almost to the screen's right edge */}
      <Body top={100} left={13.4} right={-6}>
        <p>
          US and Canadian studies estimate ID affects 42–53% of pregnant individuals. Most <Br />
          are not anemic, so <strong>screening for anemia alone may miss most cases of ID</strong>.
        </p>
        <p>
          One US study screening 175 pregnant individuals at their first prenatal visit (&lt;13 weeks’ <Br />
          gestation)*, found that most cases of ID would have been missed by a CBC:
        </p>
      </Body>
      <Chart />
      <Below>
        <Body top={419.3} left={13.4}>
          <p>
            US guidelines recommend screening for anemia with a CBC in the first and third <Br />
            trimesters. However, a CBC cannot diagnose ID, which requires serum ferritin, and <Br />
            testing for ID is not routinely recommended in the absence of anemia.
          </p>
        </Body>
      </Below>
      <Footnote left={22.6} top={515}>
        *Single-center study; 71% white, 38% Hispanic.
      </Footnote>
    </>
  )
}
