import { Body, Br, Scaled, Sup, Title, TitledPanel, useSlide } from '../kit'

// Children, page 6: Screening for ID and IDA: text, five grey panels, a footnote in a dashed box. Drawn a little
// smaller than designed, so it all fits the screen. Design px.
const HEAD = { size: 23.5, line: 30 }
const TEXT = { size: 18.5, line: 22.7 }

export default function Page6() {
  const { d, fixed } = useSlide()
  const panel = { head: HEAD, text: TEXT, top: 6.7, middle: true }
  const row = fixed ? 'flex justify-center' : 'flex flex-col gap-2.5'
  return (
    <>
      <Title>
        Screening for ID and IDA<Sup>1</Sup>
      </Title>
      <Scaled by={0.9}>
        <Body>
          <p>
            Universal ID and IDA screening (CBC plus serum ferritin) is recommended by the AAP <Br />
            for all infants and young children aged 9–18 months.*
          </p>
        </Body>
        <div
          className={fixed ? '' : 'flex flex-col gap-2.5 px-4 pt-4'}
          style={fixed ? { marginTop: d(11.3), display: 'grid', gap: d(11) } : undefined}
        >
          <div className={row} style={fixed ? { gap: d(31) } : undefined}>
            <TitledPanel w={256} h={159} heading="9–12 months" {...panel}>
              Infants receiving <Br />
              human milk as primary <Br />
              source of nutrition
            </TitledPanel>
            <TitledPanel w={257} h={159} heading="15–18 months" {...panel}>
              Infants receiving fortified <Br />
              formula as primary source <Br />
              of nutrition during the first <Br />
              year of life
            </TitledPanel>
            <TitledPanel w={256} h={159} heading="Up to 4 years" {...panel}>
              Children with ongoing risk <Br />
              factors (excess milk intake <Br />
              or low intake of iron-rich <Br />
              food) should be rescreened <Br />
              at each well-child visit
            </TitledPanel>
          </div>
          <div className={row} style={fixed ? { gap: d(19) } : undefined}>
            <TitledPanel
              w={441}
              h={209}
              heading={
                <>
                  Menstruating adolescents: <Br />
                  14 years
                </>
              }
              {...panel}
              top={5.7}
            >
              All adolescents who are ≥1 year <Br />
              postmenarche but no later than 14 years of age. <Br />
              Subsequent laboratory screening should be <Br />
              based on clinical symptoms and/or risk factors <Br />
              at annual well-child visits in menstruating <Br />
              adolescents and young adults
            </TitledPanel>
            <TitledPanel
              w={440}
              h={209}
              heading={
                <>
                  School-aged children and <Br />
                  male adolescents
                </>
              }
              {...panel}
              top={5.7}
            >
              Consider in children with concerns about or the <Br />
              presence of an underlying GI condition or blood <Br />
              loss, other external blood loss, low-iron diet, <Br />
              and/or history of blood donation
            </TitledPanel>
          </div>
        </div>
        {/* The footnote, in a dashed box as wide as the screen, straight under the panels */}
        <p
          className="border border-dashed"
          style={
            fixed
              ? {
                  borderColor: '#adadad',
                  margin: `0 ${d(2)}px`,
                  padding: `${d(6.9)}px ${d(12)}px ${d(8)}px`,
                  fontSize: d(16.4),
                  lineHeight: `${d(20.4)}px`,
                }
              : { borderColor: '#adadad', margin: '12px 16px 22px', padding: '6px 8px', fontSize: 12, lineHeight: 1.4 }
          }
        >
          *Screening should occur at the age at which the child is most at risk for ID, on the basis of the primary
          source of nutrition.
        </p>
      </Scaled>
    </>
  )
}
