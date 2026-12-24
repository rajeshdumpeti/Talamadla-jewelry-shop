import { translateLabel } from './data/labels'
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'te'

const en = {
  skip: 'Skip to content',
  navHome: 'Home', navCollections: 'Collections', navCatalogue: 'Catalogue', navEstimate: 'Estimate', navAbout: 'About', navVisit: 'Visit', navContact: 'Contact',
  menuOpen: 'Open menu', menuClose: 'Close menu', proprietor: 'Proprietor',
  heroTitle: 'Jewellery for the moments that matter.',
  heroSub: 'Gold, silver and temple jewellery from a Kamareddy family workshop. Browse the designs, save your favourites, and ask us about price on WhatsApp.',
  heroCta: 'Browse designs', heroCall: 'Call the owner', heroPlace: 'Registration Office Road, Kamareddy',
  collectionsTitle: 'Shop by collection', collectionsBody: 'From bridal grandeur to light everyday pieces. Pick a collection to see its designs.', viewDesigns: 'View designs',
  catalogueTitle: 'Jewellery catalogue', catalogueBody: 'Open any design for a closer look, save the ones you like, then send them to us in one message.',
  browseFor: 'Browse for', everyone: 'Everyone', showing: 'Showing', design: 'design', designs: 'designs', for: 'for',
  enquireWa: 'Ask on WhatsApp', viewLarge: 'View', save: 'Save', saved: 'Saved', saveAria: 'Save to enquiry list', savedAria: 'Remove from enquiry list',
  noResults: 'No designs match this filter yet.', resetFilters: 'Show all designs',
  viewerLabel: 'Design preview', close: 'Close', zoomIn: 'Zoom in', zoomOut: 'Zoom out', resetZoom: 'Reset zoom', dragHint: 'Drag to move', pinchHint: 'Tap photo for full view · pinch to zoom',
  listTitle: 'Your enquiry list', listEmpty: 'Nothing saved yet. Tap Save on any design and send the whole list to us in one message.', listCount: 'saved', listOpen: 'Open enquiry list',
  listNote: 'Add a note (occasion, budget, weight)', listSend: 'Send list on WhatsApp', listClear: 'Clear list', remove: 'Remove',
  estTitle: 'Rate board and price estimate', estBody: 'Work out a rough price before you visit. Final price depends on the piece, so confirm with us.',
  rateBoard: 'Today’s rates per gram', rateGold24: 'Gold 24K', rateGold22: 'Gold 22K', rateSilver: 'Silver', rateUpdated: 'Updated', rateNone: 'Today’s rates are shared on call or WhatsApp.',
  rateAsk: 'Ask for today’s rate', rateCall: 'Call for rate',
  estMetal: 'Metal', estWeight: 'Weight in grams', estRate: 'Rate per gram (₹)', estMaking: 'Making charges (%)', estMakingHelp: 'Varies by design. Ask us for the exact figure.',
  estMetalValue: 'Metal value', estMakingAmt: 'Making charges', estGst: 'GST at 3%', estTotal: 'Approximate total', estEmpty: 'Enter the weight and rate to see an estimate.',
  estDisclaimer: 'This is an estimate only. Stones, hallmarking and today’s rate can change the final price.', estSend: 'Confirm this on WhatsApp',
  formTitle: 'Tell us what you have in mind', formBody: 'Fill in a few details and your message opens in WhatsApp, ready to send. You can add photos too.',
  formName: 'Your name', formWhat: 'What are you looking for?', formOccasion: 'Occasion', formBudget: 'Budget (optional)', formNeedBy: 'Needed by (optional)', formDetails: 'Details or reference', formSend: 'Send on WhatsApp',
  formWhatOptions: ['Necklace or haaram', 'Earrings', 'Bangles or kada', 'Ring', 'Full bridal set', 'Something else'],
  formOccasionOptions: ['Wedding', 'Engagement', 'Festival', 'Birth or naming ceremony', 'Gift', 'Everyday wear'],
  formRequired: 'Please add your name.',
  aboutTitle: 'A family workshop in Kamareddy', aboutBody: 'Talamadla Venkaiah & Sons works in gold and silver, from traditional temple pieces to light everyday designs. You deal directly with the proprietor, Talamadla Rajamouli.',
  a1t: 'Traditional craftsmanship', a1b: 'Detailed Indian ornament, made with care.', a2t: 'Custom designs', a2b: 'Bring a reference and we will discuss what is possible.', a3t: 'Gold and silver', a3b: 'Occasion pieces, everyday wear and gifts.', a4t: 'Direct conversation', a4b: 'Ask about rates and availability straight from the shop.',
  visitTitle: 'Visit the store', visitBody: 'See the designs up close, talk through a custom piece, and ask for today’s rates in person.', hours: 'Store hours', directions: 'Get directions', loadMap: 'Show map', mapNote: 'Loads Google Maps',
  faqTitle: 'Questions we hear often',
  faq: [
    ['How do I get the price of a design?', 'Tap Ask on WhatsApp on any design, or save a few and send the list. Prices depend on the day’s gold or silver rate and the weight, so we confirm them directly.'],
    ['Can I order a design that is not in the catalogue?', 'Yes. Send a photo or reference using the form above and we will talk through what is possible.'],
    ['How do I know today’s gold and silver rate?', 'Check the rate board when it is updated, or call or message us for the latest rate.'],
    ['Where is the shop and when is it open?', 'We are on Registration Office Road, NGO’s Colony, Kamareddy. Hours are Monday to Saturday, 10 AM to 8 PM. Please call ahead on Sundays.'],
  ],
  searchOpen: 'Search designs', searchPlaceholder: 'Search jhumkas, bridal… or a number like 112', searchInputLabel: 'Search the catalogue', searchClose: 'Close search', searchClear: 'Clear search',
  groupBrowse: 'Categories and occasions', groupDesigns: 'Designs', groupCategories: 'Browse by category', popularTitle: 'Popular searches', recentTitle: 'Recent searches', clearRecent: 'Clear',
  seeAll: 'See all results for', kindCategory: 'Category', kindOccasion: 'Occasion', kindTopic: 'Topic', alsoCalled: 'also called',
  noMatchTitle: 'We could not find a match for', noMatchBody: 'Try another word or pick a category. You can also ask us directly and we will help you find it.', askUsWa: 'Ask us on WhatsApp', tryCategories: 'Popular categories',
  resultsFor: 'Results for', occasionLabel: 'Occasion', clearFilter: 'Clear filter', searchHelp: 'Use the up and down arrow keys to move through suggestions, Enter to choose, Escape to close.',
  newArrivals: 'New arrivals', newArrivalsBody: 'Recently added designs.', featuredTitle: 'Featured designs', featuredBody: 'A few designs we would like you to see first.', occasionTitle: 'Shop by occasion', occasionBody: 'Start from the celebration and see what suits it.',
  recentlyViewed: 'Recently viewed', recentlyViewedBody: 'Pick up where you left off.', carouselPrev: 'Previous', carouselNext: 'Next', carouselLabel: 'carousel', carouselPause: 'Pause automatic scrolling', carouselPlay: 'Play automatic scrolling', carouselSlide: 'Scroll position', badgeNew: 'New', viewDesign: 'View design', occasionCount: 'designs',
  rateStrip: 'Today’s rates', perGram: '/g', rateStripUpdated: 'Updated',
  bookVisit: 'Book a visit or video call', bookVisitNote: 'Message us on WhatsApp to choose a day and time to see designs in the shop or on a video call.',
  noLabel: 'No.', haveNumber: 'Search designs by', enterIt: 'name or number', numberLabel: 'Design number', numberPlaceholder: 'Haram, bangles or 112', numberOpen: 'Search',
  numberNotFound: 'We could not find a design with number', numberNotFoundHelp: 'Please check the number. You can also ask us on WhatsApp and we will help.', numberNeed: 'Type a jewellery name or a design number, for example haram or 112.',
  callAbout: 'Call about {no}', waAbout: 'WhatsApp about {no}', numberSearchHint: 'Design number',
  catAll: 'All', showMore: 'Show more', showingOf: 'Showing', ofWord: 'of', shareWa: 'Share on WhatsApp', moreLike: 'More like this', prevDesign: 'Previous design', nextDesign: 'Next design', categoriesNav: 'Categories',
  attachAdd: 'Attach a photo', attachPhoto: 'Photo', attachHint: 'Add photos of designs you like. Only people with the link in your message can see them, and they are deleted after 60 days.', photoUploading: 'Uploading photos…', photoReady: 'Photos added. The shop gets them with your message.', photoFailed: 'A photo did not upload. Tap it to try again, or add it in the WhatsApp chat.', photoRetry: 'Try again',
  sendPhotoTitle: 'Did not find what you wanted?', sendPhotoBody: 'Send us a photo of what you are looking for on WhatsApp. We will see what is possible.', sendPhotoBtn: 'Send on WhatsApp',
  browseAll: 'Browse all designs', sheetBadge: 'Sheet', sheetNote: 'This photo shows many pieces. Tell us which one you like when you call or message.', designsCount: 'designs', loadingMore: 'Loading more designs',
  catalogueSeoTitle: 'Gold jewellery designs', shareMessage: 'Have a look at this design from Talamadla Venkaiah & Sons',
  footerLinks: 'Quick links', footerAddress: 'Address', rights: 'All rights reserved.',
  call: 'Call', whatsapp: 'WhatsApp', callNow: 'Call now', whatsappUs: 'WhatsApp us', lang: 'తెలుగు', langShort: 'తె', langAria: 'Switch to Telugu',
} as const

type Dict = { [K in keyof typeof en]: (typeof en)[K] extends readonly unknown[] ? readonly (readonly string[])[] | readonly string[] : string }

const te: Dict = {
  skip: 'కంటెంట్‌కు వెళ్ళండి',
  navHome: 'హోమ్', navCollections: 'కలెక్షన్లు', navCatalogue: 'కేటలాగ్', navEstimate: 'అంచనా', navAbout: 'మా గురించి', navVisit: 'సందర్శించండి', navContact: 'సంప్రదించండి',
  menuOpen: 'మెనూ తెరవండి', menuClose: 'మెనూ మూసివేయండి', proprietor: 'యజమాని',
  heroTitle: 'ముఖ్యమైన క్షణాలకు తగిన ఆభరణాలు.',
  heroSub: 'కామారెడ్డిలోని మా కుటుంబ వర్క్‌షాప్ నుండి బంగారం, వెండి, టెంపుల్ ఆభరణాలు. డిజైన్లు చూడండి, నచ్చినవి సేవ్ చేయండి, ధర కోసం WhatsApp లో అడగండి.',
  heroCta: 'డిజైన్లు చూడండి', heroCall: 'యజమానికి కాల్ చేయండి', heroPlace: 'రిజిస్ట్రేషన్ ఆఫీస్ రోడ్, కామారెడ్డి',
  collectionsTitle: 'కలెక్షన్ వారీగా చూడండి', collectionsBody: 'వధువు ఆభరణాల నుండి రోజువారీ తేలికపాటి ఆభరణాల వరకు. కలెక్షన్ ఎంచుకుని డిజైన్లు చూడండి.', viewDesigns: 'డిజైన్లు చూడండి',
  catalogueTitle: 'ఆభరణాల కేటలాగ్', catalogueBody: 'ఏ డిజైన్‌నైనా దగ్గరగా చూడండి, నచ్చినవి సేవ్ చేయండి, ఆపై అన్నీ ఒకే సందేశంలో మాకు పంపండి.',
  browseFor: 'ఎవరి కోసం', everyone: 'అందరికీ', showing: 'చూపిస్తున్నవి', design: 'డిజైన్', designs: 'డిజైన్లు', for: 'కోసం',
  enquireWa: 'WhatsApp లో అడగండి', viewLarge: 'చూడండి', save: 'సేవ్', saved: 'సేవ్ అయింది', saveAria: 'విచారణ జాబితాలో చేర్చండి', savedAria: 'విచారణ జాబితా నుండి తీసివేయండి',
  noResults: 'ఈ ఫిల్టర్‌కు సరిపోయే డిజైన్లు ఇంకా లేవు.', resetFilters: 'అన్ని డిజైన్లు చూపండి',
  viewerLabel: 'డిజైన్ ప్రివ్యూ', close: 'మూసివేయండి', zoomIn: 'పెద్దది చేయండి', zoomOut: 'చిన్నది చేయండి', resetZoom: 'జూమ్ రీసెట్', dragHint: 'కదిలించడానికి లాగండి', pinchHint: 'పూర్తిగా చూడటానికి ట్యాప్ చేయండి · రెండు వేళ్లతో జూమ్',
  listTitle: 'మీ విచారణ జాబితా', listEmpty: 'ఇంకా ఏదీ సేవ్ చేయలేదు. ఏ డిజైన్‌పైనైనా సేవ్ నొక్కి, జాబితాను ఒకే సందేశంలో మాకు పంపండి.', listCount: 'సేవ్ అయ్యాయి', listOpen: 'విచారణ జాబితా తెరవండి',
  listNote: 'గమనిక జోడించండి (సందర్భం, బడ్జెట్, బరువు)', listSend: 'జాబితాను WhatsApp లో పంపండి', listClear: 'జాబితా తొలగించండి', remove: 'తీసివేయండి',
  estTitle: 'రేట్ బోర్డ్ మరియు ధర అంచనా', estBody: 'రాకముందే సుమారు ధర తెలుసుకోండి. తుది ధర ఆభరణాన్ని బట్టి ఉంటుంది, కాబట్టి మాతో నిర్ధారించుకోండి.',
  rateBoard: 'ఈ రోజు గ్రాముకు రేట్లు', rateGold24: 'బంగారం 24K', rateGold22: 'బంగారం 22K', rateSilver: 'వెండి', rateUpdated: 'తాజా తేదీ', rateNone: 'ఈ రోజు రేట్లను కాల్ లేదా WhatsApp ద్వారా తెలియజేస్తాము.',
  rateAsk: 'ఈ రోజు రేటు అడగండి', rateCall: 'రేటు కోసం కాల్ చేయండి',
  estMetal: 'లోహం', estWeight: 'గ్రాముల్లో బరువు', estRate: 'గ్రాముకు రేటు (₹)', estMaking: 'మేకింగ్ ఛార్జీలు (%)', estMakingHelp: 'డిజైన్‌ను బట్టి మారుతుంది. ఖచ్చితమైన మొత్తం మమ్మల్ని అడగండి.',
  estMetalValue: 'లోహం విలువ', estMakingAmt: 'మేకింగ్ ఛార్జీలు', estGst: 'GST 3%', estTotal: 'సుమారు మొత్తం', estEmpty: 'అంచనా చూడటానికి బరువు, రేటు నమోదు చేయండి.',
  estDisclaimer: 'ఇది అంచనా మాత్రమే. రాళ్లు, హాల్‌మార్కింగ్, ఆ రోజు రేటు వల్ల తుది ధర మారవచ్చు.', estSend: 'WhatsApp లో నిర్ధారించుకోండి',
  formTitle: 'మీ మనసులో ఉన్నది చెప్పండి', formBody: 'కొన్ని వివరాలు నింపండి, మీ సందేశం WhatsApp లో సిద్ధంగా తెరుచుకుంటుంది. ఫోటోలు కూడా జోడించవచ్చు.',
  formName: 'మీ పేరు', formWhat: 'మీకు ఏమి కావాలి?', formOccasion: 'సందర్భం', formBudget: 'బడ్జెట్ (ఐచ్ఛికం)', formNeedBy: 'ఎప్పటికి కావాలి (ఐచ్ఛికం)', formDetails: 'వివరాలు లేదా రెఫరెన్స్', formSend: 'WhatsApp లో పంపండి',
  formWhatOptions: ['నెక్లెస్ లేదా హారం', 'చెవి ఆభరణాలు', 'గాజులు లేదా కడా', 'ఉంగరం', 'పూర్తి వధువు సెట్', 'ఇంకేదైనా'],
  formOccasionOptions: ['పెళ్లి', 'నిశ్చితార్థం', 'పండుగ', 'బారసాల / నామకరణం', 'బహుమతి', 'రోజువారీ వాడకం'],
  formRequired: 'దయచేసి మీ పేరు నమోదు చేయండి.',
  aboutTitle: 'కామారెడ్డిలో కుటుంబ వర్క్‌షాప్', aboutBody: 'తాళమడ్ల వెంకయ్య & సన్స్ బంగారం, వెండి ఆభరణాలు తయారు చేస్తుంది. సంప్రదాయ టెంపుల్ ఆభరణాల నుండి తేలికపాటి రోజువారీ డిజైన్ల వరకు. మీరు యజమాని తాళమడ్ల రాజమౌళి గారితో నేరుగా మాట్లాడవచ్చు.',
  a1t: 'సంప్రదాయ నైపుణ్యం', a1b: 'భారతీయ ఆభరణాల సూక్ష్మ పనితనం, శ్రద్ధతో.', a2t: 'కస్టమ్ డిజైన్లు', a2b: 'రెఫరెన్స్ తీసుకురండి, ఏమి సాధ్యమో మాట్లాడదాం.', a3t: 'బంగారం మరియు వెండి', a3b: 'శుభకార్యాలు, రోజువారీ వాడకం, బహుమతుల కోసం.', a4t: 'నేరుగా మాట్లాడండి', a4b: 'రేట్లు, లభ్యత గురించి షాప్‌ను నేరుగా అడగండి.',
  visitTitle: 'షాప్‌ను సందర్శించండి', visitBody: 'డిజైన్లను దగ్గరగా చూడండి, కస్టమ్ ఆభరణం గురించి మాట్లాడండి, ఈ రోజు రేట్లను నేరుగా అడగండి.', hours: 'షాప్ సమయాలు', directions: 'దారి చూపండి', loadMap: 'మ్యాప్ చూపండి', mapNote: 'Google Maps లోడ్ అవుతుంది',
  faqTitle: 'తరచుగా అడిగే ప్రశ్నలు',
  faq: [
    ['డిజైన్ ధర ఎలా తెలుసుకోవాలి?', 'ఏ డిజైన్‌పైనైనా WhatsApp లో అడగండి నొక్కండి, లేదా కొన్ని సేవ్ చేసి జాబితా పంపండి. ధర ఆ రోజు బంగారం లేదా వెండి రేటు, బరువును బట్టి ఉంటుంది కాబట్టి మేము నేరుగా తెలియజేస్తాము.'],
    ['కేటలాగ్‌లో లేని డిజైన్ ఆర్డర్ చేయవచ్చా?', 'చేయవచ్చు. పైన ఉన్న ఫారం ద్వారా ఫోటో లేదా రెఫరెన్స్ పంపండి, ఏమి సాధ్యమో మాట్లాడదాం.'],
    ['ఈ రోజు బంగారం, వెండి రేటు ఎలా తెలుసుకోవాలి?', 'రేట్ బోర్డ్ అప్‌డేట్ అయినప్పుడు అక్కడ చూడండి, లేదా తాజా రేటు కోసం కాల్ లేదా మెసేజ్ చేయండి.'],
    ['షాప్ ఎక్కడ ఉంది, ఎప్పుడు తెరిచి ఉంటుంది?', 'రిజిస్ట్రేషన్ ఆఫీస్ రోడ్, NGO’s కాలనీ, కామారెడ్డిలో ఉన్నాము. సోమవారం నుండి శనివారం ఉదయం 10 నుండి రాత్రి 8 వరకు. ఆదివారం వచ్చే ముందు కాల్ చేయండి.'],
  ],
  searchOpen: 'డిజైన్లు వెతకండి', searchPlaceholder: 'జూకాలు, వధువు… లేదా 112 వంటి నంబర్ వెతకండి', searchInputLabel: 'కేటలాగ్‌లో వెతకండి', searchClose: 'శోధన మూసివేయండి', searchClear: 'శోధన తొలగించండి',
  groupBrowse: 'వర్గాలు మరియు సందర్భాలు', groupDesigns: 'డిజైన్లు', groupCategories: 'వర్గం వారీగా చూడండి', popularTitle: 'ప్రసిద్ధ శోధనలు', recentTitle: 'ఇటీవలి శోధనలు', clearRecent: 'తొలగించండి',
  seeAll: 'అన్ని ఫలితాలు చూడండి', kindCategory: 'వర్గం', kindOccasion: 'సందర్భం', kindTopic: 'అంశం', alsoCalled: 'ఇలా కూడా అంటారు',
  noMatchTitle: 'ఇందుకు సరిపోయేవి దొరకలేదు', noMatchBody: 'వేరే పదం ప్రయత్నించండి లేదా ఒక వర్గం ఎంచుకోండి. మమ్మల్ని నేరుగా అడిగితే మేము వెతికి చెబుతాము.', askUsWa: 'WhatsApp లో మమ్మల్ని అడగండి', tryCategories: 'ప్రసిద్ధ వర్గాలు',
  resultsFor: 'ఫలితాలు', occasionLabel: 'సందర్భం', clearFilter: 'ఫిల్టర్ తొలగించండి', searchHelp: 'సూచనల మధ్య కదలడానికి పైకి కిందికి బాణం కీలు, ఎంచుకోవడానికి Enter, మూసివేయడానికి Escape వాడండి.',
  newArrivals: 'కొత్త డిజైన్లు', newArrivalsBody: 'ఇటీవల చేర్చిన డిజైన్లు.', featuredTitle: 'ప్రత్యేక డిజైన్లు', featuredBody: 'ముందుగా మీరు చూడాలని మేము కోరుకునే కొన్ని డిజైన్లు.', occasionTitle: 'సందర్భం వారీగా చూడండి', occasionBody: 'వేడుక నుండి మొదలుపెట్టి, దానికి నప్పేవి చూడండి.',
  recentlyViewed: 'ఇటీవల చూసినవి', recentlyViewedBody: 'ఆపిన చోటు నుండి కొనసాగించండి.', carouselPrev: 'ముందుది', carouselNext: 'తర్వాతది', carouselLabel: 'క్యారౌసెల్', carouselPause: 'ఆటోమేటిక్ స్క్రోలింగ్ ఆపండి', carouselPlay: 'ఆటోమేటిక్ స్క్రోలింగ్ మొదలుపెట్టండి', carouselSlide: 'స్క్రోల్ స్థానం', badgeNew: 'కొత్త', viewDesign: 'డిజైన్ చూడండి', occasionCount: 'డిజైన్లు',
  rateStrip: 'ఈ రోజు రేట్లు', perGram: '/గ్రా', rateStripUpdated: 'తాజా తేదీ',
  bookVisit: 'షాప్ సందర్శన లేదా వీడియో కాల్ బుక్ చేయండి', bookVisitNote: 'షాప్‌లో లేదా వీడియో కాల్‌లో డిజైన్లు చూడటానికి రోజు, సమయం ఎంచుకోవడానికి WhatsApp లో మాకు సందేశం పంపండి.',
  noLabel: 'నం.', haveNumber: 'డిజైన్లు వెతకండి:', enterIt: 'పేరు లేదా నంబర్', numberLabel: 'డిజైన్ నంబర్', numberPlaceholder: 'హారం, గాజులు లేదా 112', numberOpen: 'వెతకండి',
  numberNotFound: 'ఈ నంబర్ ఉన్న డిజైన్ దొరకలేదు', numberNotFoundHelp: 'దయచేసి నంబర్ సరిచూడండి. WhatsApp లో మమ్మల్ని అడగవచ్చు, మేము సహాయం చేస్తాము.', numberNeed: 'ఆభరణం పేరు లేదా డిజైన్ నంబర్ టైప్ చేయండి, ఉదా. హారం లేదా 112.',
  callAbout: '{no} గురించి కాల్ చేయండి', waAbout: '{no} గురించి WhatsApp చేయండి', numberSearchHint: 'డిజైన్ నంబర్',
  catAll: 'అన్నీ', showMore: 'ఇంకా చూపండి', showingOf: 'చూపిస్తున్నవి', ofWord: 'లో', shareWa: 'WhatsApp లో షేర్ చేయండి', moreLike: 'ఇలాంటివి మరిన్ని', prevDesign: 'ముందు డిజైన్', nextDesign: 'తర్వాత డిజైన్', categoriesNav: 'వర్గాలు',
  attachAdd: 'ఫోటో జోడించండి', attachPhoto: 'ఫోటో', attachHint: 'మీకు నచ్చిన డిజైన్ల ఫోటోలు జోడించండి. మీ సందేశంలోని లింక్ ఉన్నవారు మాత్రమే వాటిని చూడగలరు, 60 రోజుల తర్వాత తొలగిపోతాయి.', photoUploading: 'ఫోటోలు అప్‌లోడ్ అవుతున్నాయి…', photoReady: 'ఫోటోలు జోడించబడ్డాయి. మీ సందేశంతో షాపుకు చేరతాయి.', photoFailed: 'ఒక ఫోటో అప్‌లోడ్ కాలేదు. మళ్ళీ ప్రయత్నించడానికి దానిపై నొక్కండి, లేదా WhatsApp చాట్‌లో జోడించండి.', photoRetry: 'మళ్ళీ ప్రయత్నించండి',
  sendPhotoTitle: 'మీకు కావలసినది దొరకలేదా?', sendPhotoBody: 'ఫోటో పంపండి లేదా మీకు ఏమి కావాలో చెప్పండి, ఏమి సాధ్యమో చూస్తాము.', sendPhotoBtn: 'WhatsApp లో ఫోటో పంపండి',
  browseAll: 'అన్ని డిజైన్లు చూడండి', sheetBadge: 'షీట్', sheetNote: 'ఈ ఫోటోలో చాలా ఆభరణాలు ఉన్నాయి. కాల్ లేదా మెసేజ్ చేసేటప్పుడు మీకు నచ్చినది ఏదో చెప్పండి.', designsCount: 'డిజైన్లు', loadingMore: 'మరిన్ని డిజైన్లు లోడ్ అవుతున్నాయి',
  catalogueSeoTitle: 'బంగారు ఆభరణాల డిజైన్లు', shareMessage: 'తాళమడ్ల వెంకయ్య & సన్స్ నుండి ఈ డిజైన్ చూడండి',
  footerLinks: 'త్వరిత లింకులు', footerAddress: 'చిరునామా', rights: 'అన్ని హక్కులూ ఆరక్షితం.',
  call: 'కాల్', whatsapp: 'WhatsApp', callNow: 'కాల్ చేయండి', whatsappUs: 'WhatsApp చేయండి', lang: 'English', langShort: 'EN', langAria: 'Switch to English',
}

const dicts = { en, te } as const

type Key = keyof typeof en
type I18n = { lang: Lang; setLang: (l: Lang) => void; t: <K extends Key>(k: K) => (typeof en)[K]; label: (s: string) => string }
const Ctx = createContext<I18n | null>(null)

const initial = (): Lang => {
  try {
    const s = localStorage.getItem('tvs-lang')
    if (s === 'en' || s === 'te') return s
  } catch { /* ignore */ }
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('te') ? 'te' : 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial)
  const setLang = useCallback((l: Lang) => { setLangState(l); try { localStorage.setItem('tvs-lang', l) } catch { /* ignore */ } }, [])
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  const value = useMemo<I18n>(() => ({
    lang, setLang,
    t: (k => dicts[lang][k] as never) as I18n['t'],
    label: s => translateLabel(lang, s),
  }), [lang, setLang])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
export function useI18n() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useI18n must be used inside I18nProvider')
  return c
}
