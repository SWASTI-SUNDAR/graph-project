// Learn more for children: its pages in order (one component per page, content written in it), and the abbreviations
// and references shown under every page.
import Page1 from './Page1'
import Page2 from './Page2'
import Page3 from './Page3'
import Page4 from './Page4'
import Page5 from './Page5'
import Page6 from './Page6'
import Page7 from './Page7'
import Page8 from './Page8'
import Page9 from './Page9'
import Page10 from './Page10'
import Page11 from './Page11'
import Page12 from './Page12'
import Page13 from './Page13'

const pages = [Page1, Page2, Page3, Page4, Page5, Page6, Page7, Page8, Page9, Page10, Page11, Page12, Page13]

// [abbreviation, what it stands for]
const abbreviations = [
  ['AAP', 'the American Academy of Pediatrics'],
  ['ASH', 'American Society of Hematology'],
  ['CBC', 'complete blood count'],
  ['EHR', 'electronic health record'],
  ['Hb', 'hemoglobin'],
  ['HCP', 'health care provider'],
  ['HMB', 'heavy menstrual bleeding'],
  ['ID', 'iron deficiency'],
  ['IDA', 'iron deficiency anemia'],
  ['IV', 'intravenous'],
  ['MCV', 'mean corpuscular volume'],
  ['US', 'United States'],
]

// { n: number, text: citation, link (optional), after: text after the link (optional), newLine: always starts a new
// line (optional) }
const references = [
  { n: 1, text: 'Powers JM, et al. Pediatrics. 2026;158(1):e2026077414' },
  { n: 2, text: 'Powers JM, et al. Blood Adv. 2026;10(21):7353–7374' },
  { n: 3, text: 'Domellöf M, et al. J Pediatr Gastroenterol Nutr. 2014;58(1):119–129', newLine: true },
  {
    n: 4,
    text: 'Centers for Disease Control and Prevention (CDC): Breastfeeding special circumstances. Iron. Available at:',
    link: 'https://www.cdc.gov/breastfeeding-special-circumstances/hcp/diet-micronutrients/iron.html',
    after: 'Accessed: November 2026',
  },
  { n: 5, text: 'Staffa SJ, et al. Am J Hematol. 2020;95(10):E255–E257' },
]

export default { pages, abbreviations, references }
