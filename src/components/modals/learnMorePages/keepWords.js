// No word left alone on a line: joins the last two words of every run of text with a non-breaking space, so when the
// text wraps they move to the next line together. A run is the text of a block (paragraph, list item, heading, table
// cell, ...) up to its end or up to a line break (<br>). Works on the rendered page, so it covers every page as
// written, and running it again changes nothing.
const SPACE = ' '
const NBSP = '\u00a0'

export function keepLastWordsTogether(root) {
  if (!root) return
  const blockOf = new Map() // element -> its nearest block-level element (itself if it is one)
  const findBlock = (el) => {
    if (!blockOf.has(el)) {
      const inline = el !== root && getComputedStyle(el).display.startsWith('inline')
      blockOf.set(el, inline ? findBlock(el.parentElement) : el)
    }
    return blockOf.get(el)
  }

  const runs = new Map() // block -> its runs, each a list of text nodes
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT)
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const isText = node.nodeType === Node.TEXT_NODE
    if (!isText && node.tagName !== 'BR') continue
    const block = findBlock(isText ? node.parentElement : node)
    if (!runs.has(block)) runs.set(block, [[]])
    const list = runs.get(block)
    if (isText) list[list.length - 1].push(node)
    else list.push([])
  }

  for (const list of runs.values()) for (const run of list) joinLast(run)
}

// In a run of text nodes: the space before its last word (trailing spaces aside) becomes a non-breaking one
function joinLast(run) {
  let seenWord = false
  for (let i = run.length - 1; i >= 0; i--) {
    const text = run[i].data
    for (let j = text.length - 1; j >= 0; j--) {
      const c = text[j]
      const space = c === SPACE || c === NBSP || c === '\n' || c === '\t'
      if (!space) seenWord = true
      else if (seenWord) {
        if (c !== NBSP) run[i].data = text.slice(0, j) + NBSP + text.slice(j + 1)
        return
      }
    }
  }
}
