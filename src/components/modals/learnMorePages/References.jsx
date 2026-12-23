import { Fragment } from 'react'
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

// A reference never leaves a small piece of itself alone on a line (e.g. just "3." at the end of one): its number
// stays with its first words, and its last words stay together, so a short start or end moves to join the rest.
// Splits text into [first words, middle, last words], each end at least `min` characters (whole words).
const MIN = 18
// References that always start on a new line
const NEW_LINE = new Set([5])
function splitEnds(text) {
  const words = text.split(' ')
  let h = 0
  while (h < words.length && words.slice(0, h).join(' ').length < MIN) h++
  let t = words.length
  while (t > h && words.slice(t).join(' ').length < MIN) t--
  return [words.slice(0, h).join(' '), words.slice(h, t).join(' '), words.slice(t).join(' ')]
}

// A web address may break onto the next line only after a "/" (never after "https://" alone), so its last part
// stays whole: "https://www.fwgbd.org/" "resources/" "7-2-1-podcast"
function urlParts(url) {
  const parts = url.split(/(?<=\/)(?=[^/])/)
  return parts.length > 1 ? [parts[0] + parts[1], ...parts.slice(2)] : parts
}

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
        {ITEMS.map(([n, citation, link], i) => {
          const sep = i < ITEMS.length - 1 ? '; ' : '.'
          const [head, middle, tail] = splitEnds(citation)
          return (
            <span key={n}>
              {i > 0 && NEW_LINE.has(n) && <br />}
              <span className="whitespace-nowrap">
                <strong className="font-bold">{n}.</strong> <span className="opacity-80">{head}</span>
              </span>
              {middle && <span className="opacity-80"> {middle}</span>}
              {tail && (
                <>
                  {' '}
                  <span className="whitespace-nowrap opacity-80">{tail}</span>
                </>
              )}
              {link && (
                <>
                  {' '}
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-orange underline underline-offset-2 [overflow-wrap:anywhere] hover:brightness-90"
                  >
                    {urlParts(link).map((part, j) => (
                      <Fragment key={j}>
                        {j > 0 && <wbr />}
                        {/* No breaks inside a part (not even at its hyphens) */}
                        <span className="whitespace-nowrap">{part}</span>
                      </Fragment>
                    ))}
                  </a>
                </>
              )}
              {/* The separator stays on the reference's last line */}
              <span className="whitespace-nowrap">{sep.trim()}</span>{sep.endsWith(' ') ? ' ' : ''}
            </span>
          )
        })}
      </p>
    </section>
  )
}
