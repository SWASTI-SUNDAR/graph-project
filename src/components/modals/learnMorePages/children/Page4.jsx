import { Br, Notes, Scaled, Sup, TITLE_BOTTOM, Title, TitledPanel, useSlide } from '../kit'

// Children, page 4: Prevention of ID in infants: three grey panels and a footnote. Drawn a little smaller than
// designed, so it all fits the screen. Design px.
const TOP = 93 // the panels' top
const HEAD = { size: 26.5, line: 32 }
const TEXT = { size: 20.4, line: 24.5 }

export default function Page4() {
  const { d, fixed } = useSlide()
  const panel = { head: HEAD, text: TEXT, top: 7.8, gap: 16.5 }
  return (
    <>
      <Title>
        Prevention of ID in infants<Sup>1,3,4</Sup>
      </Title>
      <Scaled by={0.9}>
        <div
          className={fixed ? 'flex flex-col items-center' : 'flex flex-col gap-2.5 px-4 pt-4'}
          style={fixed ? { marginTop: d(TOP - TITLE_BOTTOM), gap: d(19) } : undefined}
        >
          <div className={fixed ? 'flex' : 'flex flex-col gap-2.5'} style={fixed ? { gap: d(13) } : undefined}>
            <TitledPanel w={517} h={309} heading="First 4–6 months of life" {...panel}>
              Breast milk itself contains little iron. Most newborns <Br />
              have sufficient iron stored in their bodies, but iron <Br />
              status depends on gestational age, maternal iron <Br />
              status, and timing of umbilical cord clamping.* <strong>Iron</strong> <Br />
              <strong>supplementation is recommended</strong> (1 mg/kg/day) <strong>in</strong> <Br />
              <strong>exclusively breastfed babies by 4 months</strong>, though <Br />
              caregivers may wait until 6 months when <Br />
              iron-containing foods are introduced. Infants on <Br />
              iron-fortified formula, before complementary foods <Br />
              are introduced, don’t need iron supplementation.
            </TitledPanel>
            <TitledPanel w={305} h={309} heading="6 months onwards" {...panel}>
              Infants require a dietary source <Br />
              of iron outside of breast milk <Br />
              because of rapid growth – <strong>iron</strong> <Br />
              <strong>requirements per kg of body</strong> <Br />
              <strong>weight are higher at 6–24</strong> <Br />
              <strong>months than at any other</strong> <Br />
              <strong>period of life</strong>. This can be met <Br />
              through iron-rich foods, iron-
              <Br />
              fortified cereals, or iron <Br />
              supplement drops.
            </TitledPanel>
          </div>
          <TitledPanel w={834} h={117} heading="Preterm infants" {...panel} top={5.8}>
            Pre-term infants on full enteral feeds <strong>should receive iron fortification or</strong> <Br />
            <strong>supplementation by 2 weeks of life</strong> to increase iron intake to 2–3 mg/kg/day.
          </TitledPanel>
        </div>
        <div style={fixed ? { marginLeft: d(20) } : { padding: '0 16px 22px' }}>
          <Notes top={18}>
            *Delayed umbilical cord clamping improves iron status of infants.<Sup>3</Sup>
          </Notes>
        </div>
      </Scaled>
    </>
  )
}
