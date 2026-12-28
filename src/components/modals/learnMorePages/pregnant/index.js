// Learn more for pregnant individuals: its pages in order (one component per page, content written in it), and the
// abbreviations and references shown under every page.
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

const pages = [Page1, Page2, Page3, Page4, Page5, Page6, Page7, Page8, Page9, Page10, Page11]

// [abbreviation, what it stands for]
const abbreviations = [
  ['Apgar', 'appearance, pulse, grimace, activity, respiration'],
  ['CBC', 'complete blood count'],
  ['Hb', 'hemoglobin'],
  ['HMB', 'heavy menstrual bleeding'],
  ['ID', 'iron deficiency'],
  ['IDA', 'iron deficiency anemia'],
  ['IV', 'intravenous'],
  ['US', 'United States'],
]

// { n: number, text: citation, link (optional), after: text after the link (optional), newLine: always starts a new
// line (optional) }
const references = [
  { n: 1, text: 'Detlefs S, et al. Blood Adv. 2026;10(22):7580–7585' },
  { n: 2, text: 'Jung J, et al. Ann N Y Acad Sci. 2019;1450(1):69–82' },
  { n: 3, text: 'Booman A, et al. Obstet Gynecol. 2026;147(4):518–527' },
  { n: 4, text: 'Quezada-Pinedo HG, et al. Nutrients. 2021;13(7):2221' },
  { n: 5, text: 'McCarthy EK, et al. J Nutr. 2026;156(1):101240' },
  { n: 6, text: 'Geng F, et al. J Pediatr. 2015;167(6):1226–1232' },
  { n: 7, text: 'Jayasinghe C, et al. BMC Pediatr. 2018;18(1):150' },
  { n: 8, text: 'Benson AE, et al. Lancet Haematol. 2025;12(5):e376–e388' },
  { n: 9, text: 'McCarthy EK, et al. Am J Clin Nutr. 2024;120(5):1259–1268' },
  { n: 10, text: 'Benson AE, et al. Am J Hematol. 2026;101(4):669–677' },
  { n: 11, text: 'O’Toole F, et al. Int J Gynaecol Obstet. 2024;166(1):214–227' },
  { n: 12, text: 'Merz LE, Langer AL. HemaSphere. 2026;10(6):e70399' },
]

export default { pages, abbreviations, references }
