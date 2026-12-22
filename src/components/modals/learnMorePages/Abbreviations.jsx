import { TEXT } from './kit'

// Abbreviations used across the Learn more pages: shown under the carousel, the same on every page.
// [abbreviation, what it stands for]
const ITEMS = [
  ['AUB', 'abnormal uterine bleeding'],
  ['COC', 'combined oral contraceptive'],
  ['COEIN', 'coagulopathy, ovulatory dysfunction, endometrial, iatrogenic, not yet classified'],
  ['DMPA', 'depot medroxyprogesterone acetate'],
  ['FIGO', 'International Federation of Gynecology and Obstetrics'],
  ['HMB', 'heavy menstrual bleeding'],
  ['FWGBD', 'Foundation for Women & Girls with Blood Disorders'],
  ['ID', 'iron deficiency'],
  ['LNG-IUS', 'levonorgestrel intrauterine system'],
  ['PALM', 'polyp, adenomyosis, leiomyoma, malignancy/hyperplasia'],
  ['POP', 'progestin-only pill'],
  ['VTE', 'venous thromboembolism'],
]

// A rule, the heading, then the list ("AUB , abnormal uterine bleeding; ..."): each abbreviation bold, what it stands
// for lighter.
// sizes: { text, heading, gap } in px (the popup scales them on big screens)
export default function Abbreviations({ className = '', style, sizes }) {
  return (
    <section className={className} style={{ color: TEXT, ...style }}>
      <hr className="border-0" style={{ height: 1, background: `${TEXT}40` }} />
      <h3 className="font-bold" style={{ fontSize: sizes.heading, marginTop: sizes.gap, marginBottom: sizes.gap / 2 }}>
        Abbreviations
      </h3>
      <p style={{ fontSize: sizes.text, lineHeight: 1.55 }}>
        {ITEMS.map(([short, long], i) => (
          <span key={short}>
            <strong className="font-bold">{short}</strong>
            {' , '}
            <span className="opacity-80">{long}</span>
            {i < ITEMS.length - 1 ? '; ' : '.'}
          </span>
        ))}
      </p>
    </section>
  )
}
