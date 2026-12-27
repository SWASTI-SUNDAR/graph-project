// Each character's Learn more popup: { pages: its pages in order, abbreviations, references } (see the character's
// folder). A character without its own set yet shows the menstruating individuals' one.
import children from './children'
import menstruating from './menstruating'

const sets = { children, menstruating }

export const learnMoreFor = (characterId) => sets[characterId] ?? menstruating
