/** Telugu names for categories, audiences and occasions. English names are used as they are. */
export const catTe: Record<string, string> = {
  All: 'అన్నీ', 'Bridal Jewellery': 'వధువు ఆభరణాలు', 'Necklace Sets': 'నెక్లెస్ సెట్లు', Earrings: 'చెవి ఆభరణాలు', 'Bangles & Bracelets': 'గాజులు & బ్రాస్‌లెట్లు', Rings: 'ఉంగరాలు', 'Temple Jewellery': 'టెంపుల్ ఆభరణాలు', 'Kids Jewellery': 'పిల్లల ఆభరణాలు', 'Silver Collection': 'వెండి కలెక్షన్', 'Custom Jewellery Designs': 'కస్టమ్ డిజైన్లు',
  Bridal: 'వధువు', 'Daily wear': 'రోజువారీ వాడకం', Gifting: 'బహుమతులు', Festival: 'పండుగ',
  Women: 'మహిళలు', Men: 'పురుషులు', Kids: 'పిల్లలు', Pair: 'జంట',
}

/** Telugu or English label for a category, audience or occasion name. */
export const translateLabel = (lang: 'en' | 'te', s: string) => (lang === 'te' ? catTe[s] ?? s : s)
