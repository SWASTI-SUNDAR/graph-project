import { Fragment } from 'react'
import { TEXT } from './kit'

// References of a character's Learn more pages, shown under the abbreviations, the same on every page, in their
// style.

// A reference never leaves a small piece of itself alone on a line (e.g. just "3." at the end of one): its number
// stays with its first words, and its last words stay together, so a short start or end moves to join the rest.
// Splits text into [first words, middle, last words], each end at least `min` characters (whole words).
// "et al." stays whole, and a one-letter word stays with the word after it, and with the one before unless that ends
// in a period ("Am J Hematol", "Women & Girls", but "et al." | "J Thromb").
const MIN = 18
function splitEnds(text) {
  const words = text
    .replace(/\bet al\./g, 'et\u00a0al.')
    .replace(/(?<!\.) (?=\S(?: |$))|(?<=(?:^| )\S) /g, '\u00a0')
    .split(' ')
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
// items: { n: number, text: citation, link (optional), after: text after the link (optional), newLine: starts a new
// line (optional) }[];
// sizes: { text, heading, gap } in px, as for the abbreviations
export default function References({ items, className = '', style, sizes }) {
  return (
    <section className={className} style={{ color: TEXT, paddingTop: sizes.gap * 1.5, ...style }}>
      <hr className="border-0" style={{ height: 1, background: `${TEXT}40` }} />
      <h3 className="font-bold" style={{ fontSize: sizes.heading, marginTop: sizes.gap, marginBottom: sizes.gap / 2 }}>
        References
      </h3>
      <p style={{ fontSize: sizes.text, lineHeight: 1.55 }}>
        {items.map(({ n, text, link, after, newLine }, i) => {
          const sep = i < items.length - 1 ? '; ' : '.'
          const [head, middle, tail] = splitEnds(text)
          return (
            <span key={n}>
              {i > 0 && newLine && <br />}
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
              {/* Text after the link: ". Accessed: …", kept whole, its period straight after the link */}
              {after && (
                <span className="opacity-80">
                  .{' '}
                  <span className="whitespace-nowrap">{after}</span>
                </span>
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
