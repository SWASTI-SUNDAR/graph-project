// Learn more for menstruating individuals, about heavy menstrual bleeding (HMB): its pages in order (one component per
// page, content written in it), and the abbreviations and references shown under every page.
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

const pages = [Page1, Page2, Page3, Page4, Page5, Page6, Page7, Page8, Page9, Page10, Page11, Page12]

// [abbreviation, what it stands for]
const abbreviations = [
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

// { n: number, text: citation, link (optional), newLine: always starts a new line (optional) }
const references = [
  { n: 1, text: 'Mishra D, Sultan S. J Obstet Gynaecol India. 2017;67(2):119–125' },
  { n: 2, text: 'Munro MG, et al. Int J Gynaecol Obstet. 2018;143(3):393–408' },
  { n: 3, text: 'Boonyawat K, et al. Blood. 2017;130(24):2603–2609' },
  { n: 4, text: 'Powers JM, et al. Blood Adv. 2026;10(21):7353–7374' },
  {
    n: 5,
    text: 'Foundation for Women & Girls with Blood Disorders. 7-2-1: All You Need to Know About Periods [podcast]. Accessed September 16, 2026.',
    link: 'https://www.fwgbd.org/resources/7-2-1-podcast',
    newLine: true,
  },
  { n: 6, text: 'Comishen KJ, et al. J Thromb Haemost. 2025;23(3):863–876' },
  { n: 7, text: 'Perez Botero J. Hematology Am Soc Hematol Educ Program. 2024;2024(1):376–381' },
  { n: 8, text: 'Skeith L, Bates SM. Hematology Am Soc Hematol Educ Program. 2024;2024(1):644–651' },
]

export default { pages, abbreviations, references }
