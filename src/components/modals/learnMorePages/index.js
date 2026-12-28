// Each character's Learn more popup: { pages: its pages in order, abbreviations, references } (see the character's
// folder). A character without its own set yet shows the menstruating individuals' one.
import children from './children'
import menstruating from './menstruating'
import pregnant from './pregnant'

const sets = { children, menstruating, pregnant }

export const learnMoreFor = (characterId) => sets[characterId] ?? menstruating
