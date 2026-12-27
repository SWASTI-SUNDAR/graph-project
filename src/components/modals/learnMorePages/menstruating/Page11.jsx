import { BODY, Body, Br, List, Sup, Title, useSlide } from '../kit'

// Page 11: When to refer for HMB. The longest page: so it fits the whiteboard with its footnotes, its paragraphs
// are half a line apart (not a whole line, as on the other pages).
export default function Page11() {
  const { d, fixed } = useSlide()
  const notes = fixed
    ? { marginTop: d(16), fontSize: d(14.4), lineHeight: `${d(17.3)}px` }
    : { marginTop: 14, fontSize: 12, lineHeight: 1.4 }

  return (
    <>
      <Title>When to refer for HMB</Title>
      <Body gap={BODY.line / 2} className={fixed ? '' : 'pb-[22px]'}>
        <p>
          The following situations call for individualized, multidisciplinary input, which may <Br />
          include gynecology, hematology, or other specialties involved in the patient’s care.<Sup>8</Sup>
        </p>
        <p>
          Consider referral to hematology if<Sup>1,3,8</Sup>:
        </p>
        <List
          items={[
            'personal or family history of VTE',
            'known or suspected thrombophilia*',
            <>
              concurrent anticoagulant therapy<Sup>†</Sup>
            </>,
            'sickle cell disease',
          ]}
        />
        <p>
          Consider referral gynecology or re-evaluation if<Sup>1,3</Sup>:
        </p>
        <List
          items={[
            'no prior gynecologic evaluation for HMB',
            'a structural cause is newly suspected',
            'HMB does not respond adequately to first-line treatment',
          ]}
        />
        <div style={notes}>
          <p>
            *Guideline recommendations differ by thrombophilia type and clinical context.<Sup>8</Sup>
          </p>
          <p className="mt-0!">
            <Sup>†</Sup>For individuals already on anticoagulants who develop HMB, dose adjustment or a change in
            anticoagulant during menses has been <Br />
            described in the literature, but this reflects individual expert practice rather than a published guideline
            and should only be undertaken <Br />
            by the prescribing specialist.<Sup>3</Sup>
          </p>
        </div>
      </Body>
    </>
  )
}
