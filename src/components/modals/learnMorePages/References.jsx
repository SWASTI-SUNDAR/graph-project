import { TEXT } from './kit'

// References for the Learn more pages: shown under the abbreviations, the same on every page, in their style.
// Each: [number, citation, link (optional)]
const ITEMS = [
  [1, 'Mishra D, Sultan S. J Obstet Gynaecol India. 2017;67(2):119–125'],
  [2, 'Munro MG, et al. Int J Gynaecol Obstet. 2018;143(3):393–408'],
  [3, 'Boonyawat K, et al. Blood. 2017;130(24):2603–2609'],
  [4, 'Powers JM, et al. Blood Adv. 2026;10(21):7353–7374'],
  [
    5,
    'Foundation for Women & Girls with Blood Disorders. 7-2-1: All You Need to Know About Periods [podcast]. Accessed September 16, 2026.',
    'https://www.fwgbd.org/resources/7-2-1-podcast',
  ],
  [6, 'Comishen KJ, et al. J Thromb Haemost. 2025;23(3):863–876'],
  [7, 'Perez Botero J. Hematology Am Soc Hematol Educ Program. 2024;2024(1):376–381'],
  [8, 'Skeith L, Bates SM. Hematology Am Soc Hematol Educ Program. 2024;2024(1):644–651'],
]

// A rule (like the abbreviations'), the heading, then the list; the link in orange.
// sizes: { text, heading, gap } in px, as for the abbreviations
export default function References({ className = '', style, sizes }) {
  return (
    <section className={className} style={{ color: TEXT, paddingTop: sizes.gap * 1.5, ...style }}>
      <hr className="border-0" style={{ height: 1, background: `${TEXT}40` }} />
      <h3 className="font-bold" style={{ fontSize: sizes.heading, marginTop: sizes.gap, marginBottom: sizes.gap / 2 }}>
        References
      </h3>
      <p style={{ fontSize: sizes.text, lineHeight: 1.55 }}>
        {ITEMS.map(([n, citation, link], i) => (
          <span key={n}>
            <strong className="font-bold">{n}.</strong>{' '}
            <span className="opacity-80">{citation}</span>
            {link && (
              <>
                {' '}
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all text-brand-orange underline underline-offset-2 hover:brightness-90"
                >
                  {link}
                </a>
              </>
            )}
            {i < ITEMS.length - 1 ? '; ' : '.'}
          </span>
        ))}
      </p>
    </section>
  )
}
