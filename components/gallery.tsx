'use client'

import { useCopy } from './village-site'

// [file in /public/photos, Marathi caption, English caption]
export type Shot = [string, string, string]

const yatra: [string, string] = ['श्री मेसाई देवस्थान यात्रा महोत्सव', 'Shri Messai Devasthan Yatra festival']
const navratri: [string, string] = ['नवरात्र महोत्सव', 'Navratri festival']
const garden: [string, string] = ['परसबाग: जि.प. प्राथमिक शाळा, बाभळगांव', 'Kitchen garden: Z.P. Primary School, Babhalgaon']
const yoga: [string, string] = ['योग दिवस', 'Yoga Day']

export const templeShots: Shot[] = [
  ['messai-temple', 'श्री मेसाई देवस्थान', 'Shri Messai Devasthan'],
  ['messai-devi', 'श्री मेसाई देवी', 'Shri Messai Devi'],
]

export const galleryGroups: { mr: string; en: string; shots: Shot[] }[] = [
  { mr: 'श्री मेसाई देवस्थान व उत्सव', en: 'Messai Devasthan and festivals', shots: [
    ...templeShots,
    ['temple-paintings', 'मंदिरातील देवी चित्रे', 'Goddess paintings at the temple'],
    ['yatra-palkhi', ...yatra],
    ['yatra-performer', ...yatra],
    ['yatra-costumes', ...yatra],
    ['yatra-masks', 'उत्सवाच्या मुखवट्यांची तयारी', 'Preparing festival masks'],
    ['festival-procession', 'रात्रीची उत्सव मिरवणूक', 'Festival procession at night'],
    ['bullock-procession', 'बैलगाडी मिरवणूक', 'Bullock-cart procession'],
    ['navratri-gathering', ...navratri],
    ['navratri-aarti', ...navratri],
    ['navratri-puja', ...navratri],
  ] },
  { mr: 'आपली शाळा', en: 'Our school', shots: [
    ['parasbaug-work', ...garden],
    ['parasbaug-digging', ...garden],
    ['yoga-day', ...yoga],
    ['school-yoga', ...yoga],
    ['yoga-day-shade', ...yoga],
    ['teachers-farewell', 'शिक्षकांचा सेवापूर्ती गौरव सोहळा', 'Retirement felicitation of teachers'],
    ['student-felicitation', 'विद्यार्थिनीचा सत्कार', 'Felicitating a student'],
    ['school-certificate', 'विद्यार्थ्याला प्रमाणपत्र प्रदान', 'Presenting a certificate to a student'],
    ['notebook-distribution', 'वह्या वाटप', 'Notebook distribution'],
    ['school-tree-planting', 'शाळेत वृक्षारोपण', 'Tree planting at school'],
    ['school-assembly', 'शाळेचा परिपाठ', 'School assembly'],
    ['school-circle-game', 'शाळेतील उपक्रम', 'A school activity'],
    ['school-yard', 'शाळेचा परिसर', 'The school grounds'],
    ['school-rally', 'विद्यार्थ्यांची प्रभात फेरी', 'Students’ rally'],
  ] },
  { mr: 'विकासकामे व शेती', en: 'Development and farming', shots: [
    ['well-bhumipujan', 'सार्वजनिक पाणीपुरवठा विहीर भूमीपूजन', 'Ground-breaking for the public water supply well'],
    ['tank-bhumipujan', 'पाणी टाकी भूमीपूजन', 'Ground-breaking for the water tank'],
    ['well-construction', 'विहिरीचे बांधकाम', 'Well under construction'],
    ['well-water', 'पाणीपुरवठा विहीर', 'Water supply well'],
    ['water-meeting', 'पावसाचे पाणी साठवण बैठक', 'Rainwater harvesting meeting'],
    ['farm-planning-meeting', 'हवामान अनुकूल कृषी आराखडा बैठक', 'Climate-resilient farm planning meeting'],
    ['polyhouse-visit', 'शेडनेट शेतीला भेट', 'Visit to a shade-net farm'],
    ['vermicompost', 'गांडूळ खत प्रकल्प भेट', 'Visit to a vermicompost unit'],
    ['sapling-planting', 'वृक्षारोपण', 'Planting a sapling'],
    ['tree-plantation', 'रोप भेट देऊन सत्कार', 'Welcome with a sapling'],
  ] },
  { mr: 'ग्रामपंचायत व ग्रामस्थ', en: 'Panchayat and people', shots: [
    ['tb-free-award', 'टीबी मुक्त ग्रामपंचायत अभियान गौरव सोहळा', 'TB-Free Gram Panchayat campaign felicitation'],
    ['day-with-villagers', 'एक दिवस गावकऱ्यांसोबत', 'A day with the villagers'],
    ['panchayat-meeting', 'ग्रामपंचायत कार्यालयातील बैठक', 'Meeting at the Panchayat office'],
    ['villagers-meeting', 'ग्रामस्थांची बैठक', 'Villagers’ meeting'],
    ['women-meeting', 'महिलांची बैठक', 'Women’s meeting'],
    ['women-felicitation', 'ग्रामपंचायतीतील महिला', 'Women of the Panchayat'],
    ['sarpanch-records', 'कार्यालयीन कामकाज', 'At work in the Panchayat office'],
    ['health-camp', 'आरोग्य शिबिर', 'Health camp'],
    ['blood-donation', 'रक्तदान', 'Blood donation'],
    ['aadhaar-camp', 'आधार कार्ड नोंदणी व नूतनीकरण शिबिर', 'Aadhaar enrolment and update camp'],
    ['anganwadi-visit', 'चिमुकल्यांची ग्रामपंचायत भेट', 'Little ones visit the Panchayat office'],
    ['village-visit', 'गावभेटीतील स्वागत', 'Welcoming a visitor to the village'],
  ] },
  { mr: 'राष्ट्रीय सण', en: 'National days', shots: [
    ['flag-salute', 'ध्वजवंदन', 'Saluting the national flag'],
    ['school-flag-hoisting', 'शाळेतील ध्वजारोहण', 'Flag hoisting at school'],
    ['child-salute', 'चिमुकल्याची सलामी', 'A little one’s salute'],
    ['village-rally', 'गावातील प्रभात फेरी', 'Rally through the village'],
  ] },
]

const highlightFiles = ['messai-temple', 'yatra-palkhi', 'navratri-gathering', 'yoga-day', 'parasbaug-digging', 'well-bhumipujan', 'tank-bhumipujan', 'teachers-farewell', 'tb-free-award', 'flag-salute', 'festival-procession', 'child-salute']
export const highlights: Shot[] = highlightFiles.map(file => galleryGroups.flatMap(g => g.shots).find(shot => shot[0] === file)!)

export function Photo({ file, caption }: { file: string; caption: string }) {
  return <figure className="photo"><img src={`/photos/${file}.jpg`} alt={caption} loading="lazy"/><figcaption>{caption}</figcaption></figure>
}

export function Temple() {
  const t = useCopy()
  return <div className="temple">
    <div className="eyebrow">SHRI MESSAI DEVASTHAN</div>
    <h2>{t('श्री मेसाई देवस्थान', 'Shri Messai Devasthan')}</h2>
    <p>{t('श्री मेसाई देवस्थान हे धाराशिव जिल्ह्यातील राज्य शासनाचा “क” वर्ग दर्जा प्राप्त पर्यटन स्थळ आहे.', 'Shri Messai Devasthan is a tourist site in Dharashiv district with “C” class status from the State Government.')}</p>
    <div className="photo-pair temple-pair">{templeShots.map(([file, mr, en]) => <Photo key={file} file={file} caption={t(mr, en)}/>)}</div>
  </div>
}

export function Gallery({ shots }: { shots: Shot[] }) {
  const t = useCopy()
  return <div className="gallery">{shots.map(([file, mr, en]) => <Photo key={file} file={file} caption={t(mr, en)}/>)}</div>
}
