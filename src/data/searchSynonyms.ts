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
 *  - `category`  designs in these categories also match this concept (use the English category names)
 *  - `topic`     true = also offered as its own suggestion, for things that are not a category
 *              (every category is always suggested)
 */
import type { DesignCategory } from './catalogue'

export type Concept = {
  key: string
  label: { en: string; te: string }
  words: string[]
  te: string[]
  category?: DesignCategory[]
  topic?: boolean
}

export const concepts: Concept[] = [
  { key: 'haram', label: { en: 'Haram', te: 'హారం' }, category: ['Long Harams'],
    words: ['haram', 'haaram', 'haaramu', 'harm', 'long haram', 'mala', 'maala'],
    te: ['హారం', 'హారము', 'హారాలు', 'లాంగ్ హారం', 'మాల'] },
  { key: 'necklace', label: { en: 'Necklaces', te: 'నెక్లెస్‌లు' }, category: ['Necklaces', 'Bridal Jewellery'],
    words: ['necklace', 'necklaces', 'neckset', 'choker', 'set', 'sets'],
    te: ['నెక్లెస్', 'నెక్లెస్ సెట్', 'చోకర్', 'సెట్'] },
  { key: 'earrings', label: { en: 'Jhumkas & earrings', te: 'జూకాలు, చెవి ఆభరణాలు' }, category: ['Tops & Jhumkas', 'Kammala Buttalu'],
    words: ['earring', 'earrings', 'jhumka', 'jhumkas', 'jhumki', 'jumka', 'jimikki', 'stud', 'studs', 'top', 'tops', 'kammalu', 'kammala', 'buttalu', 'butta'],
    te: ['జూకాలు', 'జుంకాలు', 'జుమ్కా', 'చెవి దుద్దులు', 'దుద్దులు', 'కమ్మలు', 'కమ్మల బుట్టలు', 'బుట్టలు', 'టాప్స్', 'స్టడ్స్', 'ఇయరింగ్స్'] },
  { key: 'bangles', label: { en: 'Bangles & bracelets', te: 'గాజులు, బ్రాస్‌లెట్లు' }, category: ['Bangles', 'Kankanalu', 'Ladies Bracelets', 'Mens Bracelets'],
    words: ['bangle', 'bangles', 'bracelet', 'bracelets', 'braclet', 'kada', 'kadaa', 'kadiyam', 'kadiyalu', 'kangan', 'kankanam', 'kankanalu', 'gajulu'],
    te: ['గాజులు', 'గాజు', 'కడా', 'కడియం', 'కడియాలు', 'కంకణం', 'కంకణాలు', 'బ్రాస్‌లెట్', 'బ్రాస్లెట్'] },
  { key: 'rings', label: { en: 'Rings', te: 'ఉంగరాలు' }, category: ['Rings'],
    words: ['ring', 'rings', 'ungaram', 'unguram', 'signet', 'band', 'bands', 'couple ring', 'engagement'],
    te: ['ఉంగరం', 'ఉంగరాలు', 'రింగ్', 'రింగులు'] },
  { key: 'chains', label: { en: 'Chains', te: 'చైన్లు' }, category: ['Plain Chains'],
    words: ['chain', 'chains', 'mugappu', 'mope', 'mopu', 'gold chain'],
    te: ['చైన్', 'చైన్లు', 'గొలుసు', 'గొలుసులు', 'ముగప్పు'] },
  { key: 'blackbeads', label: { en: 'Black beads & mangalsutra', te: 'నల్లపూసలు, మంగళసూత్రం' }, category: ['Nallapoosala Dandalu'],
    words: ['nallapusalu', 'nallapoosalu', 'nallapoosala', 'nalla pusalu', 'dandalu', 'black beads', 'black bead', 'mangalsutra', 'mangalasutram', 'mangalsutram', 'thali'],
    te: ['నల్లపూసలు', 'నల్లపూసల దండలు', 'దండలు', 'మంగళసూత్రం', 'తాళి', 'నల్ల పూసలు'] },
  { key: 'waistbelt', label: { en: 'Waist belt', te: 'వడ్డాణం' }, category: ['Vaddanamu'],
    words: ['vaddanam', 'vaddanamu', 'oddiyanam', 'waist belt', 'belt', 'kamarband', 'hip belt'],
    te: ['వడ్డాణం', 'ఒడ్డాణం', 'వడ్డాణము', 'నడుము పట్టీ'] },
  { key: 'bridal', label: { en: 'Bridal', te: 'వధువు ఆభరణాలు' }, category: ['Bridal Jewellery'],
    words: ['bridal', 'bride', 'brides', 'wedding', 'marriage', 'vivaha', 'pelli'],
    te: ['వధువు', 'పెళ్లి', 'పెళ్ళి', 'వివాహం', 'బ్రైడల్'] },
]

/** Shown when the search box is empty. Each is searched as typed. */
export const popularSearches: { en: string; te: string }[] = [
  { en: 'Haram', te: 'హారం' },
  { en: 'Jhumkas', te: 'జూకాలు' },
  { en: 'Bridal', te: 'వధువు' },
  { en: 'Bangles', te: 'గాజులు' },
  { en: 'Rings', te: 'ఉంగరాలు' },
]
