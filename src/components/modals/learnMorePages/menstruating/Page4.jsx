import { Br, CONTENT_START, LettersAndBullets, Sup, Title, stack } from '../kit'

// Page 4: COEIN causes of AUB. Left: the COEIN letters; right: bullet points
const COEIN = stack(
  [
    { letter: 'C', rest: 'oagulopathy' },
    { letter: 'O', rest: 'vulatory dysfunction' },
    { letter: 'E', rest: 'ndometrial' },
    { letter: 'I', rest: 'atrogenic' },
    { letter: 'N', rest: 'ot yet classified' },
  ],
  CONTENT_START,
)

export default function Page4() {
  return (
    <>
      <Title>
        COEIN causes of AUB<Sup>1–3</Sup>
      </Title>
      <LettersAndBullets
        rows={COEIN}
        bullets={[
          <>
            COEIN causes are investigated through <Br />
            clinical assessment and targeted investigations, <Br />
            such as hematological or endocrine testing
          </>,
          <>
            Coagulopathy and HMB associated with <Br />
            anticoagulant use (iatrogenic) are particularly <Br />
            relevant when investigating ID in people <Br />
            with HMB
          </>,
          <>
            Coagulopathy includes inherited bleeding <Br />
            disorders, such as vWD
          </>,
          <>
            Even when anticoagulation appears to <Br />
            explain the bleeding, gynecological <Br />
            assessment may still be needed to exclude <Br />
            other underlying causes
          </>,
          <>
            As multiple causes can coexist, identifying one <Br />
            cause does not exclude others
          </>,
        ]}
      />
    </>
  )
}
