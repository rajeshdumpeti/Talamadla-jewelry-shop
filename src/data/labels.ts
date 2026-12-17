import manifest from './catalogue.manifest.json'

/** Telugu names for the catalogue categories. English names are used as they are. */
export const catTe: Record<string, string> = {
  All: 'అన్నీ',
  ...Object.fromEntries(manifest.categories.map(c => [c.en, c.te])),
}

/** Telugu or English label for a category name. */
export const translateLabel = (lang: 'en' | 'te', s: string) => (lang === 'te' ? catTe[s] ?? s : s)
