import { TEXT } from './kit'

// Abbreviations of a character's Learn more pages, shown under the carousel, the same on every page.
// A rule, the heading, then the list ("AUB , abnormal uterine bleeding; ..."): each abbreviation bold, what it stands
// for lighter.
// items: [abbreviation, what it stands for][]; sizes: { text, heading, gap } in px (the popup scales them on big screens)
export default function Abbreviations({ items, className = '', style, sizes }) {
  return (
    <section className={className} style={{ color: TEXT, ...style }}>
      <hr className="border-0" style={{ height: 1, background: `${TEXT}40` }} />
      <h3 className="font-bold" style={{ fontSize: sizes.heading, marginTop: sizes.gap, marginBottom: sizes.gap / 2 }}>
        Abbreviations
      </h3>
      <p style={{ fontSize: sizes.text, lineHeight: 1.55 }}>
        {items.map(([short, long], i) => {
          // An abbreviation never ends a line on its own ("IV ,"): it stays with the first word of what it stands for
          const [first, ...rest] = long.split(' ')
          return (
            <span key={short}>
              <span className="whitespace-nowrap">
                <strong className="font-bold">{short}</strong>
                {' , '}
                <span className="opacity-80">{first}</span>
              </span>
              {rest.length > 0 && <span className="opacity-80"> {rest.join(' ')}</span>}
              {i < items.length - 1 ? '; ' : '.'}
            </span>
          )
        })}
      </p>
    </section>
  )
}
