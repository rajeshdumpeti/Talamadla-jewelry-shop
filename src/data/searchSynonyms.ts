/**
 * Search vocabulary. Edit this file to teach search new words.
 *
 * NEEDS REVIEW BY THE SHOP OWNER (or another native Telugu speaker):
 * the Telugu words and the English/Hindi spellings below were written without
 * a native-speaker check. Please add the words customers really say, and
 * remove any that are wrong or confusing. Spelling variants are welcome:
 * search already forgives one or two wrong letters, but common alternate
 * spellings (haram / haaram / haaramu) still help.
 *
 * Each concept is a group of words that mean the same thing.
 *  - `label`   how the concept is shown in suggestions
 *  - `words`   English and transliterated words
 *  - `te`      Telugu words
 *  - `category` / `occasion`: designs in that category or occasion also match this concept
 *  - `audience`  designs for that audience also match this concept
 *  - `topic`   true = also offered as its own suggestion, for things that are not a category
 *              (categories and occasions are always suggested)
 */
import type { DesignAudience, DesignCategory, Occasion } from './catalogue'

export type Concept = {
  key: string
  label: { en: string; te: string }
  words: string[]
  te: string[]
  category?: DesignCategory[]
  audience?: DesignAudience[]
  occasion?: Occasion[]
  topic?: boolean
}

export const concepts: Concept[] = [
  { key: 'necklace', label: { en: 'Haram & necklaces', te: 'హారాలు, నెక్లెస్‌లు' }, category: ['Necklace Sets'],
    words: ['necklace', 'necklaces', 'haram', 'haaram', 'haaramu', 'harm', 'chain', 'mala', 'maala', 'neckset'],
    te: ['హారం', 'హారము', 'హారాలు', 'నెక్లెస్', 'నెక్లెస్ సెట్', 'గొలుసు', 'చైన్', 'మాల', 'మంగళసూత్రం'] },
  { key: 'earrings', label: { en: 'Jhumkas & earrings', te: 'జూకాలు, చెవి ఆభరణాలు' }, category: ['Earrings'],
    words: ['earring', 'earrings', 'jhumka', 'jhumkas', 'jhumki', 'jumka', 'jimikki', 'stud', 'studs', 'kammalu'],
    te: ['జూకాలు', 'జుంకాలు', 'జుమ్కా', 'చెవి దుద్దులు', 'దుద్దులు', 'కమ్మలు', 'చెవి ఆభరణాలు', 'ఇయర్ రింగ్స్', 'ఇయరింగ్స్', 'స్టడ్స్'] },
  { key: 'bangles', label: { en: 'Bangles & kada', te: 'గాజులు, కడా' }, category: ['Bangles & Bracelets'],
    words: ['bangle', 'bangles', 'bracelet', 'bracelets', 'kada', 'kadaa', 'kadiyam', 'kadiyalu', 'kangan', 'kankanam', 'gajulu'],
    te: ['గాజులు', 'గాజు', 'కడా', 'కడియం', 'కడియాలు', 'కంకణం', 'కంకణాలు', 'బ్రాస్‌లెట్', 'బ్రాస్లెట్'] },
  { key: 'rings', label: { en: 'Rings', te: 'ఉంగరాలు' }, category: ['Rings'],
    words: ['ring', 'rings', 'ungaram', 'unguram', 'signet', 'band', 'bands', 'cocktail'],
    te: ['ఉంగరం', 'ఉంగరాలు', 'రింగ్', 'రింగులు'] },
  { key: 'anklets', label: { en: 'Anklets', te: 'పట్టీలు' }, topic: true,
    words: ['anklet', 'anklets', 'payal', 'payals', 'pattilu', 'patti', 'gajjalu'],
    te: ['పట్టీలు', 'పట్టీ', 'గజ్జెలు', 'కాలి గొలుసులు', 'పాయల్'] },
  { key: 'pendant', label: { en: 'Pendants', te: 'పతకాలు' }, topic: true,
    words: ['pendant', 'pendants', 'locket', 'lockets', 'pathakam'],
    te: ['పతకం', 'పతకాలు', 'లాకెట్', 'పెండెంట్'] },
  { key: 'silver', label: { en: 'Silver', te: 'వెండి' }, category: ['Silver Collection'],
    words: ['silver', 'white metal', 'sterling', 'oxidised', 'oxidized', 'chandi'],
    te: ['వెండి', 'సిల్వర్', 'తెల్ల లోహం'] },
  { key: 'gold', label: { en: 'Gold', te: 'బంగారం' },
    words: ['gold', 'golden', 'bangaram', 'swarna', 'sona'],
    te: ['బంగారం', 'బంగారు', 'గోల్డ్'] },
  { key: 'temple', label: { en: 'Temple jewellery', te: 'టెంపుల్ ఆభరణాలు' }, category: ['Temple Jewellery'],
    words: ['temple', 'nakshi', 'lakshmi', 'devi', 'deity'],
    te: ['టెంపుల్', 'గుడి', 'దేవాలయం', 'లక్ష్మి', 'దేవి', 'సంప్రదాయ'] },
  { key: 'bridal', label: { en: 'Bridal', te: 'వధువు ఆభరణాలు' }, category: ['Bridal Jewellery'], occasion: ['Bridal'],
    words: ['bridal', 'bride', 'brides', 'wedding', 'marriage', 'engagement', 'vivaha', 'pelli'],
    te: ['వధువు', 'పెళ్లి', 'పెళ్ళి', 'వివాహం', 'బ్రైడల్', 'నిశ్చితార్థం'] },
  { key: 'kids', label: { en: 'Kids', te: 'పిల్లల ఆభరణాలు' }, category: ['Kids Jewellery'], audience: ['Kids'],
    words: ['kid', 'kids', 'child', 'children', 'baby', 'little', 'tiny', 'naming'],
    te: ['పిల్లలు', 'పిల్లల', 'చిన్నారి', 'బేబీ', 'నామకరణం'] },
  { key: 'men', label: { en: 'For men', te: 'పురుషుల కోసం' }, audience: ['Men'],
    words: ['men', 'mens', 'gents', 'gent', 'male', 'man'],
    te: ['పురుషులు', 'మగవారు', 'జెంట్స్'] },
  { key: 'women', label: { en: 'For women', te: 'మహిళల కోసం' }, audience: ['Women'],
    words: ['women', 'womens', 'ladies', 'lady', 'female'],
    te: ['మహిళలు', 'లేడీస్', 'ఆడవారు'] },
  { key: 'custom', label: { en: 'Custom designs', te: 'కస్టమ్ డిజైన్లు' }, category: ['Custom Jewellery Designs'],
    words: ['custom', 'customise', 'customize', 'bespoke', 'concept'],
    te: ['కస్టమ్', 'ఆర్డర్', 'ప్రత్యేక డిజైన్'] },
  { key: 'festival', label: { en: 'Festival', te: 'పండుగ' }, occasion: ['Festival'],
    words: ['festival', 'festive', 'pandaga', 'diwali', 'ugadi', 'dasara', 'sankranti'],
    te: ['పండుగ', 'పండగ', 'ఉగాది', 'దసరా', 'దీపావళి', 'సంక్రాంతి'] },
  { key: 'gifting', label: { en: 'Gifting', te: 'బహుమతులు' }, occasion: ['Gifting'],
    words: ['gift', 'gifts', 'gifting', 'present', 'birthday', 'anniversary'],
    te: ['బహుమతి', 'బహుమతులు', 'గిఫ్ట్', 'పుట్టినరోజు'] },
  { key: 'daily', label: { en: 'Daily wear', te: 'రోజువారీ వాడకం' }, occasion: ['Daily wear'],
    words: ['daily', 'everyday', 'light', 'lightweight', 'simple', 'casual'],
    te: ['రోజువారీ', 'డైలీ', 'తేలికపాటి', 'సాధారణ'] },
]

/** Shown when the search box is empty. Each is searched as typed. */
export const popularSearches: { en: string; te: string }[] = [
  { en: 'Haram', te: 'హారం' },
  { en: 'Jhumkas', te: 'జూకాలు' },
  { en: 'Bridal', te: 'వధువు' },
  { en: 'Kada', te: 'కడా' },
  { en: 'Silver', te: 'వెండి' },
]
