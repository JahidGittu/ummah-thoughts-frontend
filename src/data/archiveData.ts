export interface BoyanClip {
  id: string;
  scholarNameEn: string;
  scholarNameBn: string;
  scholarTitleEn: string;
  scholarTitleBn: string;
  quoteEn: string;
  quoteBn: string;
  explanationEn: string;
  explanationBn: string;
  duration: string;
  verdictTagEn: string;
  verdictTagBn: string;
  accentClass: string;
  youtubeSearchQuery: string;
}

export interface ArchiveCategoryMeta {
  id: string;
  nameEn: string;
  nameBn: string;
  count: number;
}

export interface DebateTurn {
  id: string;
  side: 'question' | 'response';
  speakerNameEn: string;
  speakerNameBn: string;
  roleEn: string;
  roleBn: string;
  messageEn: string;
  messageBn: string;
  analogyEn?: string;
  analogyBn?: string;
  referenceEn?: string;
  referenceBn?: string;
  timestampEn?: string;
  timestampBn?: string;
}

export interface ArchiveSourceNote {
  id: string;
  badgeEn: string;
  badgeBn: string;
  titleEn: string;
  titleBn: string;
  authorNoteEn?: string;
  authorNoteBn?: string;
  bodyEn: string;
  bodyBn: string;
  warningBannerEn?: string;
  warningBannerBn?: string;
}

export interface ArchiveItemData {
  id: number;
  titleEn: string;
  titleBn: string;
  excerptEn: string;
  excerptBn: string;
  contentEn: string;
  contentBn: string;
  keyPointsEn: string[];
  keyPointsBn: string[];
  category: string;
  categoryBn: string;
  scholar: string;
  scholarBn: string;
  references: number;
  complexity: 'beginner' | 'intermediate' | 'advanced';
  date: string;
  dateBn: string;
  timeframe: 'week' | 'month' | 'year';
  views: number;
  verdictType: 'ijma' | 'jumhur' | 'ikhtilaf';
  boyans: BoyanClip[];
  debateThreadTitleEn?: string;
  debateThreadTitleBn?: string;
  debateThreadSubtitleEn?: string;
  debateThreadSubtitleBn?: string;
  debateThread?: DebateTurn[];
  sourceNotes?: ArchiveSourceNote[];
  bannerImage?: string;
}

export const ARCHIVE_COVER_BY_ID: Record<number, string> = {
  1: '/images/archive/salah-editorial.jpg',
  2: '/images/archive/salah-editorial.jpg',
  3: '/images/archive/economics-balance.svg',
  4: '/images/archive/adab-ikhtilaf.jpg',
  5: '/images/archive/aqidah-illuminated.svg',
  6: '/images/archive/siyasah-shariyyah.jpg',
  7: '/images/archive/economics-balance.svg',
  8: '/images/archive/heritage-sanctuary.svg',
  9: '/images/archive/heritage-sanctuary.svg',
  10: '/images/archive/siyasah-shariyyah.jpg',
  11: '/images/archive/tadarruj-horizon.svg',
  12: '/images/archive/adab-ikhtilaf.jpg',
  13: '/images/archive/economics-balance.svg',
};

export function getArchiveBanner(item: Pick<ArchiveItemData, 'id' | 'category' | 'bannerImage'>): string {
  if (item.bannerImage) return item.bannerImage;
  if (ARCHIVE_COVER_BY_ID[item.id]) return ARCHIVE_COVER_BY_ID[item.id];
  const cat = item.category.toLowerCase();
  if (cat.includes('prayer')) return '/images/archive/salah-editorial.jpg';
  if (cat.includes('econom')) return '/images/archive/economics-balance.svg';
  if (cat.includes('gradual')) return '/images/archive/tadarruj-horizon.svg';
  if (cat.includes('shura') || cat.includes('democracy')) return '/images/archive/siyasah-shariyyah.jpg';
  if (cat.includes('ikhtilaf')) return '/images/archive/adab-ikhtilaf.jpg';
  return '/images/archive/aqidah-illuminated.svg';
}

export interface TrustedScholarFallback {
  id: string;
  name: string;
  nameEn: string;
  initialsBn: string;
  initialsEn: string;
  photoUrl: string;
  institutionBn: string;
  institutionEn: string;
  email: string;
  specialization: string;
  specializationBn: string;
  bioBn: string;
  bioEn: string;
  tagsBn: string[];
  tagsEn: string[];
  notableWorksBn: string;
  notableWorksEn: string;
  worksCount: number;
  bannerGradient: string;
}

export const ARCHIVE_CATEGORIES: ArchiveCategoryMeta[] = [
  { id: 'ibadah', nameEn: 'Prayer & Worship', nameBn: 'নামাজ ও ইবাদত', count: 42 },
  { id: 'aqidah', nameEn: 'Aqidah & Sunnah', nameBn: 'আকীদা ও সুন্নাহ', count: 31 },
  { id: 'finance', nameEn: 'Islamic Economics', nameBn: 'ইসলামী অর্থনীতি', count: 42 },
  { id: 'ikhtilaf', nameEn: 'Adab of Ikhtilaf', nameBn: 'ইখতিলাফের আদব', count: 24 },
  { id: 'social', nameEn: 'Social Customs', nameBn: 'সামাজিক প্রথা ও আমল', count: 28 },
  { id: 'democracy', nameEn: 'Democracy & Islam', nameBn: 'গণতন্ত্র ও ইসলাম', count: 38 },
  { id: 'gradualism', nameEn: 'Gradual Implementation', nameBn: 'ক্রমান্বয়ে বাস্তবায়ন', count: 29 },
  { id: 'shura', nameEn: 'Shura & Governance', nameBn: 'শূরা ও শাসনব্যবস্থা', count: 23 },
];

export const TRUSTED_SCHOLARS_FALLBACK: TrustedScholarFallback[] = [
  {
    id: 'scholar-abdullah-jahangir',
    name: 'ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.)',
    nameEn: 'Dr. Khondaker Abdullah Jahangir (rh.)',
    initialsBn: 'আ.জা',
    initialsEn: 'AJ',
    photoUrl: '/scholars/abdullah-jahangir.svg',
    institutionBn: 'অধ্যাপক ও গবেষক · কুষ্টিয়া ইসলামী বিশ্ববিদ্যালয়',
    institutionEn: 'Professor & Researcher · Islamic University Kushtia',
    email: 'archive@ummahthoughts.org',
    specialization: 'Aqeedah, Hadith & Fiqh',
    specializationBn: 'হাদীস, আকীদা ও ইখতিলাফ',
    bioBn: 'হাদীসের জাল-যয়ীফ যাচাই, ইখতিলাফের আদব এবং সাধারণ মুসলিমদের মধ্যকার বিভ্রান্তি ও বাড়াবাড়ি নিরসনে অবিস্মরণীয় গবেষণাকর্ম রেখে গেছেন।',
    bioEn: 'Renowned for Hadith verification, clarifying everyday misconceptions, and fostering unity through Adab al-Ikhtilaf.',
    tagsBn: ['সহীহ হাদীস যাচাই', 'ইসলামী আকীদা', 'ইখতিলাফের আদব'],
    tagsEn: ['Hadith Verification', 'Authentic Aqidah', 'Adab al-Ikhtilaf'],
    notableWorksBn: 'এহইয়াউস সুনান · হাদীসের নামে জালিয়াতি',
    notableWorksEn: 'Ehyaus Sunan · Fabrications in Hadith',
    worksCount: 34,
    bannerGradient: 'from-emerald-900 via-emerald-800 to-teal-800',
  },
  {
    id: 'scholar-ahmadullah',
    name: 'শায়খ আহমাদুল্লাহ',
    nameEn: 'Shaykh Ahmadullah',
    initialsBn: 'শা.আ',
    initialsEn: 'SA',
    photoUrl: '/scholars/ahmadullah.svg',
    institutionBn: 'চেয়ারম্যান · আস-সুন্নাহ ফাউন্ডেশন',
    institutionEn: 'Chairman · As-Sunnah Foundation',
    email: 'sh.ahmadullah@ummahthoughts.org',
    specialization: 'Contemporary Fiqh & Worship',
    specializationBn: 'সমসাময়িক ফিকহ ও দাওয়াহ',
    bioBn: 'দৈনন্দিন নামাজ, যাকাত, সুদ ও সামাজিক লেনদেন বিষয়ে কুরআন-সুন্নাহভিত্তিক সহজ ও ভারসাম্যপূর্ণ সমাধান তুলে ধরেন।',
    bioEn: 'Presents accessible, balanced Quran-and-Sunnah solutions for everyday worship, finance, and social conduct.',
    tagsBn: ['দৈনন্দিন মাসআলা', 'সমসাময়িক অর্থনীতি', 'সেবামূলক দাওয়াহ'],
    tagsEn: ['Everyday Fiqh', 'Islamic Finance', 'Practical Dawah'],
    notableWorksBn: 'মাসআলা-মাসায়েল ও সামাজিক সংস্কার',
    notableWorksEn: 'Everyday Fatwa Series & Social Reform',
    worksCount: 41,
    bannerGradient: 'from-teal-900 via-emerald-800 to-cyan-900',
  },
  {
    id: 'scholar-abdul-malek',
    name: 'মাওলানা মুফতি আবদুল মালেক',
    nameEn: 'Mufti Abdul Malek',
    initialsBn: 'আ.মা',
    initialsEn: 'AM',
    photoUrl: '/scholars/abdul-malek.svg',
    institutionBn: 'খতিব, বায়তুল মোকাররম জাতীয় মসজিদ · মারকাযুদ দাওয়াহ',
    institutionEn: 'Khatib, Baitul Mukarram · Markazud Dawah Al-Islamia',
    email: 'mufti.malek@ummahthoughts.org',
    specialization: 'Usul al-Fiqh & Hadith Sciences',
    specializationBn: 'উলূমুল হাদীস, ফিকহ ও ফতোয়া',
    bioBn: 'বায়তুল মোকাররম জাতীয় মসজিদের খতিব ও প্রখ্যাত মুহাদ্দিস; প্রামাণিক ফিকহ ও হাদীসের আলোকে সূক্ষ্ম মাসআলার সমাধান দেন।',
    bioEn: 'Khatib of Baitul Mukarram National Mosque and senior jurist specializing in classical Usul al-Fiqh and Hadith criticism.',
    tagsBn: ['উলূমুল হাদীস', 'উসূলুল ফিকহ', 'প্রামাণিক ফতোয়া'],
    tagsEn: ['Ulum al-Hadith', 'Usul al-Fiqh', 'Authoritative Fatwa'],
    notableWorksBn: 'আল-মাদখাল ইলা উলূমিল হাদীস · মাসিক আল-কাউসার',
    notableWorksEn: 'Al-Madkhal ila Ulum al-Hadith · Al-Kawsar',
    worksCount: 29,
    bannerGradient: 'from-slate-900 via-emerald-900 to-amber-900',
  },
  {
    id: 'scholar-mustaqunnabi',
    name: 'মুফতি মুস্তাকুন্নবী কাসেমী',
    nameEn: 'Mufti Mustaqunnabi Qasemi',
    initialsBn: 'মু.মু',
    initialsEn: 'MM',
    photoUrl: '/scholars/mustaqunnabi.svg',
    institutionBn: 'আত্মশুদ্ধি, ফিকহ ও মূলধারার দ্বীনি নেতৃত্ব',
    institutionEn: 'Tazkiyah, Fiqh & Mainstream Guidance',
    email: 'mufti.mustaqunnabi@ummahthoughts.org',
    specialization: 'Aqeedah & Inter-School Unity',
    specializationBn: 'আকীদা ও উম্মাহর ঐক্য',
    bioBn: 'আহলে সুন্নাহর ভেতরের বৈধ মতভেদে পারস্পরিক শ্রদ্ধা বজায় রাখা এবং সাধারণ মানুষকে ফিতনা থেকে দূরে রাখার দাওয়াতে সক্রিয়।',
    bioEn: 'Advocates scholarly respect across valid Sunni jurisprudence differences and shields the public from sectarian fitnah.',
    tagsBn: ['আত্মশুদ্ধি', 'মতভেদের আদব', 'সমাজ সংস্কার'],
    tagsEn: ['Tazkiyah', 'Scholarly Unity', 'Fitnah Prevention'],
    notableWorksBn: 'ফিকহী সমন্বয় ও ইসলাহী বয়ান',
    notableWorksEn: 'Jurisprudential Harmony & Reform Lectures',
    worksCount: 22,
    bannerGradient: 'from-amber-950 via-emerald-900 to-stone-900',
  },
  {
    id: 'scholar-enayetullah-abbasi',
    name: 'ড. এনায়েত উল্লাহ আব্বাসী',
    nameEn: 'Dr. Enayetullah Abbasi',
    initialsBn: 'এ.আ',
    initialsEn: 'EA',
    photoUrl: '/scholars/abbasi.svg',
    institutionBn: 'আহলুস সুন্নাহ ওয়াল জামাআহ · তুলনামূলক আকীদা ও ফিকহ',
    institutionEn: 'Ahlus Sunnah wal Jamaah · Comparative Fiqh & Aqidah',
    email: 'dr.abbasi@ummahthoughts.org',
    specialization: 'Quran, Sunnah & Islamic Governance',
    specializationBn: 'কুরআন-সুন্নাহ ও তুলনামূলক দলীল',
    bioBn: 'কুরআন ও সুন্নাহর দলীল উপস্থাপনের পাশাপাশি সমসাময়িক সমাজ ও রাষ্ট্রীয় ন্যায়বিচার বিষয়ে দিকনির্দেশনামূলক বক্তব্য দেন।',
    bioEn: 'Speaks on primary Quranic-Sunnah proofs alongside contemporary social accountability and Islamic governance principles.',
    tagsBn: ['তুলনামূলক দলীল', 'আকীদা সুরক্ষা', 'ইসলামী শাসননীতি'],
    tagsEn: ['Comparative Dalil', 'Aqidah Defense', 'Siyasah Ethics'],
    notableWorksBn: 'তুলনামূলক ফিকহ ও আকীদাহ বিষয়ক লেকচার',
    notableWorksEn: 'Comparative Fiqh & Creed Discourse',
    worksCount: 26,
    bannerGradient: 'from-slate-900 via-teal-900 to-emerald-900',
  },
  {
    id: 'scholar-arif-bin-habib',
    name: 'মুফতি আরিফ বিন হাবিব',
    nameEn: 'Mufti Arif Bin Habib',
    initialsBn: 'আ.হা',
    initialsEn: 'AB',
    photoUrl: '/scholars/arif-bin-habib.svg',
    institutionBn: 'হাদীস, ফিকহ ও সমসাময়িক দ্বীনি দাওয়াহ',
    institutionEn: 'Hadith, Fiqh & Contemporary Islamic Dawah',
    email: 'mufti.arif@ummahthoughts.org',
    specialization: 'Hadith, Fiqh & Contemporary Guidance',
    specializationBn: 'হাদীস, ফিকহ ও দাওয়াহ',
    bioBn: 'কুরআন ও সহীহ সুন্নাহর দলীলের আলোকে দৈনন্দিন ফিকহী মাসআলা, আকীদা ও সামাজিক বিভ্রান্তির সুস্পষ্ট ও বিনয়ী সমাধান তুলে ধরেন।',
    bioEn: 'Presents clear, courteous, Quran-and-Sunnah grounded rulings on everyday fiqh questions, creed, and social misconceptions.',
    tagsBn: ['সহীহ দলীল', 'দৈনন্দিন ফিকহ', 'হিকমতপূর্ণ দাওয়াহ'],
    tagsEn: ['Authentic Dalil', 'Everyday Fiqh', 'Wise Dawah'],
    notableWorksBn: 'দলীলভিত্তিক ফিকহী আলোচনা ও প্রশ্নোত্তর',
    notableWorksEn: 'Evidence-Based Fiqh Lectures & Q&A',
    worksCount: 24,
    bannerGradient: 'from-emerald-950 via-emerald-800 to-slate-900',
  },
];

export const ARCHIVE_DISCUSSIONS: ArchiveItemData[] = [
  {
    id: 1,
    titleEn: 'Tarawih Prayer: 8 vs 20 Rakats — Final Verified Verdict',
    titleBn: 'তারাবীহ নামাজ: ৮ নাকি ২০ রাকাত — আলেমদের চূড়ান্ত সমাধান',
    excerptEn:
      'A calm, evidence-backed summary showing why both practices exist in authentic tradition and why mosque disputes are prohibited...',
    excerptBn:
      '৮ ও ২০ রাকাত উভয় আমলের সালাফ ও হাদীস ভিত্তি এবং মসজিদে এ নিয়ে বিবাদ করা কেন হারাম তার সহজ সারমর্ম...',
    contentEn:
      'Fighting or accusing fellow Muslims over 8 vs 20 Rakats of Tarawih contradicts scholarly consensus. Both practices carry documented precedent from the early generations. 20 Rakats is the established majority practice across the four classical madhhabs since the era of Umar (RA), while 8 Rakats also has authentic narrations cited by scholars. The verified takeaway: pray either with sincerity and khushu, stay behind the Imam in congregation, and never break masjid unity over the count.',
    contentBn:
      'তারাবীহ নামাজের রাকাত সংখ্যা নিয়ে সমাজে ঝগড়া ও একে অপরকে বিদআতি বলা সম্পূর্ণ অজ্ঞতা। ৮ রাকাত ও ২০ রাকাত—উভয় আমলের পক্ষেই সালাফ ও প্রামাণিক হাদীসের ভিত্তি রয়েছে। হযরত উমর (রা.)-এর যুগ থেকে চার মাযহাবের জুমহুর আলেমদের অবিচ্ছিন্ন আমল ২০ রাকাত। চূড়ান্ত সারমর্ম হলো: আপনি খুশু-খুজুসহ যেকোনোটি আদায় করতে পারেন; মসজিদে জামাতে ২০ রাকাত হলে ইমামের সাথে শেষ পর্যন্ত থাকাই উত্তম এবং কোনোভাবেই বিবাদ করা যাবে না।',
    keyPointsEn: [
      'Both 8 and 20 Rakats carry authentic precedent from early generations.',
      '20 Rakats is the continuous majority practice of the Sahabah and four madhhabs.',
      'Dividing masjids or mocking fellow worshippers over Tarawih count is prohibited.',
    ],
    keyPointsBn: [
      '৮ ও ২০ রাকাত—উভয় আমলেরই সালাফে সালেহীনের যুগে প্রামাণিক ভিত্তি রয়েছে।',
      'সাহাবায়ে কেরাম ও চার মাযহাবের জুমহুর আলেমদের অবিচ্ছিন্ন আমল হলো ২০ রাকাত।',
      'রাকাত সংখ্যা নিয়ে মসজিদে ঝগড়া বা কটাক্ষ করা শরীয়াহর দৃষ্টিতে নিন্দনীয়।',
    ],
    category: 'Prayer & Worship',
    categoryBn: 'নামাজ ও ইবাদত',
    scholar: 'Dr. Abdullah Jahangir (rh.), Shaykh Ahmadullah & Mufti Abdul Malek',
    scholarBn: 'ড. আবদুল্লাহ জাহাঙ্গীর (রহ.), শায়খ আহমাদুল্লাহ ও মুফতি আবদুল মালেক',
    references: 14,
    complexity: 'beginner',
    date: '1447 Ramadan',
    dateBn: '১৪৪৭ রমজান',
    timeframe: 'week',
    views: 4280,
    verdictType: 'ikhtilaf',
    boyans: [
      {
        id: 't-1',
        scholarNameEn: 'Dr. Abdullah Jahangir (rh.)',
        scholarNameBn: 'ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.)',
        scholarTitleEn: 'Hadith & Ikhtilaf Research',
        scholarTitleBn: 'হাদীস ও ইখতিলাফ গবেষক',
        quoteEn: 'Both 8 and 20 are established in the Sunnah and Salaf; calling either an innovation is plain ignorance.',
        quoteBn: '৮ ও ২০ দুটোই সুন্নাহ ও সালাফ থেকে প্রমাণিত; এক পক্ষকে বিদআতি বলা চরম মূর্খতা।',
        explanationEn: 'In "Ehyaus Sunan" and his lectures, Dr. Abdullah Jahangir (rh.) explained that the Prophet ﷺ did not fix an exclusive upper limit for night prayers, while the Sahabah established 20 Rakats in congregation under Umar (RA).',
        explanationBn: 'তিনি তাঁর "এহইয়াউস সুনান" ও বয়ানে প্রমাণসহ দেখিয়েছেন—রাসূল ﷺ রাকাতের সংখ্যা নির্দিষ্ট করে দেননি, এবং সাহাবায়ে কেরাম হযরত উমর (রা.)-এর জামাতে ২০ রাকাত প্রতিষ্ঠা করেছেন। তাই যেকোনোটি নিয়েই বাড়াবাড়ি নিষিদ্ধ।',
        duration: '০৪:১৮',
        verdictTagEn: 'Valid Ikhtilaf',
        verdictTagBn: 'বৈধ ইখতিলাফ',
        accentClass: 'from-emerald-950 via-emerald-900 to-teal-900',
        youtubeSearchQuery: 'ড. আবদুল্লাহ জাহাঙ্গীর তারাবীহ ৮ না ২০ রাকাত',
      },
      {
        id: 't-2',
        scholarNameEn: 'Shaykh Ahmadullah',
        scholarNameBn: 'শায়খ আহমাদুল্লাহ',
        scholarTitleEn: 'Contemporary Fiqh Guidance',
        scholarTitleBn: 'সমসাময়িক ফিকহ ও দাওয়াহ',
        quoteEn: 'Where 20 Rakats are prayed in congregation, stay with the Imam until Witr for the full night reward.',
        quoteBn: 'মসজিদে ২০ রাকাত পড়া হলে ইমামের সাথে শেষ পর্যন্ত থাকুন—তাতেই সারারাত কিয়ামের সওয়াব মিলবে।',
        explanationEn: 'Shaykh Ahmadullah reminds worshippers of the Hadith: whoever prays behind the Imam until he finishes receives the reward of the entire night. Leaving at 8 out of stubbornness misses this reward.',
        explanationBn: 'শায়খ আহমাদুল্লাহ সহীহ হাদীসের উদ্ধৃতি দিয়ে বলেন—ইমাম নামাজ শেষ করা পর্যন্ত সাথে থাকলে সারারাত ইবাদতের সওয়াব লেখা হয়। রাকাত নিয়ে মসজিদে কথা কাটাকাটি করা সম্পূর্ণ অনুচিত।',
        duration: '০৩:৪৫',
        verdictTagEn: 'Jamah Unity',
        verdictTagBn: 'জামাত ও ঐক্য',
        accentClass: 'from-teal-950 via-emerald-900 to-slate-900',
        youtubeSearchQuery: 'শায়খ আহমাদুল্লাহ তারাবীহ নামাজ কত রাকাত',
      },
      {
        id: 't-3',
        scholarNameEn: 'Mufti Abdul Malek',
        scholarNameBn: 'মুফতি আবদুল মালেক',
        scholarTitleEn: 'Baitul Mukarram Khatib',
        scholarTitleBn: 'খতিব, বায়তুল মোকাররম',
        quoteEn: '20 Rakats of Tarawih carries uninterrupted consensus of the four madhhabs since the era of Umar (RA).',
        quoteBn: 'তারাবীহ ২০ রাকাত হযরত উমর (রা.)-এর যুগ থেকে চার মাযহাবের অবিচ্ছিন্ন জুমহুর আমল।',
        explanationEn: 'Mufti Abdul Malek cites Athar of Umar, Uthman, and Ali (RA) along with the continuous practice of Makkah and Madinah to clarify the strength of 20 Rakats while upholding scholarly adab.',
        explanationBn: 'তিনি সাহাবায়ে কেরাম ও মক্কা-মদিনার নিরবচ্ছিন্ন আমলের দলীল তুলে ধরে স্পষ্ট করেন যে জুমহুর উম্মাহর আমল ২০ রাকাত; তবে বিতর্কে জড়ানো নয় বরং ইলমি আদব বজায় রাখা জরুরি।',
        duration: '০৫:১২',
        verdictTagEn: 'Jumhur Practice',
        verdictTagBn: 'জুমহুর আমল',
        accentClass: 'from-slate-900 via-emerald-950 to-amber-950',
        youtubeSearchQuery: 'মুফতি আবদুল মালেক তারাবীহ ২০ রাকাত দলীল',
      },
      {
        id: 't-4',
        scholarNameEn: 'Mufti Mustaqunnabi Qasemi',
        scholarNameBn: 'মুফতি মুস্তাকুন্নবী কাসেমী',
        scholarTitleEn: 'Aqeedah & Unity Panel',
        scholarTitleBn: 'আকীদাহ ও ঐক্য আলোচক',
        quoteEn: 'Do not turn Ramadan nights of mercy into battlegrounds over valid juristic matters.',
        quoteBn: 'রমজানের রহমতের রাতকে ফিকহী মতভেদ নিয়ে বিবাদ ও কাদা ছোড়াছুড়ির ক্ষেত্র বানাবেন না।',
        explanationEn: 'Mufti Mustaqunnabi emphasizes preserving brotherly love in mosques and channeling energy toward Quran recitation, sincere dua, and taqwa.',
        explanationBn: 'তিনি উল্লেখ করেন, রমজানের মূল লক্ষ্য তাকওয়া ও কুরআনের সাথে সম্পর্ক গড়া; মুস্তাহাব ও সুন্নাহ আমলের সংখ্যা নিয়ে ফিতনা সৃষ্টি করা শয়তানের ধোঁকা।',
        duration: '০৩:২০',
        verdictTagEn: 'Adab Priority',
        verdictTagBn: 'আদব রক্ষা',
        accentClass: 'from-amber-950 via-stone-900 to-emerald-950',
        youtubeSearchQuery: 'মুফতি মুস্তাকুন্নবী কাসেমী তারাবীহ ও ইখতিলাফ',
      },
    ],
  },
  {
    id: 2,
    titleEn: 'Raf-ul-Yadain & Saying Ameen Aloud in Congregation',
    titleBn: 'রাফউল ইয়াদাইন ও জামাতে জোরে/আস্তে আমীন বলা',
    excerptEn:
      'Both practices are rooted in authentic narrations and classical madhhabs; neither invalidates prayer...',
    excerptBn:
      'উভয় আমলই সহীহ হাদীস ও স্বীকৃত ফিকহী মাযহাবের অন্তর্ভুক্ত—নামাজের শুদ্ধতা বা জামাতে কোনো ক্ষতি হয় না...',
    contentEn:
      'Whether a worshipper performs Raf-ul-Yadain or refrains, or says Ameen aloud or softly behind the imam, the prayer remains completely valid. Both positions are grounded in authentic Hadith and upheld by recognized jurists of Ahlus Sunnah. Dividing congregations over these Sunnah differences is forbidden.',
    contentBn:
      'রাফউল ইয়াদাইন করা এবং না করা, কিংবা ইমামের পেছনে আমীন জোরে বা আস্তে বলা—কোনোটাই নামাজ ভঙ্গের কারণ নয়। উভয় পক্ষেই সহীহ হাদীস রয়েছে এবং চার মাযহাবের ইমামগণ বিষয়টিকে বৈধ ইখতিলাফ হিসেবে গ্রহণ করেছেন। এ নিয়ে মসজিদে বিভেদ সৃষ্টি করা বড় গুনাহ।',
    keyPointsEn: [
      'Saying Ameen aloud or silently and Raf-ul-Yadain both have authentic Hadith roots.',
      'Classical scholars respected differing prayer practices without breaking unity.',
      'Never obstruct or mock another Muslim inside the masjid.',
    ],
    keyPointsBn: [
      'রাফউল ইয়াদাইন ও আমীন জোরে/আস্তে বলা—উভয় পক্ষেই সহীহ হাদীসের দলীল আছে।',
      'চার মাযহাবের ইমামগণ এই মতভেদ সত্ত্বেও পরস্পরের পেছনে নামাজ পড়তেন।',
      'ভিন্ন আমল দেখে কাউকে কটাক্ষ করা বা বাধা দেওয়া সম্পূর্ণ অনুচিত।',
    ],
    category: 'Prayer & Worship',
    categoryBn: 'নামাজ ও ইবাদত',
    scholar: 'Shaykh Ahmadullah & Dr. Abdullah Jahangir (rh.)',
    scholarBn: 'শায়খ আহমাদুল্লাহ ও ড. আবদুল্লাহ জাহাঙ্গীর (রহ.)',
    references: 18,
    complexity: 'beginner',
    date: '1447 Shawwal',
    dateBn: '১৪৪৭ শাওয়াল',
    timeframe: 'week',
    views: 3610,
    verdictType: 'ikhtilaf',
    boyans: [
      {
        id: 'r-1',
        scholarNameEn: 'Dr. Abdullah Jahangir (rh.)',
        scholarNameBn: 'ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.)',
        scholarTitleEn: 'Hadith & Ikhtilaf Research',
        scholarTitleBn: 'হাদীস ও ইখতিলাফ গবেষক',
        quoteEn: 'Both performing and omitting Raf-ul-Yadain come from the Prophet ﷺ; the Sahabah never fought over it.',
        quoteBn: 'রাফউল ইয়াদাইন করা ও না করা উভয়ই রাসূল ﷺ ও সাহাবা থেকে প্রমাণিত; কেউ কাউকে বাধা দেননি।',
        explanationEn: 'He cited Sahih narrations from Ibn Umar and Ibn Masud (RA) to prove that Ahlus Sunnah imams treated both methods as valid.',
        explanationBn: 'হযরত ইবনে উমর (রা.) ও ইবনে মাসউদ (রা.)-এর সহীহ হাদীস উদ্ধৃত করে তিনি দেখান যে উভয় আমলই সুন্নাহর অন্তর্ভুক্ত।',
        duration: '০৪:০৫',
        verdictTagEn: 'Both Authentic',
        verdictTagBn: 'উভয়ই সহীহ',
        accentClass: 'from-emerald-950 via-teal-900 to-emerald-900',
        youtubeSearchQuery: 'ড. আবদুল্লাহ জাহাঙ্গীর রাফউল ইয়াদাইন আমীন জোরে আস্তে',
      },
      {
        id: 'r-2',
        scholarNameEn: 'Shaykh Ahmadullah',
        scholarNameBn: 'শায়খ আহমাদুল্লাহ',
        scholarTitleEn: 'Contemporary Fiqh Guidance',
        scholarTitleBn: 'সমসাময়িক ফিকহ ও দাওয়াহ',
        quoteEn: 'Stop checking how your neighbor holds his hands—focus on khushu in your own prayer.',
        quoteBn: 'পাশের মুসল্লি হাত কোথায় বাঁধল তা নিয়ে ঝগড়া নয়, নিজের নামাজের খুশু-খুজু ঠিক করুন।',
        explanationEn: 'Shaykh Ahmadullah stresses that stopping someone from praying in a masjid because of Raf-ul-Yadain or loud Ameen is completely un-Islamic.',
        explanationBn: 'পাশের মুসল্লি রাফউল ইয়াদাইন বা জোরে আমীন বললে তাকে মসজিদ থেকে বের করে দেওয়া বা কটাক্ষ করা গর্হিত অপরাধ বলে তিনি সতর্ক করেছেন।',
        duration: '০২:৫৮',
        verdictTagEn: 'Masjid Peace',
        verdictTagBn: 'মসজিদে শান্তি',
        accentClass: 'from-teal-950 via-slate-900 to-emerald-900',
        youtubeSearchQuery: 'শায়খ আহমাদুল্লাহ রাফউল ইয়াদাইন আমীন',
      },
      {
        id: 'r-3',
        scholarNameEn: 'Mufti Abdul Malek',
        scholarNameBn: 'মুফতি আবদুল মালেক',
        scholarTitleEn: 'Baitul Mukarram Khatib',
        scholarTitleBn: 'খতিব, বায়তুল মোকাররম',
        quoteEn: 'Differences among Hanafi, Shafi’i, Maliki, and Hanbali imams are branches of Sunnah, not deviance.',
        quoteBn: 'হানাফি, শাফেয়ি, মালেকি ও হাম্বলি—চার ইমামের ইখতিলাফ সুন্নাহ বোঝার বৈধ ধারা, গোমরাহি নয়।',
        explanationEn: 'Explains why silent Ameen and avoiding extra hand-raising follow Kufan Sahabah narrations, while loud Ameen follows Madinan/other Sahabah chains.',
        explanationBn: 'ইবনে মাসউদ (রা.) ও কুফাবাসী সাহাবাদের আমলের ভিত্তিতে আস্তে আমীন ও তাকবীরে তাহরীমায় সীমাবদ্ধ থাকার দলীল এবং শাফেয়ি/হাম্বলি ইমামদের প্রতি পূর্ণ আদব ব্যাখ্যা করেন।',
        duration: '০৫:৪০',
        verdictTagEn: 'Usul Clarity',
        verdictTagBn: 'উসূলের স্পষ্টতা',
        accentClass: 'from-slate-900 via-emerald-900 to-stone-900',
        youtubeSearchQuery: 'মুফতি আবদুল মালেক রাফউল ইয়াদাইন আমীন',
      },
      {
        id: 'r-4',
        scholarNameEn: 'Dr. Enayetullah Abbasi',
        scholarNameBn: 'ড. এনায়েত উল্লাহ আব্বাসী',
        scholarTitleEn: 'Quran & Sunnah Speaker',
        scholarTitleBn: 'কুরআন ও সুন্নাহ আলোচক',
        quoteEn: 'Respect every recognized Sunni madhhab and refuse to divide the Ummah on Mustahab issues.',
        quoteBn: 'স্বীকৃত চার মাযহাবের প্রতি সম্মান রাখুন এবং ফুরুয়ী মাসআলা নিয়ে উম্মাহকে বিভক্ত করবেন না।',
        explanationEn: 'Emphasizes that Imam Abu Hanifa and Imam Shafi’i both built on authentic texts; creating hostility among ordinary Muslims hurts Dawah.',
        explanationBn: 'ইমাম আবু হানিফা ও ইমাম শাফেয়ি (রহ.) সবাই কুরআন-হাদীস থেকেই দলীল নিয়েছেন; এ নিয়ে সমাজে দলাদলি অগ্রহণযোগ্য।',
        duration: '০৩:৫০',
        verdictTagEn: 'Ummah Unity',
        verdictTagBn: 'উম্মাহ ঐক্য',
        accentClass: 'from-amber-950 via-emerald-950 to-slate-900',
        youtubeSearchQuery: 'ড. এনায়েত উল্লাহ আব্বাসী মাযহাব ইখতিলাফ',
      },
    ],
  },
  {
    id: 3,
    titleEn: 'Conventional Bank Interest vs Shariah Profit',
    titleBn: 'প্রচলিত ব্যাংকের সুদ বনাম শরীয়াহভিত্তিক লভ্যাংশ',
    excerptEn:
      'Unanimous verdict on conventional bank interest as Riba, and practical steps for unavoidable salary accounts...',
    excerptBn:
      'প্রচলিত ব্যাংকের সুদ সর্বসম্মতিক্রমে হারাম এবং বাধ্যতামূলক স্যালারি অ্যাকাউন্টের সুদের অর্থ কী করতে হবে তার সমাধান...',
    contentEn:
      'Interest accrued from conventional fixed deposits or savings accounts is unanimously ruled as Riba (haram) across mainstream Islamic scholarship. When an employee is forced to receive salary through a conventional bank, the interest amount must be separated and donated to charity without expecting spiritual reward.',
    contentBn:
      'প্রচলিত সুদি ব্যাংকের ফিক্সড ডিপোজিট বা সেভিংস অ্যাকাউন্টের সুদ সর্বসম্মতিক্রমে "রিবা" (সুদ) ও হারাম—এ বিষয়ে নির্ভরযোগ্য আলেমদের কোনো দ্বিমত নেই। নিরুপায় অবস্থায় স্যালারি অ্যাকাউন্ট থাকলে সুদের অংশ নিজে ভোগ না করে সওয়াবের নিয়ত ছাড়া জনকল্যাণে দান করে দিতে হবে।',
    keyPointsEn: [
      'Conventional bank interest is unanimously ruled Riba (prohibited).',
      'Unavoidable interest in salary accounts must be disposed of without reward intent.',
      'Verify genuine Shariah contracts before trusting banking labels.',
    ],
    keyPointsBn: [
      'প্রচলিত ব্যাংকের নির্ধারিত সুদ সর্বসম্মতভাবে হারাম।',
      'বাধ্যতামূলক অ্যাকাউন্টে সুদ জমা হলে তা ব্যক্তিগত কাজে খরচ করা যাবে না।',
      'ইসলামী ব্যাংকিংয়ের ক্ষেত্রেও প্রকৃত শরীয়াহ অডিট যাচাই করা জরুরি।',
    ],
    category: 'Islamic Economics',
    categoryBn: 'ইসলামী অর্থনীতি',
    scholar: 'Mufti Abdul Malek & Shaykh Ahmadullah',
    scholarBn: 'মুফতি আবদুল মালেক ও শায়খ আহমাদুল্লাহ',
    references: 22,
    complexity: 'intermediate',
    date: '1447 Dhul-Qadah',
    dateBn: '১৪৪৭ যিলকদ',
    timeframe: 'month',
    views: 3940,
    verdictType: 'ijma',
    boyans: [
      {
        id: 'b-1',
        scholarNameEn: 'Mufti Abdul Malek',
        scholarNameBn: 'মুফতি আবদুল মালেক',
        scholarTitleEn: 'Baitul Mukarram Khatib',
        scholarTitleBn: 'খতিব, বায়তুল মোকাররম',
        quoteEn: 'Bank interest is pure Riba by consensus; renaming it as "profit" does not make it halal.',
        quoteBn: 'ব্যাংকের সুদ ইজমায়ে উম্মাহর দৃষ্টিতে হারাম রিবা; নাম বদলালেই তা হালাল হয়ে যায় না।',
        explanationEn: 'Details why predetermined return on monetary loans constitutes Riba al-Nasi’ah and warns against weak modern fatwas.',
        explanationBn: 'টাকার বিপরীতে নির্ধারিত অতিরিক্ত অংশই কুরআন-হাদীসের পরিভাষায় রিবা—এ বিষয়ে সারা বিশ্বের ফিকহ একাডেমির ঐকমত্য রয়েছে।',
        duration: '০৬:১০',
        verdictTagEn: 'Ijma: Haram',
        verdictTagBn: 'ইজমা: হারাম',
        accentClass: 'from-emerald-950 via-stone-900 to-emerald-900',
        youtubeSearchQuery: 'মুফতি আবদুল মালেক ব্যাংকের সুদ মাসআলা',
      },
      {
        id: 'b-2',
        scholarNameEn: 'Shaykh Ahmadullah',
        scholarNameBn: 'শায়খ আহমাদুল্লাহ',
        scholarTitleEn: 'Practical Fiqh Q&A',
        scholarTitleBn: 'প্র্যাকটিক্যাল ফিকহ সমাধান',
        quoteEn: 'Use a zero-interest current account if possible, or give away unavoidable salary interest without reward expectation.',
        quoteBn: 'সম্ভব হলে সুদমুক্ত কারেন্ট অ্যাকাউন্ট খুলুন; বাধ্য হয়ে সুদ এলে সওয়াবের নিয়ত ছাড়া দান করে দিন।',
        explanationEn: 'Provides step-by-step guidance for salaried professionals who cannot choose their employer’s bank.',
        explanationBn: 'সরকারি বা কর্পোরেট চাকরিজীবীরা ইচ্ছার বিরুদ্ধে স্যালারি অ্যাকাউন্টে সুদ পেলে সেই টাকা দরিদ্রদের মাঝে বিলিয়ে দিয়ে নিজের মূল অর্থ পবিত্র রাখার নিয়ম বলেন।',
        duration: '০৪:০০',
        verdictTagEn: 'Practical Guide',
        verdictTagBn: 'বাস্তব সমাধান',
        accentClass: 'from-teal-950 via-emerald-950 to-slate-900',
        youtubeSearchQuery: 'শায়খ আহমাদুল্লাহ স্যালারি একাউন্টের সুদ',
      },
      {
        id: 'b-3',
        scholarNameEn: 'Dr. Abdullah Jahangir (rh.)',
        scholarNameBn: 'ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.)',
        scholarTitleEn: 'Hadith & Economics Ethics',
        scholarTitleBn: 'হাদীস ও অর্থনৈতিক নৈতিকতা',
        quoteEn: 'Purifying income from Riba is the foundation for accepted dua and barakah in family life.',
        quoteBn: 'সুদমুক্ত হালাল উপার্জন ছাড়া দোয়া কবুল ও পারিবারিক বরকত আশা করা যায় না।',
        explanationEn: 'Explains the spiritual consequences of Riba and why modest halal earnings bring lasting peace.',
        explanationBn: 'সামান্য হলেও হালাল রুজি সুদযুক্ত বিশাল সম্পদের চেয়ে উত্তম—নবীজির ﷺ হাদীসের আলোকে তা বুঝিয়েছেন।',
        duration: '০৩:৫৫',
        verdictTagEn: 'Halal Barakah',
        verdictTagBn: 'হালাল উপার্জন',
        accentClass: 'from-slate-900 via-teal-950 to-emerald-950',
        youtubeSearchQuery: 'ড. আবদুল্লাহ জাহাঙ্গীর সুদ হারাম',
      },
      {
        id: 'b-4',
        scholarNameEn: 'Mufti Mustaqunnabi Qasemi',
        scholarNameBn: 'মুফতি মুস্তাকুন্নবী কাসেমী',
        scholarTitleEn: 'Shariah Finance Caution',
        scholarTitleBn: 'শরীয়াহ অর্থায়ন সতর্কতা',
        quoteEn: 'Choose real asset-backed Shariah contracts (Murabaha/Mudarabah) and avoid deceptive loans.',
        quoteBn: 'কেবল নামের ইসলামী নয়, প্রকৃত পণ্য ক্রয়-বিক্রয় ও শরীয়াহ বোর্ড যাচাই করে লেনদেন করুন।',
        explanationEn: 'Advises checking actual contract transparency before joining any Islamic investment scheme.',
        explanationBn: 'মুদারাবা বা মুরাবাহার প্রকৃত শর্ত পূরণ হচ্ছে কি না তা নির্ভরযোগ্য মুফতিদের থেকে জেনে নিতে পরামর্শ দেন।',
        duration: '০৪:২৫',
        verdictTagEn: 'Audit Check',
        verdictTagBn: 'শরীয়াহ যাচাই',
        accentClass: 'from-stone-900 via-emerald-950 to-amber-950',
        youtubeSearchQuery: 'মুফতি মুস্তাকুন্নবী সুদ ও ইসলামী ব্যাংকিং',
      },
    ],
  },
  {
    id: 4,
    titleEn: 'Milad, Qiyam & Isale Sawab: Separating Sunnah from Extremes',
    titleBn: 'ঈসালে সওয়াব ও মিলাদ-কিয়াম: বাড়াবাড়ি বনাম ছাড়াছাড়ি থেকে মুক্তি',
    excerptEn:
      'Balanced Ahle Sunnah position on sending rewards to the deceased and honoring the Seerah without turning customs into wajib...',
    excerptBn:
      'মৃত ব্যক্তির জন্য দোয়া-সদকা ও সীরাত আলোচনার সহীহ পদ্ধতি এবং সমাজে প্রচলিত কুসংস্কার ও বিদআতের ভারসাম্যপূর্ণ সমাধান...',
    contentEn:
      'By consensus of Ahlus Sunnah, sending reward (Isale Sawab) through sincere dua, charity (sadaqah), and righteous deeds benefits deceased parents and believers. However, fixing specific unprescribed dates (like 40th day feasts with social pressure or debt) or declaring custom-made rituals obligatory has no basis in the Sunnah. Likewise, discussing the Seerah of the Prophet ﷺ throughout the year is deeply encouraged without turning unauthenticated practices into core creed.',
    contentBn:
      'আহলে সুন্নাহ ওয়াল জামাআতের ঐকমত্য হলো: মৃত মা-বাবা ও মুমিনদের জন্য দোয়া, ইস্তিগফার ও সামর্থ্য অনুযায়ী গোপন-প্রকাশ্য দান-সদকা (ঈসালে সওয়াব) করলে তাঁরা সওয়াব পান। তবে নির্দিষ্ট দিনে (যেমন চল্লিশা বা কুলখানি) ঋণ করে বা সামাজিক চাপে লোক দেখানো ভোজের আয়োজন করা এবং সেটিকে শরীয়তের অংশ মনে করা সুন্নাহপরিপন্থী। আর রাসূলুল্লাহ ﷺ-এর সীরাত ও ভালোবাসা সারা বছর চর্চা করাই মুমিনের কাজ—কিন্তু অপ্রমাণিত প্রথাকে ফরজ-ওয়াজিবের মর্যাদা দেওয়া বা একে অপরকে কাফের বলা উচিত নয়।',
    keyPointsEn: [
      'Dua, istighfar, and charity truly benefit deceased Muslims by consensus.',
      'Social pressure feasts on fixed days (Chalisha) contradict Prophetic simplicity.',
      'Love for the Prophet ﷺ means following his Sunnah all year without extremes.',
    ],
    keyPointsBn: [
      'মৃত ব্যক্তির জন্য দোয়া ও দান-সদকার সওয়াব পৌঁছায়—এতে সবার ঐকমত্য আছে।',
      'নির্দিষ্ট দিনক্ষণ বেঁধে ঋণ করে বা লোক-দেখানো মেজবানির প্রথা সুন্নাহসম্মত নয়।',
      'একপক্ষের বিদআত বা অন্যপক্ষের তাকফীর—উভয় বাড়াবাড়ি থেকে বেঁচে থাকা জরুরি।',
    ],
    category: 'Social Customs',
    categoryBn: 'সামাজিক প্রথা ও আমল',
    scholar: 'Dr. Abdullah Jahangir (rh.), Shaykh Ahmadullah & Dr. Abbasi',
    scholarBn: 'ড. আবদুল্লাহ জাহাঙ্গীর (রহ.), শায়খ আহমাদুল্লাহ ও ড. আব্বাসী',
    references: 20,
    complexity: 'beginner',
    date: '1447 Safar',
    dateBn: '১৪৪৭ সফর',
    timeframe: 'month',
    views: 3180,
    verdictType: 'jumhur',
    boyans: [
      {
        id: 'm-1',
        scholarNameEn: 'Dr. Abdullah Jahangir (rh.)',
        scholarNameBn: 'ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.)',
        scholarTitleEn: 'Ehyaus Sunan Research',
        scholarTitleBn: 'সুন্নাহ ও প্রথা বিশ্লেষক',
        quoteEn: 'Dua and charity anytime reaches the deceased; fixing social rituals burdens grieving families.',
        quoteBn: 'যেকোনো সময় দোয়া ও সদকা মৃতের কাছে পৌঁছে; দিন-তারিখ বেঁধে আনুষ্ঠানিকতা শোকাহত পরিবারের ওপর বোঝা।',
        explanationEn: 'Distinguishes clearly between Sunnah-backed Isale Sawab and later cultural innovations that burden the poor.',
        explanationBn: 'সহীহ হাদীসের আলোকে ঈসালে সওয়াবের বৈধ পদ্ধতি ও সমাজের চাপিয়ে দেওয়া কুসংস্কারের পার্থক্য তুলে ধরেন।',
        duration: '০৫:৩০',
        verdictTagEn: 'Balanced Sunnah',
        verdictTagBn: 'ভারসাম্যপূর্ণ সুন্নাহ',
        accentClass: 'from-emerald-950 via-emerald-900 to-stone-900',
        youtubeSearchQuery: 'ড. আবদুল্লাহ জাহাঙ্গীর ঈসালে সওয়াব মিলাদ কিয়াম',
      },
      {
        id: 'm-2',
        scholarNameEn: 'Shaykh Ahmadullah',
        scholarNameBn: 'শায়খ আহমাদুল্লাহ',
        scholarTitleEn: 'Contemporary Fiqh Guidance',
        scholarTitleBn: 'সমসাময়িক ফিকহ ও দাওয়াহ',
        quoteEn: 'Feed the needy discreetly without making death anniversaries into pressurized banquets.',
        quoteBn: 'মৃতের নামে নীরবে গরীব-দুঃখীকে খাওয়ান বা মসজিদ-মাদ্রাসায় দান করুন—চল্লিশার ভোজের চাপ বন্ধ করুন।',
        explanationEn: 'Advises helping orphans and the poor directly rather than spending heavily on competitive family feasts.',
        explanationBn: 'মানুষকে দেখানোর জন্য হাজার হাজার টাকা খরচ না করে এতিম ও অভাবীদের দান করলে মৃত ব্যক্তি প্রকৃত সওয়াব পান।',
        duration: '০৩:৪২',
        verdictTagEn: 'Charity Guidance',
        verdictTagBn: 'সদকার সঠিক পথ',
        accentClass: 'from-teal-950 via-emerald-900 to-teal-900',
        youtubeSearchQuery: 'শায়খ আহমাদুল্লাহ চল্লিশা কুলখানি ঈসালে সওয়াব',
      },
      {
        id: 'm-3',
        scholarNameEn: 'Dr. Enayetullah Abbasi',
        scholarNameBn: 'ড. এনায়েত উল্লাহ আব্বাসী',
        scholarTitleEn: 'Seerah & Adab Emphasis',
        scholarTitleBn: 'সীরাত ও আদব আলোচক',
        quoteEn: 'Honor the Prophet ﷺ with sincere reverence, Seerah study, and zero takfeer among Muslims.',
        quoteBn: 'নবীজির ﷺ প্রতি সর্বোচ্চ মহব্বত ও সীরাত আলোচনা বজায় রাখুন, তবে কোনো মুসলিমকে কাফের বলবেন না।',
        explanationEn: 'Highlights genuine reverence for the Prophet ﷺ grounded in love and following his noble character while warning against mutual takfeer.',
        explanationBn: 'নবীপ্রেমের প্রকৃত প্রকাশ হলো সুন্নাহ অনুসরণ; ইখতিলাফী প্রথা নিয়ে মুসলিম সমাজে তাকফীরবাজি কোনোভাবেই গ্রহণযোগ্য নয়।',
        duration: '০৪:৫০',
        verdictTagEn: 'Zero Takfeer',
        verdictTagBn: 'তাকফীর বর্জন',
        accentClass: 'from-amber-950 via-emerald-950 to-stone-900',
        youtubeSearchQuery: 'ড. এনায়েত উল্লাহ আব্বাসী মিলাদ সীরাত',
      },
      {
        id: 'm-4',
        scholarNameEn: 'Mufti Mustaqunnabi Qasemi',
        scholarNameBn: 'মুফতি মুস্তাকুন্নবী কাসেমী',
        scholarTitleEn: 'Aqeedah & Unity Panel',
        scholarTitleBn: 'আকীদাহ ও ঐক্য আলোচক',
        quoteEn: 'Avoid customs that imitate wajib acts while keeping brotherhood intact with gentle advice.',
        quoteBn: 'নতুন প্রথাকে ইবাদতের অংশ না বানিয়ে দয়া ও হিকমতের সাথে মানুষদের সুন্নাহর দিকে ডাকা উচিত।',
        explanationEn: 'Encourages gentle, respectful rectification instead of harsh confrontation inside families.',
        explanationBn: 'কঠোরতা নয়, মা-বাবা ও আত্মীয়দের ভালোবাসা দিয়ে সহীহ ঈসালে সওয়াবের পদ্ধতি বোঝানোর কথা বলেছেন।',
        duration: '০৩:১৫',
        verdictTagEn: 'Wise Dawah',
        verdictTagBn: 'হিকমতের দাওয়াত',
        accentClass: 'from-slate-900 via-emerald-950 to-teal-950',
        youtubeSearchQuery: 'মুফতি মুস্তাকুন্নবী কাসেমী সুন্নাহ ও বিদআত',
      },
    ],
  },
  {
    id: 5,
    titleEn: 'Taqdir (Divine Decree) & Human Effort: Correct Aqeedah Clarity',
    titleBn: 'তাকদীর ও মানুষের চেষ্টা: আকীদার সূক্ষ্ম বিভ্রান্তির সহজ সমাধান',
    excerptEn:
      'Resolving the common question: if everything is written in Taqdir, why are humans accountable for choices?...',
    excerptBn:
      'সবকিছু যদি তাকদীরে লেখাই থাকে, তবে মানুষের চেষ্টা ও জবাবদিহিতা কেন—আহলে সুন্নাহর নির্ভুল আকীদা...',
    contentEn:
      'Ahlus Sunnah wal Jamaah stands balanced between two extremes: Jabriyyah (claiming humans have zero free will) and Qadariyyah (denying Allah’s eternal knowledge and decree). Allah knows every choice we will make and wrote it in al-Lawh al-Mahfuz, yet He granted humans genuine will (iradah) and moral accountability. Therefore, we strive wholeheartedly with Halal means while trusting Allah for the outcome.',
    contentBn:
      'আহলে সুন্নাহ ওয়াল জামাআতের আকীদা দুটি ভ্রান্ত মতবাদের মাঝখানে ভারসাম্যপূর্ণ: না মানুষ জবরিয়াদের মতো পুরোপুরি পরাধীন, আর না কাদরিয়াদের মতো আল্লাহর ইলমের বাইরে স্বাধীন। আল্লাহ আগে থেকেই জানেন বান্দা কোন পথে যাবে, আর মানুষকে ভালো-মন্দ বেছে নেওয়ার ইচ্ছাশক্তি (ইখতিয়ার) দিয়েছেন—যার ভিত্তিতে পরকালে হিসাব হবে। তাই মুমিন সর্বোচ্চ চেষ্টা করবে এবং ফলাফলের জন্য আল্লাহর ওপর তাওয়াক্কুল করবে।',
    keyPointsEn: [
      'Allah’s foreknowledge does not force a person into sin or laziness.',
      'Humans possess real choice and are commanded to take righteous means.',
      'True Taqdir faith produces courage and patience, never fatalistic despair.',
    ],
    keyPointsBn: [
      'আল্লাহর আগাম জ্ঞান মানুষকে পাপ বা অলসতায় বাধ্য করে না।',
      'মানুষকে ইচ্ছাশক্তি ও আসবাব (উপায়) গ্রহণের নির্দেশ দেওয়া হয়েছে।',
      'সঠিক তাকদীর বিশ্বাস মানুষকে অলস নয়, বরং সাহসী ও ধৈর্যশীল করে।',
    ],
    category: 'Aqidah & Sunnah',
    categoryBn: 'আকীদা ও সুন্নাহ',
    scholar: 'Dr. Abdullah Jahangir (rh.) & Mufti Abdul Malek',
    scholarBn: 'ড. আবদুল্লাহ জাহাঙ্গীর (রহ.) ও মুফতি আবদুল মালেক',
    references: 16,
    complexity: 'intermediate',
    date: '1447 Muharram',
    dateBn: '১৪৪৭ মহররম',
    timeframe: 'year',
    views: 2890,
    verdictType: 'ijma',
    boyans: [
      {
        id: 'aq-1',
        scholarNameEn: 'Dr. Abdullah Jahangir (rh.)',
        scholarNameBn: 'ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.)',
        scholarTitleEn: 'Islamic Aqeedah Author',
        scholarTitleBn: 'ইসলামী আকীদাহ গ্রন্থকার',
        quoteEn: 'Knowing what you will choose tomorrow does not force you; Allah gave you genuine choice and responsibility.',
        quoteBn: 'আল্লাহ জানেন আপনি কী করবেন, কিন্তু তিনি আপনাকে ভালো-মন্দ বেছে নেওয়ার ক্ষমতা ও দায়িত্ব দিয়েছেন।',
        explanationEn: 'Uses crystal-clear analogies from his book "Islami Aqeedah" to remove confusion about Al-Qada wal-Qadar.',
        explanationBn: 'তাঁর "ইসলামী আকীদাহ" কিতাবে সহজ উদাহরণে বুঝিয়েছেন—শিক্ষক যেমন মেধাবী ছাত্রের ফলাফল আগে থেকেই অনুমান করেন, তেমনি আল্লাহর ইলম অনন্ত—তা জবরদস্তি নয়।',
        duration: '০৬:০০',
        verdictTagEn: 'Ijma Aqeedah',
        verdictTagBn: 'সর্বসম্মত আকীদা',
        accentClass: 'from-emerald-950 via-slate-900 to-teal-900',
        youtubeSearchQuery: 'ড. আবদুল্লাহ জাহাঙ্গীর তাকদীর ও মানুষের চেষ্টা',
      },
      {
        id: 'aq-2',
        scholarNameEn: 'Mufti Abdul Malek',
        scholarNameBn: 'মুফতি আবদুল মালেক',
        scholarTitleEn: 'Usul & Creed Scholar',
        scholarTitleBn: 'আকীদাহ ও উসূল আলোচক',
        quoteEn: 'Using Taqdir as an excuse for sin or neglect of Salah is an ancient misconception rejected by Umar (RA).',
        quoteBn: 'পাপ বা নামাজ ছাড়ার অজুহাত হিসেবে তাকদীরের দোহাই দেওয়া বাতিল—উমর (রা.) এর কঠোর প্রতিবাদ করেছেন।',
        explanationEn: 'Recounts the famous incident when Caliph Umar (RA) refuted a thief who blamed Allah’s decree.',
        explanationBn: 'চোর যখন তাকদীরের দোহাই দিয়েছিল, হযরত উমর (রা.) কীভাবে যুক্তি দিয়ে তা খণ্ডন করেন—সেই ঐতিহাসিক ঘটনা বর্ণনা করেন।',
        duration: '০৪:১২',
        verdictTagEn: 'Salaf Stance',
        verdictTagBn: 'সালাফের অবস্থান',
        accentClass: 'from-teal-950 via-emerald-950 to-stone-900',
        youtubeSearchQuery: 'মুফতি আবদুল মালেক তাকদীর ঈমান',
      },
      {
        id: 'aq-3',
        scholarNameEn: 'Shaykh Ahmadullah',
        scholarNameBn: 'শায়খ আহমাদুল্লাহ',
        scholarTitleEn: 'Practical Belief Guide',
        scholarTitleBn: 'বাস্তব ঈমান ও আমল',
        quoteEn: 'Work hard using halal means; leave the anxiety about outcomes to Allah.',
        quoteBn: 'চেষ্টা করাই আপনার কাজ—ফলাফল নিয়ে হতাশ না হয়ে তা আল্লাহর ওপর ছেড়ে দিন।',
        explanationEn: 'Connects Taqdir to psychological peace and avoiding despair after loss or hardship.',
        explanationBn: 'তাকদীরের ওপর ঈমান কীভাবে হতাশা ও মানসিক চাপ দূর করে আত্মবিশ্বাস জোগায় তা ব্যাখ্যা করেন।',
        duration: '০৩:৩৫',
        verdictTagEn: 'Heart Peace',
        verdictTagBn: 'প্রশান্ত মন',
        accentClass: 'from-emerald-900 via-teal-950 to-slate-900',
        youtubeSearchQuery: 'শায়খ আহমাদুল্লাহ তাকদীর পরিবর্তন',
      },
      {
        id: 'aq-4',
        scholarNameEn: 'Dr. Enayetullah Abbasi',
        scholarNameBn: 'ড. এনায়েত উল্লাহ আব্বাসী',
        scholarTitleEn: 'Quranic Creed',
        scholarTitleBn: 'কুরআনিক আকীদাহ',
        quoteEn: 'Dua and sincere effort are themselves part of Allah’s appointed decree of mercy.',
        quoteBn: 'দোয়া ও নেক আমলের চেষ্টাও তাকদীরেরই অংশ—কাজেই হাত গুটিয়ে বসে থাকার সুযোগ নেই।',
        explanationEn: 'Reminds listeners of the Hadith that nothing turns back decree except dua.',
        explanationBn: 'দোয়া তাকদীরের ফয়সালা বদলে দেয়—এই হাদীস উল্লেখ করে আমলমুখী হওয়ার আহ্বান জানান।',
        duration: '০৪:০৮',
        verdictTagEn: 'Power of Dua',
        verdictTagBn: 'দোয়ার শক্তি',
        accentClass: 'from-stone-900 via-amber-950 to-emerald-950',
        youtubeSearchQuery: 'ড. এনায়েত উল্লাহ আব্বাসী তাকদীর ও দোয়া',
      },
    ],
  },
  {
    id: 6,
    titleEn: 'Is Participating in Democratic Elections Permissible?',
    titleBn: 'গণতান্ত্রিক নির্বাচনে অংশগ্রহণ ও শূরা — আলেমদের বিশ্লেষণ',
    excerptEn:
      'A comprehensive analysis of scholarly opinions on Muslim participation in civic elections under Maslahah & reducing harm...',
    excerptBn:
      'বর্তমান রাজনৈতিক ব্যবস্থায় মুসলিমদের ভোট ও অংশগ্রহণ সম্পর্কে সমসাময়িক আলেমদের ফিকহী নীতি ও বিশ্লেষণ...',
    contentEn:
      'Contemporary scholars carefully distinguish between adopting secularism as a belief (which is rejected) and utilizing civic voting mechanisms to reduce harm (Daf al-Darar), elect honest representatives, and protect Muslim community rights (Maslahah). When choosing among imperfect candidates, classical jurists apply the principle of choosing the lesser harm and preventing greater corruption.',
    contentBn:
      'সমসাময়িক আলেমগণ স্পষ্টভাবে পার্থক্য করেন—ধর্মনিরপেক্ষ মতবাদকে আদর্শ হিসেবে গ্রহণ করা আর সমাজের বড় ক্ষতি ঠেকাতে (দাফউল দারার) ও যোগ্য-ন্যায়পরায়ণ প্রতিনিধি বাছাইয়ে ভোটের অধিকার প্রয়োগ করার মধ্যে বিশাল পার্থক্য রয়েছে। বিকল্প ভালো না থাকলে তুলনামূলক কম ক্ষতিকর ও ন্যায়নিষ্ঠ প্রার্থীকে বেছে নেওয়া শরীয়তের মাসলাহাত ও মাফসাদাত নীতির অনুকূল।',
    keyPointsEn: [
      'Applying the principle of reducing harm (Daf al-Darar) and securing benefit.',
      'Voting for a trustworthy candidate is treated as a testimony (Shahadah).',
      'See full governance principles in the dedicated Islamic Governance section.',
    ],
    keyPointsBn: [
      'দুই ক্ষতির মধ্যে তুলনামূলক কম ক্ষতি বেছে নেওয়ার ফিকহী নীতি প্রয়োগ।',
      'সৎ ও যোগ্য ব্যক্তিকে ভোট দেওয়া শরীয়তের দৃষ্টিতে এক ধরনের সাক্ষ্য (শাহাদাত)।',
      'পূর্ণাঙ্গ শাসনব্যবস্থার আলোচনা আলাদা "শাসনব্যবস্থা" মেনুতে দেখুন।',
    ],
    category: 'Democracy & Islam',
    categoryBn: 'গণতন্ত্র ও ইসলাম',
    scholar: 'Mufti Abdul Malek & Contemporary Fiqh Council',
    scholarBn: 'মুফতি আবদুল মালেক ও সমসাময়িক ফিকহ প্যানেল',
    references: 12,
    complexity: 'intermediate',
    date: '1446 Rajab',
    dateBn: '১৪৪৬ রজব',
    timeframe: 'year',
    views: 2340,
    verdictType: 'ikhtilaf',
    boyans: [
      {
        id: 'd-1',
        scholarNameEn: 'Shaykh Ahmadullah',
        scholarNameBn: 'শায়খ আহমাদুল্লাহ',
        scholarTitleEn: 'Civic Duty Guidance',
        scholarTitleBn: 'নাগরিক ও শরয়ী দিকনির্দেশনা',
        quoteEn: 'Your vote is a testimony before Allah; choose the most honest and least harmful option available.',
        quoteBn: 'ভোট আল্লাহর কাছে একটি সাক্ষ্য; বিদ্যমান প্রার্থীদের মধ্যে সবচেয়ে সৎ ও জনবান্ধবকে বেছে নিন।',
        explanationEn: 'Clarifies that abstaining completely can allow corrupt forces to gain unchecked power over community welfare.',
        explanationBn: 'ভালো মানুষ ভোট না দিলে অসৎ ও ইসলাম-বিরোধী শক্তি সুযোগ পায়—তাই সৎ চিন্তা থেকে দায়িত্বশীল সিদ্ধান্ত নেওয়া উচিত।',
        duration: '০৪:৩০',
        verdictTagEn: 'Lesser Harm',
        verdictTagBn: 'ক্ষতি হ্রাস নীতি',
        accentClass: 'from-emerald-950 via-teal-900 to-slate-900',
        youtubeSearchQuery: 'শায়খ আহমাদুল্লাহ ভোট ও নির্বাচন ইসলাম',
      },
      {
        id: 'd-2',
        scholarNameEn: 'Dr. Enayetullah Abbasi',
        scholarNameBn: 'ড. এনায়েত উল্লাহ আব্বাসী',
        scholarTitleEn: 'Islamic Governance Panel',
        scholarTitleBn: 'ইসলামী রাষ্ট্রচিন্তা',
        quoteEn: 'Islam demands justice, accountability, and rule of Allah’s guidance over personal greed.',
        quoteBn: 'ইসলামী রাজনীতির প্রাণ হলো ন্যায়বিচার, শূরা ও আমানত—ক্ষমতার লোভ নয়।',
        explanationEn: 'Distinguishes authentic Siyasah Shariyyah from opportunistic partisan politics.',
        explanationBn: 'দলীয় সংকীর্ণতা ভুলে কুরআন-সুন্নাহর ন্যায়বিচার ও শূরার মূলনীতি সমাজে প্রতিষ্ঠার কথা তুলে ধরেন।',
        duration: '০৫:০৫',
        verdictTagEn: 'Siyasah Goal',
        verdictTagBn: 'সিয়াসাহ লক্ষ্য',
        accentClass: 'from-slate-900 via-emerald-950 to-amber-950',
        youtubeSearchQuery: 'ড. এনায়েত উল্লাহ আব্বাসী ইসলামী রাজনীতি ও শাসন',
      },
      {
        id: 'd-3',
        scholarNameEn: 'Mufti Abdul Malek',
        scholarNameBn: 'মুফতি আবদুল মালেক',
        scholarTitleEn: 'Usul & Fatwa Council',
        scholarTitleBn: 'উসূল ও ফতোয়া প্যানেল',
        quoteEn: 'Never compromise Islamic creed; evaluate practical civic engagement through qualified Muftis.',
        quoteBn: 'আকীদায় কোনো আপস নয়; বাস্তব রাষ্ট্রীয় পদক্ষেপে যোগ্য ফকীহদের পরামর্শ মেনে চলুন।',
        explanationEn: 'Emphasizes protecting Islamic creed while engaging responsibly to preserve religious freedoms.',
        explanationBn: 'মুসলিমদের দ্বীনি অধিকার ও মসজিদ-মাদ্রাসা রক্ষায় বিচক্ষণ ফকীহদের দিকনির্দেশনা অনুসরণের গুরুত্ব জানান।',
        duration: '০৪:৫২',
        verdictTagEn: 'Creed First',
        verdictTagBn: 'আকীদা সুরক্ষা',
        accentClass: 'from-teal-950 via-stone-900 to-emerald-950',
        youtubeSearchQuery: 'মুফতি আবদুল মালেক ইসলাম ও রাজনীতি',
      },
      {
        id: 'd-4',
        scholarNameEn: 'Mufti Mustaqunnabi Qasemi',
        scholarNameBn: 'মুফতি মুস্তাকুন্নবী কাসেমী',
        scholarTitleEn: 'Social Peace Panel',
        scholarTitleBn: 'সমাজ ও ঐক্য প্যানেল',
        quoteEn: 'Do not divide Islamic scholars and madrasahs over political party disputes.',
        quoteBn: 'রাজনৈতিক মতভিন্নতার কারণে আলেম-উলামা ও দ্বীনি মহলের মধ্যে বিভেদ সৃষ্টি করবেন না।',
        explanationEn: 'Urges prioritizing religious brotherhood over transient political affiliations.',
        explanationBn: 'রাজনৈতিক কৌশলে মতভেদ থাকতে পারে, তবে ব্যক্তিগত আক্রমণ ও আলেমদের হেয় প্রতিপন্ন করা হারাম।',
        duration: '০৩:৪৮',
        verdictTagEn: 'Adab Policy',
        verdictTagBn: 'আলেমদের সম্মান',
        accentClass: 'from-amber-950 via-stone-900 to-teal-950',
        youtubeSearchQuery: 'মুফতি মুস্তাকুন্নবী কাসেমী আলেমদের ঐক্য',
      },
    ],
    debateThreadTitleEn: 'Messenger Group Chat: Referendum, Party Loyalty vs Sahih Scholars & How This Website Began',
    debateThreadTitleBn: 'হুবহু মেসেঞ্জার চ্যাট: গণভোট, দলীয় আনুগত্য বনাম সহিহ আলেম এবং এই ওয়েবসাইটের সূচনা',
    debateThreadSubtitleEn: 'Complete unabridged Messenger exchange between Mohammad Jahid Hossen and his friend Mohammad (Feb 11, 2026).',
    debateThreadSubtitleBn: 'বন্ধু Mohammad-এর সাথে Mohammad Jahid Hossen-এর সম্পূর্ণ অখণ্ড মেসেঞ্জার কথোপকথন (১১ ফেব্রুয়ারি ২০২৬)।',
    debateThread: [
      {
        id: 'd-turn-1',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Opening Note',
        roleBn: 'শুরুর পরামর্শ',
        messageEn: 'It would be good to listen to Mufti Abdul Malek Saheb’s statement regarding the referendum.\n— Yes boss, I listened to it.',
        messageBn: 'গণভোট সম্পর্কে মুফতি আব্দুল মালেক সাহেবের বক্তব্যটা শুনলে ভালো হবে।\n— শুনেছি বস',
      },
      {
        id: 'd-turn-2',
        side: 'question',
        speakerNameEn: 'Mohammad (Friend)',
        speakerNameBn: 'Mohammad (বন্ধু)',
        roleEn: 'Personal Stance',
        roleBn: 'নিজের রাজনৈতিক অবস্থান',
        messageEn: 'Well, I am Awami League.',
        messageBn: 'আচ্ছা আমি তো আওয়ামী লীগ',
      },
      {
        id: 'd-turn-3',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Brotherhood & Dawah',
        roleBn: 'ভ্রাতৃত্ব ও দাওয়াত',
        messageEn: 'No problem at all, my brother.\nI added you to the group to invite you toward Dawah.',
        messageBn: 'কোনো সমস্যা নাই ভাই আমার\nতোকে দাওয়াত দিতে গ্রুফে যোগ করছি',
      },
      {
        id: 'd-turn-4',
        side: 'question',
        speakerNameEn: 'Mohammad (Friend)',
        speakerNameBn: 'Mohammad (বন্ধু)',
        roleEn: 'Reply',
        roleBn: 'মন্তব্য',
        messageEn: 'I will support Awami League all my life, yet I admire certain candidates and figures from several other parties.',
        messageBn: 'আমি আজীবন আওয়ামী লীগ করবো কিন্তু বেশ কিছু দলের কিছু প্রার্থী ও লোক পছন্দ করি',
      },
      {
        id: 'd-turn-5',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Open Invitation',
        roleBn: 'উন্মুক্ত আলোচনা',
        messageEn: 'Ask questions about any doubt you have—we will discuss together and try to find the solution.',
        messageBn: 'যেকোনো সংশয় নিয়ে প্রশ্ন কর, একসাথে আলোচনা করে সমাধানের চেষ্টা করবো',
      },
      {
        id: 'd-turn-6',
        side: 'question',
        speakerNameEn: 'Mohammad (Friend)',
        speakerNameBn: 'Mohammad (বন্ধু)',
        roleEn: 'Question on Purpose',
        roleBn: 'গ্রুপের উদ্দেশ্য জিজ্ঞাসা',
        messageEn: 'Such as Mamunul Haque Saheb.\nMainly for what purpose was this group opened?',
        messageBn: 'যেমন মামুনুল হক সাহেব কে\nমূলত এই গ্রুপ কোন উদ্দেশ্য খোলা হলো।',
      },
      {
        id: 'd-turn-7',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Origin of Ummah Thoughts',
        roleBn: 'ওয়েবসাইটের মূল সূচনা',
        messageEn: 'That is the exact purpose of this group.\nAnd based on the discussions of right and wrong in this group, I will build an Islamic website, my friend—it can cover any topic. InshaAllah I will release it on 20 Ramadan if everything goes well.',
        messageBn: 'গ্রুফের উদ্দেশ্য এইটা।\nআর এই গ্রুফের আলাপ আলোচনা ঠিক বেঠিক এসব নিয়ে একটা ইসলামিক ওয়েবসাইট বানাবো বন্ধু — যে কোনো বিষয় হতে পারে।\n২০ রমজানে রিলিজ করবো যদি সব কিছু ঠিক ঠাক থাকে ইনশা আল্লাহ',
      },
      {
        id: 'd-turn-8',
        side: 'question',
        speakerNameEn: 'Mohammad (Friend)',
        speakerNameBn: 'Mohammad (বন্ধু)',
        roleEn: 'Honest Reflection',
        roleBn: 'আন্তরিক অনুভূতি',
        messageEn: 'InshaAllah. Political or another medium? Okay, then—\nI believe in authentic (Sahih) scholars.\nI do not believe in Islamic discussions driven by political fatwas.\nI am a Muslim. I follow the commandments, InshaAllah.\nThough in a dark world we are blind—yet I know and trust you very well; undoubtedly one can stand beside you.',
        messageBn: 'ইনশাআল্লাহ। রাজনৈতিক নাকি অন্য কোনো মাধ্যম? ওকে, তারপর—\nআমি সহি আলেম বিশ্বাসী\nরাজনৈতিক ফতুয়া দিয়ে কোনো ইসলামিক আলোচনা বিশ্বাসী নই\nআমি মুসলিম\nবিধান মানি ইনশাআল্লাহ\nতবে অন্ধকার জগতে আমরা অন্ধ\nতবে তোকে বেশ ভালো জানি ও বিশ্বাস করি, নিসন্দেহে তোর পাশে থাকা যায়',
      },
      {
        id: 'd-turn-9',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Closing Principle',
        roleBn: 'চূড়ান্ত পর্যবেক্ষণ',
        timestampEn: '11 Feb 2026, 22:51',
        timestampBn: '১১ ফেব্রুয়ারি ২০২৬, ২২:৫১',
        messageEn: 'We still have to acquire a lot of knowledge first, and then we will make our core decisions.\n\nAnd remember (regarding any candidate inside a party): that individual ultimately owes allegiance to that party itself. Even if he wants to, he cannot step outside the party’s line or ideology.',
        messageBn: 'এখনো অনেক জ্ঞান অর্জন করতে হবে আমাদের কে, তারপর আমরা মূল সিদ্ধান্ত নিবো।\n\n(আর প্রার্থীর ব্যাপারে কথা হলো—) সে ব্যাক্তি তো ঐ দলেরই আনুগত্য করছে।\nসে চাইলেই দলের মতের বা আদর্শের বাহিরে যেতে পারবেনা।',
      },
    ],
    sourceNotes: [
      {
        id: 'triangle-crisis-full',
        badgeEn: 'Full Analytical Note',
        badgeBn: 'পূর্ণাঙ্গ বিশ্লেষণ নোট',
        titleEn: 'The Triangular Dilemma Facing Shariah Aspirants: Hatpakha, Daripalla & Dhaner Shish',
        titleBn: 'শরীয়াহ প্রত্যাশীদের ত্রিভুজ সংকট: তিনটি পথ ও আদর্শিক বিশ্লেষণ (হাতপাখা, দাঁড়িপাল্লা ও ধানের শীষ)',
        authorNoteEn: 'Mohammad Jahid Hossen · 18 Feb 2026, 21:53',
        authorNoteBn: 'Mohammad Jahid Hossen · ১৮ ফেব্রুয়ারি ২০২৬, ২১:৫৩',
        bodyEn: `Those of us who wish to see Islamic Shariah established in the country currently face a triangular crisis. Although three paths lie before us, each carries distinct challenges:

We want Islamic Shariah, yet at the same time we think that to stop BNP from coming to power we ought to vote for 'Daripalla' (Scales). While that sounds temporarily appealing, deep inside lies a massive ideological danger.

1. Ideological Standpoint (Hatpakha / Hand Fan)
Opportunity: They speak clearly of establishing Shariah, which is our core objective.
Crisis: Their manpower and organizational strength are currently smaller. Voting for them raises fears of vote-splitting that might let a less preferred party win.

2. Strategic Voting & Risk (Daripalla / Scales)
Argument: Many feel one should vote for Daripalla to block a party like BNP and establish at least 'justice' (Insaf).
Risk: Even though they claim to be an Islamic party, they are not speaking directly of Shariah. This creates confusion among ordinary people. If they pass a wrong decision in the name of Islam, people may accept that error thinking 'this is Islam'—causing grave long-term harm to Islam and normalizing the dilution of religious values.

3. Preventing Greater Harm (Dhaner Shish / Sheaf of Paddy)
Reality: BNP states outright that it is not an Islamic party and will not bring Shariah. One advantage of this clear position is that if they do something anti-Islamic, people will not accept it quietly—they will protest. Yet if a so-called Islamic party commits an error, people may stay silent assuming it must be 'Islamic.'
Difference: If a secular party acts against Islam, conscious Muslim citizens protest directly; because 'Islam' is not attached to their name, their mistakes are never blamed upon Islam itself.

----------------------------------

If out of greed for power or promises of justice alone we back a 'name-only' force that has drifted from our core objective (Shariah), in the end neither true justice will be established nor will the authentic spirit of Islam survive unharmed. We risk getting trapped in a deep web of heedlessness (Ghaflah).`,
        bodyBn: `আমরা যারা দেশে ইসলামী শরীয়াহ প্রতিষ্ঠা করতে চাই, তারা বর্তমানে একটি ত্রিভুজ সংকটের সম্মুখীন। আমাদের সামনে তিনটি পথ থাকলেও প্রতিটি পথেই রয়েছে চ্যালেঞ্জ:
 
আমরা ইসলামী শরীয়াহ চাই কিন্তু আবার ভাবি যে, বিএনপি-কে ক্ষমতায় আসা থেকে আটকাতে হলে 'দাঁড়িপাল্লা'কে ভোট দেওয়া উচিত। এটা শুনতে সাময়িকভাবে ভালো মনে হলেও, এর গভীরে লুকিয়ে আছে এক বিশাল আদর্শিক বিপদ।

১. আদর্শিক অবস্থান (হাতপাখা) 
সুযোগ: তারা স্পষ্টভাবে শরীয়াহ কায়েমের কথা বলছে, যা আমাদের মূল লক্ষ্য।
সংকট: তাদের জনবল ও সাংগঠনিক শক্তি বর্তমানে কম। এদের ভোট দিলে ভোট কাটাকাটির ফলে কম পছন্দের কোনো দল জিতে যাওয়ার ভয় থাকে।

২. কৌশলগত ভোট ও ঝুঁকি (দাঁড়িপাল্লা):
যুক্তি: অনেকে মনে করেন বিএনপি-র মতো দলকে ঠেকাতে এবং অন্তত 'ইনসাফ' প্রতিষ্ঠার লক্ষ্যে দাঁড়িপাল্লাকে ভোট দেওয়া উচিত।
ঝুঁকি: তারা নিজেদের ইসলামী দল দাবি করলেও সরাসরি শরীয়াহর কথা বলছে না। এতে সাধারণ মানুষের মাঝে বিভ্রান্তি তৈরি হতে পারে। তারা যদি ইসলামের নামে কোনো ভুল সিদ্ধান্ত দেয়, তবে মানুষ সেটাকেই 'ইসলাম' মনে করে মেনে নিতে পারে, যা দীর্ঘমেয়াদে ইসলামের বড় ক্ষতি এবং ধর্মীয় মূল্যবোধকে শিথিল (Normalize) করে দিতে পারে।

৩. বৃহত্তর মন্দের প্রতিরোধ (ধানের শীষ)
বাস্তবতা: বিএনপি তো সরাসরি বলছেই তারা ইসলামী দল না এবং শরীয়াহও আনবে না। এই স্পষ্ট অবস্থানের একটা সুবিধা হলো—তারা যদি ইসলাম বিরোধী কোনো কাজ করে, তবে মানুষ সেটা সহজে মেনে নেবে না, প্রতিবাদ করবে। কিন্তু তথাকথিত ইসলামী দল যদি ভুল করে, তবে মানুষ সেটাকে 'ইসলামিক' মনে করে চুপ করে থাকতে পারে।
পার্থক্য: তারা যদি ইসলাম-বিরোধী কোনো কাজ করে, তবে সচেতন মুসলিম জনতা সরাসরি প্রতিবাদ করতে পারে। কারণ তাদের নামের সাথে 'ইসলাম' যুক্ত নেই, তাই তাদের ভুলগুলো ইসলামের ওপর বর্তায় না।

----------------------------------

আমরা যদি কেবল ক্ষমতা বা ইনসাফের লোভে আমাদের মূল লক্ষ্য (শরীয়াহ) থেকে বিচ্যুত কোনো 'নামধারী' শক্তিকে সমর্থন করি, তবে শেষ পর্যন্ত ইনসাফও কায়েম হবে না, আবার ইসলামের মূল চেতনাও ক্ষতিগ্রস্ত হবে। আমরা এক গভীর গাফলতির (অসচেতনতা) জালে আটকে যেতে পারি।`,
      },
    ],
  },
  {
    id: 7,
    titleEn: 'Facebook & YouTube Monetization: Ad Payment vs Mixed Revenue Share',
    titleBn: 'ফেসবুক ও ইউটিউব মনিটাইজেশন: হালাল বিজ্ঞাপন বনাম মিক্সড রেভিনিউ শেয়ার',
    excerptEn:
      'Point-counterpoint Fiqh analysis comparing paying Meta to boost a halal product versus earning automatic ad revenue share...',
    excerptBn:
      'নিজের হালাল পণ্যের বিজ্ঞাপনে প্ল্যাটফর্মকে টাকা দেওয়া বনাম মনিটাইজেশন চালু করে মিক্সড অ্যাডের লভ্যাংশ গ্রহণের শরয়ী পার্থক্য...',
    contentEn:
      'Mainstream jurists draw a fundamental distinction between paying a digital platform to advertise a specific halal product (such as pure honey or books) and activating automatic monetization (AdSense/Meta Revenue Share). In the first case, the advertiser promotes only their permitted item. In conventional monetization, the creator effectively leases video screen space in exchange for a share of an aggregated ad pool that routinely includes Riba-based banks, music, gambling, and immodest imagery—making the revenue stream Impermissible according to Jamhur Muftis, while permissible alternatives include direct halal sponsorships, merchandise, or viewer memberships.',
    contentBn:
      'প্রচলিত ফেসবুক বা ইউটিউব মনিটাইজেশনের বিষয়ে মূলধারার ফকীহগণ দুটি লেনদেনকে স্পষ্টভাবে আলাদা করেন: ১. নিজের হালাল পণ্য (যেমন খাঁটি মধু বা বই) প্রচারের জন্য প্ল্যাটফর্মকে টাকা দেওয়া—এখানে আপনি নিজে কোনো হারাম প্রচার করছেন না, তাই তা জায়েজ। ২. মনিটাইজেশন অন করে প্ল্যাটফর্ম থেকে টাকা নেওয়া—যেখানে ক্রিয়েটর নিজের ভিডিওর স্ক্রিন-স্পেস ভাড়া দিয়ে এমন এক মিশ্র অ্যাড ফান্ডের ভাগ নিচ্ছেন, যাতে অ্যালগরিদমের মাধ্যমে সুদ, মিউজিক, জুয়া বা অশ্লীল বিজ্ঞাপন প্রদর্শিত হয়। তাই জুমহুর আলেমদের মতে অনিয়ন্ত্রিত অ্যাডভিত্তিক মনিটাইজেশন পরিহার করে সরাসরি হালাল স্পনসরশিপ, কোর্স বা বৈধ পণ্য বিক্রির পথ বেছে নেওয়াই নিরাপদ ও তাকওয়ার দাবি।',
    keyPointsEn: [
      'Paying for halal product ads differs fundamentally from earning revenue share from uncontrolled ad pools.',
      'Fixed-wage employees (Ijara) selling permissible engineering or medical labor differ from ad-impression profit sharing.',
      'Consciously toggling monetization ON constitutes consent to mixed/unlawful ads inside one’s content.',
    ],
    keyPointsBn: [
      'মধুর মতো হালাল পণ্যের বিজ্ঞাপনে টাকা দেওয়া আর মনিটাইজেশনে মিক্সড অ্যাডের কমিশন নেওয়া এক নয়।',
      'নির্দিষ্ট বৈধ শ্রমের বিনিময়ে ফিক্সড বেতন (ইজারা) এবং ভিডিওর স্ক্রিন-স্পেসে বিজ্ঞাপনের লভ্যাংশ শেয়ার দুটি ভিন্ন ফিকহী চুক্তি।',
      'বিকল্প হালাল আয়: ডিরেক্ট হালাল স্পনসরশিপ, বই/কোর্স, ই-কমার্স ও স্বচ্ছ পরামর্শ সেবা।',
    ],
    category: 'Islamic Economics',
    categoryBn: 'ইসলামী অর্থনীতি',
    scholar: 'Mufti Abdul Malek, Shaykh Ahmadullah & Mufti Arif Bin Habib',
    scholarBn: 'মুফতি আবদুল মালেক, শায়খ আহমাদুল্লাহ ও মুফতি আরিফ বিন হাবিব',
    references: 19,
    complexity: 'intermediate',
    date: '1447 Sha’ban',
    dateBn: '১৪৪৭ শাবান',
    timeframe: 'week',
    views: 5120,
    verdictType: 'jumhur',
    boyans: [
      {
        id: 'mon-1',
        scholarNameEn: 'Mufti Abdul Malek',
        scholarNameBn: 'মুফতি আবদুল মালেক',
        scholarTitleEn: 'Baitul Mukarram Khatib',
        scholarTitleBn: 'খতিব, বায়তুল মোকাররম',
        quoteEn: 'Consenting to uncontrolled ad-revenue sharing that displays music or forbidden imagery breaches valid contract conditions.',
        quoteBn: 'অনিয়ন্ত্রিত বিজ্ঞাপনের মাধ্যমে গান-বাদ্য, সুদ বা পর্দাহীন দৃশ্য প্রচারের শর্তে লভ্যাংশ নেওয়া শরীয়তসম্মত নয়।',
        explanationEn: 'Clarifies under Fiqh of Transactions (Fiqh al-Muamalat) that knowingly entering a contract involving prohibited promotion voids permissibility even if helpful content is offered.',
        explanationBn: 'লেনদেনের ফিকহ (ফিকহুল মুআমালাত) অনুযায়ী জেনেশুনে হারাম মিশ্রিত বিজ্ঞাপন চুক্তিতে আবদ্ধ হওয়া এবং স্ক্রিন-স্পেস ভাড়া দেওয়া থেকে বিরত থাকার নির্দেশ দেন।',
        duration: '০৫:৪০',
        verdictTagEn: 'Contract Usul',
        verdictTagBn: 'চুক্তির উসূল',
        accentClass: 'from-emerald-950 via-stone-900 to-slate-900',
        youtubeSearchQuery: 'মুফতি আবদুল মালেক ইউটিউব ফেসবুক মনিটাইজেশন',
      },
      {
        id: 'mon-2',
        scholarNameEn: 'Shaykh Ahmadullah',
        scholarNameBn: 'শায়খ আহমাদুল্লাহ',
        scholarTitleEn: 'Contemporary Fiqh Guidance',
        scholarTitleBn: 'সমসাময়িক ফিকহ ও দাওয়াহ',
        quoteEn: 'Even if content is Islamic, automatic revenue from gambling, banking interest, or immodest ads cannot purify income.',
        quoteBn: 'ভিডিও ইসলামিক হলেও ভেতরে জুয়া, সুদি ব্যাংক বা অশ্লীল অ্যাড থেকে আসা আয়ের ভাগ বৈধ হয়ে যায় না।',
        explanationEn: 'Encourages creators to earn directly from merchandise, halal sponsorships, or transparent services while shutting off ad-revenue.',
        explanationBn: 'কনটেন্ট ক্রিয়েটরদের সরাসরি হালাল পণ্যের ব্যবসা, স্পনসর বা দক্ষতাভিত্তিক আয়ের বিকল্প পথ গ্রহণের পরামর্শ দেন।',
        duration: '০৪:৪৫',
        verdictTagEn: 'Halal Pivot',
        verdictTagBn: 'বৈধ বিকল্প',
        accentClass: 'from-teal-950 via-emerald-900 to-slate-900',
        youtubeSearchQuery: 'শায়খ আহমাদুল্লাহ ফেসবুক মনিটাইজেশন হালাল না হারাম',
      },
      {
        id: 'mon-3',
        scholarNameEn: 'Mufti Arif Bin Habib',
        scholarNameBn: 'মুফতি আরিফ বিন হাবিব',
        scholarTitleEn: 'Hadith & Fiqh Analyst',
        scholarTitleBn: 'হাদীস, ফিকহ ও দাওয়াহ',
        quoteEn: 'A believer should prioritize unmixed halal livelihood over algorithmic profit, as Barakah lies in obedience.',
        quoteBn: 'অ্যালগরিদমের অনিয়ন্ত্রিত লাভের চেয়ে নির্ভেজাল হালাল রুজি বেছে নেওয়াতেই প্রকৃত বরকত নিহিত।',
        explanationEn: 'Reviews the Hadith on not assisting sin (Ta’awun alal-Ithm) and cautions creators against chasing monetization clicks.',
        explanationBn: 'গুনাহের কাজে সহযোগিতা না করার কুরআনিক নীতির আলোকে অনিয়ন্ত্রিত অ্যাডসেন্স থেকে দূরে থাকার বিনয়ী নসিহত দেন।',
        duration: '০৪:১০',
        verdictTagEn: 'Halal Integrity',
        verdictTagBn: 'হালাল পবিত্রতা',
        accentClass: 'from-emerald-950 via-emerald-800 to-teal-900',
        youtubeSearchQuery: 'মুফতি আরিফ বিন হাবিব হালাল উপার্জন ফিকহ',
      },
      {
        id: 'mon-4',
        scholarNameEn: 'Dr. Enayetullah Abbasi',
        scholarNameBn: 'ড. এনায়েত উল্লাহ আব্বাসী',
        scholarTitleEn: 'Comparative Fiqh',
        scholarTitleBn: 'তুলনামূলক ফিকহ',
        quoteEn: 'Economic systems never justify compromising Shariah bounds; Riba or haram stays haram regardless of market collapse arguments.',
        quoteBn: 'বাজার-ব্যবস্থা টিকে থাকার অজুহাতে হারাম কখনো হালাল হয় না; ইসলামের নীতি কারো ব্যবসায়িক মডেলের মুখাপেক্ষী নয়।',
        explanationEn: 'Responds to claims that modern digital ecosystems would collapse without ad monetization by comparing with historical bans on Riba.',
        explanationBn: 'ইকোসিস্টেম ভেঙে পড়ার দোহাই খণ্ডন করে স্পষ্ট করেন—সুদ বা মদ ছাড়া যেমন ইসলাম অর্থনীতি গড়েছে, ডিজিটাল মাধ্যমেও হালাল পথ আছে।',
        duration: '০৩:৫৫',
        verdictTagEn: 'Policy Principle',
        verdictTagBn: 'অর্থনৈতিক নীতি',
        accentClass: 'from-amber-950 via-emerald-950 to-stone-900',
        youtubeSearchQuery: 'ড. এনায়েত উল্লাহ আব্বাসী হালাল উপার্জন',
      },
    ],
    debateThreadTitleEn: 'Full Verbatim Debate: Facebook Monetization, Honey Ads, Hospital Staff & Meta Engineers',
    debateThreadTitleBn: 'হুবহু পূর্ণাঙ্গ তর্ক-বিতর্ক: মনিটাইজেশন, মধুর বিজ্ঞাপন, হাসপাতালের চাকরি ও মেটা ইঞ্জিনিয়ারের বেতন',
    debateThreadSubtitleEn: 'All 5 unabridged posts & counter-arguments between Mohammad Jahid Hossen and Mishel M.',
    debateThreadSubtitleBn: 'Mohammad Jahid Hossen এবং Mishel M.-এর মধ্যকার ৫টি সম্পূর্ণ ও অখণ্ড পোস্ট-কমেন্ট বিতর্ক।',
    debateThread: [
      {
        id: 'mon-t1',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Original Post (3 Core Points)',
        roleBn: 'মূল পোস্ট (৩টি মৌলিক পয়েন্ট)',
        messageEn: `Jubayer Bhai technically explained Facebook’s business model accurately, yet from the standpoint of logic and Islamic principles his comparison did not hold up. Let’s examine the issue simply in three points:

1. Difference between Paying Money and Taking Money (Logical Ground)
Jubayer Bhai argues that since everything runs on the same platform, if a creator’s monetization income is haram, then a scholar paying to advertise honey must also be haram. That is right where the mistake lies.
When the scholar advertises honey, he is paying Facebook to promote his own halal product. His transaction is strictly tied to a permissible good.
Yet when a creator turns on monetization, he takes money FROM Facebook—and Facebook pays that out of a pooled ad fund sourced from various companies (halal goods alongside Riba-based banks, gambling, music, or indecent content).
Simply put—if a liquor shop and a honey shop stand side by side in the same market, trading in the honey shop is halal. But if you sign a deal with the market owner saying “give me a percentage from the profits of ALL shops,” liquor money enters your pocket too.

2. What Does Islamic Fiqh / Shariah Say?
The Islamic rule is never to become a direct medium for sin or haram.
When a creator enables AdSense or monetization, he rents out his video to display advertisements. Because the creator lacks 100% control over the algorithm, haram ads appear inside his video—making the creator a promoter of haram and earning from it. That is why mainstream scholars including Jamshed Majumdar rule conventional monetization impermissible.
Conversely, nothing haram is promoted inside the scholar’s honey ad. Using a general platform to advertise a halal item carries zero Shariah prohibition.

3. Does the “Ecosystem Will Collapse” Excuse Hold Up?
Jubayer Bhai argued that if everyone shuts off monetization, the whole system will collapse. Islamic law does not depend on keeping someone’s business model alive. Abolishing Riba would collapse conventional banking too—yet that never makes Riba halal.

Bottom Line:
Many in the comments attacked Jubayer Bhai and Jamshed Majumdar with abusive language, which is completely wrong. However, judging the substance: Jamshed Majumdar’s stance aligns fully with Islamic transaction principles, while Jubayer Bhai’s technical counter-argument is logically weak.`,
        messageBn: `জুবায়ের ভাই টেকনিক্যালি ফেসবুকের বিজনেস মডেলটা ঠিকই ব্যাখ্যা করেছেন, কিন্তু যুক্তি ও ইসলামি মূলনীতির জায়গা থেকে তার তুলনাটা মেলেনি। বিষয়টা খুব সহজে তিনটা পয়েন্টে দেখা যাক:

১. টাকা দেওয়া আর টাকা নেওয়ার পার্থক্য (যুক্তির জায়গা)
জুবায়ের ভাই বলছেন, একই প্ল্যাটফর্ম থেকে যেহেতু সব চলছে, তাই ক্রিয়েটরের ইনকাম হারাম হলে হুজুরের মধুর বিজ্ঞাপন দেওয়াও হারাম হবে। এখানেই ভুলটা হয়েছে।
হুজুর যখন মধুর বিজ্ঞাপন দিচ্ছেন, তখন তিনি নিজের একটা হালাল পণ্যের প্রচারের জন্য ফেসবুককে টাকা দিচ্ছেন। তার লেনদেনটা পুরোপুরি বৈধ পণ্যের সাথে।
কিন্তু একজন ক্রিয়েটর যখন মনিটাইজেশন অন করেন, তখন তিনি ফেসবুক থেকে টাকা নেন। আর ফেসবুক সেই টাকা দেয় বিভিন্ন কোম্পানির (হালাল পণ্যের পাশাপাশি সুদভিত্তিক ব্যাংক, জুয়া, মিউজিক বা অশ্লীল কনটেন্ট) বিজ্ঞাপনের সম্মিলিত ফান্ড থেকে।
সহজ কথায়—একই মার্কেটে মদের দোকান আর মধুর দোকান পাশাপাশি থাকলে, আপনি মধুর দোকানে কেনাবেচা করলে আপনার কাজ হালাল। কিন্তু আপনি যদি মার্কেটের মালিকের সাথে চুক্তি করেন যে "সব দোকানের লাভ থেকে আমাকে পার্সেন্টেজ দিতে হবে", তখন মদের দোকানের টাকাও আপনার পকেটে ঢুকবে।

২. ইসলামি ফিকহ বা শরিয়াহ কী বলে?
ইসলামের মূলনীতি হলো, কোনো গুনাহ বা হারাম কাজে প্রত্যক্ষ মাধ্যম হওয়া যাবে না।
ক্রিয়েটর যখন অ্যাডসেন্স বা মনিটাইজেশন চালু করেন, তখন তিনি নিজের ভিডিওটা ভাড়া দিচ্ছেন বিজ্ঞাপন দেখানোর জন্য। যেহেতু অ্যালগরিদমের ওপর ক্রিয়েটরের শতভাগ নিয়ন্ত্রণ থাকে না, তাই ভিডিওতে হারাম বিজ্ঞাপনও চলে আসে—যার মাধ্যমে ক্রিয়েটর নিজেই হারামের প্রচারক হয়ে যাচ্ছেন এবং সেখান থেকে আয় করছেন। এ কারণেই জামশেদ মজুমদারসহ মূলধারার আলেমরা প্রচলিত মনিটাইজেশনকে নাজায়েজ বলেন।
অন্যদিকে, হুজুরের বিজ্ঞাপনে কোনো হারাম কিছু প্রচার হচ্ছে না। তাই একটি সাধারণ প্ল্যাটফর্ম ব্যবহার করে হালাল পণ্যের বিজ্ঞাপন দেওয়ায় শরিয়াহগত কোনো বাধা নেই।

৩. "ইকোসিস্টেম কলাপ্স করবে" যুক্তি কি চলে?
জুবায়ের ভাই বলেছেন, সবাই মনিটাইজেশন বন্ধ করলে পুরো সিস্টেম ভেঙে পড়বে। কিন্তু ইসলামের বিধান কোনো ব্যবসার মডেল টিকিয়ে রাখার ওপর নির্ভর করে না। সুদ বন্ধ করলে প্রচলিত ব্যাংকিং সিস্টেমও ভেঙে পড়বে, কিন্তু তাই বলে সুদ হালাল হয়ে যায় না।

মূলকথা:
কমেন্ট বক্সে অনেকেই জুবায়ের ভাইকে ও জামশেদ মজুমদারকে অশালীন ভাষায় আক্রমণ করেছেন, যা মোটেও ঠিক নয়।
তবে তর্কের বিষয়বস্তু বিচার করলে—জামশেদ মজুমদারের কথাটা ইসলামি লেনদেনের নীতির সাথে পুরোপুরি সামঞ্জস্যপূর্ণ, আর জুবায়ের ভাইয়ের পাল্টা যুক্তিটা টেকনিক্যাল শোনালেও লজিকের জায়গায় দুর্বল।`,
      },
      {
        id: 'mon-t2',
        side: 'question',
        speakerNameEn: 'Mishel M.',
        speakerNameBn: 'Mishel M.',
        roleEn: 'Counter-Comment #1',
        roleBn: 'প্রতিপক্ষের যুক্তি ১',
        messageEn: `Mohammad Jahid Hossen — If a hospital runs an ad displaying a female gynecologist’s photo, then by your logic taking treatment at that hospital is halal, yet working a job there is haram? Because as a patient I pay for a specific illness, whereas employees get paid from overall hospital revenue—so theirs becomes haram? Kindly explain how the hospital would run then, following your transaction logic..`,
        messageBn: `Mohammad Jahid Hossen Hospital a mohila gayini doc er chobi diye ad diche , taile oi hospitale treatment neowa halal kintu job kora haram .. Karon nirdharito oshukher jonno ami tk ditechi r jara job kore ora to shamogrik vabe beton pay tai oder ta haram .. ? Tahole hospital chalabe kivabe kindly bolben .. apnar juktitei lendener hishab eta ..`,
      },
      {
        id: 'mon-t3',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Rebuttal #1',
        roleBn: 'প্রথম প্রতিউত্তর',
        messageEn: `Mishel M. — Brother, you gave an excellent example. However, there are two major differences between your analogy and the true nature of the transaction:

1. What is the primary source of income? (Halal Service vs Haram Advertisement)
A hospital’s primary source of income is ‘medical treatment’ (which is 100% halal). Putting an actress’s photo in an ad may be a faulty marketing method, yet patients pay in exchange for medical care—not for the actress’s photo. Hence the hospital’s core revenue is not haram, and staff earn salaries in exchange for lawful labor.
In monetization, however, the primary source of income itself IS ‘displaying advertisements.’ You are paid directly in exchange for showing gambling or indecent ads inside your video—making haram promotion the direct medium of income.

2. Direct Participation & Individual Liability
Ordinary hospital doctors or nurses treat patients; they are not part of that improper advertisement. Yes, if an administrator or doctor personally creates or promotes an indecent ad, that is their personal sin—one person’s fault does not render others’ lawful labor haram, since they are not direct mediums of that ad.
Yet enabling monetization means the creator voluntarily rents out his own channel or page as a ‘billboard’ where haram ads are displayed right inside his content. Thus the two transactions are not the same.`,
        messageBn: `Mishel M.
ভাই, চমৎকার উদাহরণ দিয়েছেন। তবে আপনার যুক্তির সাথে আসল লেনদেনের প্রকৃতিতে দুটো বড় পার্থক্য আছে:

১. আয়ের মূল উৎস কী? (হালাল সেবা বনাম হারাম বিজ্ঞাপন)
হাসপাতালের আয়ের মূল উৎস হলো ‘চিকিৎসা সেবা’ (যা শতভাগ হালাল)। বিজ্ঞাপনে নায়িকার ছবি দেওয়াটা প্রচারণার ভুল পদ্ধতি হতে পারে, কিন্তু রোগীরা টাকা দিচ্ছেন চিকিৎসার বিনিময়ে— নায়িকার ছবির বিনিময়ে নয়। তাই হাসপাতালের মূল আয় হারাম নয়, এবং কর্মীরাও বেতন পান তাদের বৈধ শ্রমের বিনিময়ে।
কিন্তু মনিটাইজেশনের ক্ষেত্রে আয়ের মূল উৎসই হলো ‘বিজ্ঞাপন প্রদর্শন’। অর্থাৎ আপনার ভিডিওতে কোনো জুয়া বা অশ্লীল বিজ্ঞাপন দেখানোর বিনিময়েই আপনি সরাসরি টাকাটা পাচ্ছেন। এখানে হারাম পণ্যের প্রচারই আয়ের সরাসরি মাধ্যম।

২. প্রত্যক্ষ অংশগ্রহণ ও ব্যক্তিগত দায়
হাসপাতালের সাধারণ ডাক্তার বা নার্স রোগীর চিকিৎসা করছেন, তারা ওই বিজ্ঞাপনের অংশ নন। হ্যাঁ, কোনো ডাক্তার বা কর্তৃপক্ষ যদি ব্যক্তিগতভাবে ওই বিজ্ঞাপনে যুক্ত হন বা নিজের চেম্বারে প্রচার করেন, তবে সেটা তার নিজস্ব গুনাহ। একজনের এই ভুলের জন্য বাকিদের বৈধ শ্রমের ইনকাম হারাম হয়ে যায় না, কারণ তারা সরাসরি ওই বিজ্ঞাপনের মাধ্যম নন।
কিন্তু মনিটাইজেশন চালু করা মানে ক্রিয়েটর স্বেচ্ছায় নিজের চ্যানেল বা পেজটিকে একটি ‘বিলবোর্ড’ হিসেবে ভাড়া দিচ্ছেন, যেখানে তার কনটেন্টের ভেতরেই হারাম বিজ্ঞাপন প্রদর্শিত হচ্ছে।
তাই দুই ক্ষেত্রে লেনদেনের ধরন এক নয়।`,
      },
      {
        id: 'mon-t4',
        side: 'question',
        speakerNameEn: 'Mishel M.',
        speakerNameBn: 'Mishel M.',
        roleEn: 'Detailed Counter-Argument #2',
        roleBn: 'প্রতিপক্ষের বিস্তারিত পাল্টা যুক্তি ২',
        messageEn: `Mohammad Jahid Hossen — 1. Source of Income & Effect of Advertising:
Suppose two companies sell the exact same quality of halal product.
The first company runs ads containing music, women, and elements contrary to Shariah. Because of those ads, their sales jump 10x, the business expands, takes a new office, and hires 50 employees.
The second company runs a strictly Shariah-compliant ad, but sales barely grow, so no new staff or expansion happens.
Both companies’ products and services are halal; the only difference is the ad style. So my question is: when an advertisement drives a company’s sales, profit, production, and expansion, does the responsibility stay strictly limited to the advertiser and ad agency—or must everyone directly or indirectly linked to that business also be considered?

A content creator is not directly tied to any ad. He has zero power to select or control ads, nor does he even know which ad was shown to which viewer. A creator earns by fulfilling Meta’s monetization criteria without signing ad contracts with any brand. Meta wants views and watch-time, neither of which is inherently haram. Suppose a creator makes math tutorials: even BEFORE monetization is turned on, Meta can run ads on his video! Turning monetization on simply gives him a share of ad-based revenue.

Since Meta deals in ads for both good and bad products, by your reasoning Meta engineers’ salaries are halal because they provide technical coding rather than ads. Why is the problem only with the creator? If doctors and nurses at an ad-boosted hospital earn halal pay, Meta engineers do too. And you also know that doing halal work under a non-Muslim employer who sells liquor—such as cleaning his personal house—does not make your wage haram solely due to the owner’s income source.

Alright brother, I have said a lot. Sorry if anything caused hurt; please view it forgivingly.`,
        messageBn: `Mohammad Jahid Hossen ১. আয়ের উৎস ও বিজ্ঞাপনের প্রভাব
ধরুন, দুটি কোম্পানি একই মানের হালাল পণ্য বিক্রি করে।
প্রথম কোম্পানি এমন বিজ্ঞাপন দিল, যেখানে গান, নারী ও শরিয়াহবিরোধী বিষয় রয়েছে। বিজ্ঞাপনের ফলে তাদের বিক্রি ১০ গুণ বেড়ে গেল। ব্যবসার পরিধি বাড়ল, নতুন অফিস নিল, ৫০ জন কর্মী নিয়োগ দিল।
দ্বিতীয় কোম্পানি সম্পূর্ণ শরিয়াহসম্মত বিজ্ঞাপন দিল। কিন্তু বিক্রি তেমন বাড়ল না। ফলে নতুন কর্মী নিয়োগ বা ব্যবসার সম্প্রসারণ সম্ভব হলো না।
দুই কোম্পানির পণ্যই হালাল, সেবাও হালাল। পার্থক্য শুধু বিজ্ঞাপনের ধরনে।
তাহলে আমার প্রশ্ন হলো, একটি বিজ্ঞাপনের প্রভাবে যখন কোনো কোম্পানির বিক্রি, মুনাফা, উৎপাদন এবং ব্যবসার পরিধি বৃদ্ধি পায়, তখন সেই বিজ্ঞাপনের প্রভাব ও দায় কি শুধু বিজ্ঞাপনদাতা এবং বিজ্ঞাপন প্রচারকারী প্রতিষ্ঠানের মধ্যেই সীমাবদ্ধ থাকবে? নাকি সেই ব্যবসায়িক কার্যক্রমের সঙ্গে প্রত্যক্ষ বা পরোক্ষভাবে যুক্ত প্রত্যেকের ভূমিকা ও দায়ও বিবেচনা করতে হবে?
একজন কনটেন্ট ক্রিয়েটর কোনো বিজ্ঞাপনের সঙ্গে সরাসরি যুক্ত নন। তাঁর হাতে বিজ্ঞাপন নির্বাচন বা নিয়ন্ত্রণ করার কোনো ক্ষমতা নেই। এমনকি কোন ব্যবহারকারীর কাছে কোন বিজ্ঞাপন দেখানো হয়েছে, সেটিও তিনি জানেন না।
একজন ক্রিয়েটর মেটার নির্ধারিত মনিটাইজেশন শর্ত পূরণ করার মাধ্যমে আয় করেন। তিনি কোনো নির্দিষ্ট ব্র্যান্ড বা কোম্পানির সঙ্গে বিজ্ঞাপন প্রচারের চুক্তি করেন না।
মেটা চায় ভিউ এবং ওয়াচটাইম, যার কোনোটিই নিজে থেকে শরিয়াহবিরোধী নয়। ধরুন, একজন ক্রিয়েটর গণিতের টিউটোরিয়াল ভিডিও তৈরি করছেন। তিনি মনিটাইজেশন চালু করলে মেটা তাকে সরাসরি অর্থ প্রদান করে। এমনকি মনিটাইজেশন চালু হওয়ার আগেও মেটা তাঁর ভিডিওতে বিজ্ঞাপন দেখাতে পারে। মনিটাইজেশন চালু হওয়ার পর মেটা তাকে বিজ্ঞাপনভিত্তিক আয়ের একটি অংশ দেওয়ার ব্যবস্থা করে।
মেটা যেহেতু ভালো ও খারাপ—উভয় ধরনের পণ্যের বিজ্ঞাপন নিয়ে ব্যবসা করে, তাহলে মেটায় কর্মরত ইঞ্জিনিয়ারদের আয় আপনার মতে হালাল। কারণ তাঁদের বিজ্ঞাপনের সঙ্গে সরাসরি কোনো সম্পর্ক নেই; তাঁরা শুধু প্রযুক্তিগত সেবা দিচ্ছেন।
কিন্তু সমস্যা শুধু ক্রিয়েটরের ক্ষেত্রে?
যদি কোনো হাসপাতাল বিজ্ঞাপনের মাধ্যমে অধিক গ্রাহক আকৃষ্ট করে, ফলে ডাক্তাররা বেশি রোগী দেখার সুযোগ পান এবং হাসপাতালের সেবা বিক্রি বৃদ্ধি পায়, তাহলে সেই হাসপাতালের ডাক্তার ও নার্সদের আয় যদি হালাল হয়, তাহলে একই যুক্তিতে মেটার ইঞ্জিনিয়ারদের আয়ও হালাল হওয়া উচিত।
আপনিও জানেন, একজন বিধর্মী মালিকের অধীনে হালাল কাজ করে অর্থ উপার্জন করলে সেই আয় হালাল হতে পারে।
ধরুন, আপনার মালিক মদ বিক্রি করে অর্থ উপার্জন করেন, কিন্তু আপনি তাঁর বাসা পরিষ্কার করার কাজ করেন। আপনার কাজটি হালাল হলে শুধু মালিকের আয়ের উৎসের কারণে আপনার উপার্জন হারাম হয়ে যাবে না।
ঠিক আছে ভাই, অনেক কথা বলে ফেলেছি। কোনো কথায় কষ্ট পেয়ে থাকলে দুঃখিত। ক্ষমাসুন্দর দৃষ্টিতে দেখবেন`,
      },
      {
        id: 'mon-t5',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Final Fiqh Resolution (Ijara vs Revenue Share)',
        roleBn: 'চূড়ান্ত ফিকহী জবাব (ইজারা বনাম Revenue Share)',
        messageEn: `Mishel M. — Brother, from the lens of Islamic transactions (Fiqh), you have merged two fundamentally different contracts into one: ‘Selling Specific Permissible Labor (Ijara)’ versus ‘Sharing Advertisement Revenue (Revenue Share).’ Here are the core distinctions:

1. Meta Engineer vs Content Creator:
A Meta engineer or a cleaner at a liquor seller’s home receives a fixed salary in exchange for specific lawful labor (coding or house cleaning). Their wage does not depend on which ad ran or how many clicks it got.
Regarding your liquor-seller example—in Islam, ten categories directly involved with alcohol are cursed (Sunan at-Tirmidhi, Hadith: 1295). Working inside a liquor bar and cleaning a liquor seller’s private house are not the same! The house cleaner is not part of the liquor trade, whereas in monetization Meta does NOT pay the creator a fixed salary for making videos; it pays a commission on displaying and clicking ads inside the video. The engineer provides coding labor, while the creator provides his video’s ‘screen space’—where haram ads are displayed.

2. On “No Control” and “Meta Shows Ads Before Monetization Too”:
If Facebook unilaterally shows ads before monetization is turned on, the creator has neither consented nor taken earnings, so he bears no liability.
Turning monetization ON, however, means knowingly entering a contract saying: “Display all kinds of ads inside my content and give me a share of the profit.” Under Shariah, knowingly entering a contract where haram mixture is guaranteed and beyond your power to block is impermissible.

3. On the 50 Employees Example:
Those 50 employees earn wages for lawful labor producing and selling halal goods; the owner’s faulty marketing sin does not fall on them. In monetization, however, the creator’s revenue comes not from any product, but directly from ad display. It all comes down to understanding the nature of the contract.`,
        messageBn: `Mishel M.
ভাই, ইসলামি লেনদেনের (ফিকহ) দৃষ্টিতে আপনি দুটো ভিন্ন ধরনের চুক্তিকে এক করে ফেলেছেন—একটি হলো ‘নির্দিষ্ট শ্রম বিক্রি (ইজারা)’ এবং অন্যটি হলো ‘বিজ্ঞাপনের লভ্যাংশ ভাগাভাগি (Revenue Share)’।
এই দুটো চুক্তির মধ্যে মৌলিক পার্থক্য রয়েছে:

১. মেটার ইঞ্জিনিয়ার বনাম কনটেন্ট ক্রিয়েটর:
মেটার ইঞ্জিনিয়ার বা মদ বিক্রেতার বাসার কর্মী একটি নির্দিষ্ট বৈধ শ্রমের (কোডিং বা ঘর পরিষ্কার) বিনিময়ে ফিক্সড বেতন পান। কোন বিজ্ঞাপন চলল বা কত ক্লিক পড়ল, তার ওপর তাদের বেতন নির্ভর করে না।
আর আপনি যে মদ বিক্রেতার উদাহরণ দিলেন—ইসলামে মদের সাথে সরাসরি জড়িত ১০ শ্রেণির মানুষের ওপর অভিশাপ এসেছে (সুনানে তিরমিজি, হাদিস: ১২৯৫)।
তাই মদের বারে কাজ করা আর মদ বিক্রেতার ব্যক্তিগত বাসায় ঘর পরিষ্কার করা এক বিষয় নয়। বাসার কাজের লোক সরাসরি মদের ব্যবসার অংশ নন, কিন্তু মনিটাইজেশনে ক্রিয়েটরকে মেটা কনটেন্ট বানানোর জন্য ফিক্সড বেতন দেয় না; বরং ভিডিওর ভেতরে বিজ্ঞাপন প্রদর্শন ও ক্লিকের কমিশন দেয়।
অর্থাৎ ইঞ্জিনিয়ার দিচ্ছেন কোডিং শ্রম, আর ক্রিয়েটর দিচ্ছেন তার ভিডিওর 'স্ক্রিন স্পেস'—যেখানে হারাম অ্যাডও প্রদর্শিত হচ্ছে।

২. "নিয়ন্ত্রণ নেই" এবং "আগে থেকেই অ্যাড দেখায়" প্রসঙ্গ:
মনিটাইজেশন অন করার আগে ফেসবুক নিজ থেকে অ্যাড দেখালে ক্রিয়েটরের কোনো সম্মতি বা আয় থাকে না, তাই তার দায়ও নেই।
কিন্তু মনিটাইজেশন অন করার অর্থ হলো—আপনি জেনেশুনে চুক্তিতে আবদ্ধ হচ্ছেন যে, আমার কনটেন্টে সব ধরনের অ্যাড দেখিয়ে আমাকে লাভের ভাগ দাও।
শরিয়াহর মূলনীতি হলো, যে চুক্তিতে হারামের মিশ্রণ নিশ্চিত এবং তা বন্ধ করার নিয়ন্ত্রণ আপনার হাতে নেই, জেনেশুনে সেই চুক্তিতে যাওয়া বৈধ নয়।

৩. কোম্পানির ৫০ জন কর্মীর উদাহরণ:
ওই কর্মীরা বেতন পাচ্ছেন হালাল পণ্য উৎপাদন ও বিক্রির বৈধ শ্রমের বিনিময়ে; মালিকের ভুল মার্কেটিংয়ের দায় তাদের ওপর বর্তাবে না।
কিন্তু মনিটাইজেশনে ক্রিয়েটরের আয়ের উৎস কোনো পণ্য নয়, বরং সরাসরি বিজ্ঞাপন প্রদর্শন।
এটি মূলত লেনদেন ও চুক্তির প্রকৃতি বোঝার বিষয়।`,
        referenceEn: 'Sunan at-Tirmidhi, Hadith: 1295 · Fiqh al-Muamalat (Ijara vs Revenue Share)',
        referenceBn: 'সুনানে তিরমিজি, হাদিস: ১২৯৫ · ফিকহুল মুআমালাত (ইজারা বনাম Revenue Share)',
      },
    ],
  },
  {
    id: 8,
    titleEn: 'Minority Rights vs Participating in Shirk Rituals, and Grassroots Reform Order',
    titleBn: 'অমুসলিম নাগরিকদের অধিকার বনাম শিরকী উৎসবে অংশগ্রহণ এবং তৃণমূল সংস্কারের ধাপ',
    excerptEn:
      'Separating civic security and justice for non-Muslim neighbors from joining idolatrous rituals, plus why we start with ourselves & families rather than sitting idle...',
    excerptBn:
      'অমুসলিমদের জান-মালের নিরাপত্তা ও নাগরিক অধিকার নিশ্চিত করা বনাম পূজা-শিরকী উৎসবে অংশগ্রহণের পার্থক্য, এবং ইমাম মাহদীর অপেক্ষায় বসে না থেকে তৃণমূল সংস্কার...',
    contentEn:
      'Islam strictly commands protecting the life, property, dignity, and civic rights of non-Muslim fellow citizens in every society. However, extending justice and neighborly kindness never permits a believer to endorse Shirk, join idolatrous worship gatherings, or compromise Fard injunctions such as Hijab in the name of political outreach or “being inclusive.” Likewise, believers do not wait passively for Imam Mahdi; authentic Prophetic reform begins with personal rectification, saving one’s household (Surah at-Tahrim 66:6), then guiding neighbors and community.',
    contentBn:
      'ইসলাম অমুসলিম নাগরিকদের জান-মালের নিরাপত্তা, ন্যায্য অধিকার এবং নাগরিক মর্যাদা রক্ষাকে রাষ্ট্র ও সমাজের অপরিহার্য দায়িত্ব হিসেবে সাব্যস্ত করেছে। তবে নাগরিক নিরাপত্তা দেওয়া ও সৌজন্য রক্ষা করার অর্থ কখনোই ধর্মীয় পরিচয় বিলীন করে শিরকী উৎসবে শুভেচ্ছা জানানো বা ভোটের লোভে পর্দার মতো ফরজ বিধানকে শিথিল (‘নরমালাইজ’) করা নয়। অনুরূপভাবে, সমাজ পরিবর্তনের জন্য ইমাম মাহদীর আগমনের অপেক্ষায় হাত গুটিয়ে বসে না থেকে কুরআনের নির্দেশ অনুযায়ী “ব্যক্তি → পরিবার (সূরা তাহরিম ৬৬:৬) → প্রতিবেশী → সমাজ”—এই নবীসুলভ ধারাবাহিক মেহনত আজ থেকেই শুরু করতে হবে।',
    keyPointsEn: [
      'Civic protection & justice (Insaf) for non-Muslims is obligatory; affirming Shirk rituals is forbidden.',
      'True Dawah calls respectfully toward Tawheed rather than diluting Fard duties like Hijab.',
      'Reformation starts from Self → Family (66:6) → Neighbors → Society, not passive waiting.',
    ],
    keyPointsBn: [
      'অমুসলিম নাগরিকদের নিরাপত্তা ও ইনসাফ রক্ষা জরুরি, তবে শিরকী উৎসবে ধর্মীয় শুভেচ্ছা বা অংশগ্রহণ বৈধ নয়।',
      'ভোট বা ‘ট্যাগিং’-এর ভয়ে পর্দাসহ ফরজ বিধানকে ব্যক্তিগত পছন্দে নামিয়ে আনা দ্বীনের বিকৃতি।',
      'ইমাম মাহদীর অপেক্ষায় বসে না থেকে ব্যক্তি → পরিবার → প্রতিবেশী → সমাজ সংস্কারই নবীসুলভ পথ।',
    ],
    category: 'Aqidah & Sunnah',
    categoryBn: 'আকীদা ও সুন্নাহ',
    scholar: 'Shaykh Ahmadullah, Mufti Abdul Malek & Mufti Arif Bin Habib',
    scholarBn: 'শায়খ আহমাদুল্লাহ, মুফতি আবদুল মালেক ও মুফতি আরিফ বিন হাবিব',
    references: 21,
    complexity: 'beginner',
    date: '1447 Sha’ban',
    dateBn: '১৪৪৭ শাবান',
    timeframe: 'week',
    views: 4460,
    verdictType: 'ijma',
    boyans: [
      {
        id: 'min-1',
        scholarNameEn: 'Mufti Abdul Malek',
        scholarNameBn: 'মুফতি আবদুল মালেক',
        scholarTitleEn: 'Baitul Mukarram Khatib',
        scholarTitleBn: 'খতিব, বায়তুল মোকাররম',
        quoteEn: 'Safeguarding non-Muslim rights is an Islamic obligation; participating in polytheistic rituals crosses Tawheed.',
        quoteBn: 'অমুসলিম নাগরিকদের জান-মালের সুরক্ষা ইসলামের বিধান; তবে শিরকী উৎসব বা পূজায় ধর্মীয় সংহতি তাওহীদের পরিপন্থী।',
        explanationEn: 'Distinguishes clearly in classical Fiqh between civic coexistence (Muamalat/Adl) and celebrating religious falsehood.',
        explanationBn: 'রাষ্ট্রীয় ও সামাজিক লেনদেনে ইনসাফ বজায় রাখা এবং আকীদাগত শিরক থেকে দূরে থাকার শরয়ী সীমারেখা স্পষ্ট করেছেন।',
        duration: '০৫:০৫',
        verdictTagEn: 'Tawheed & Adl',
        verdictTagBn: 'তাওহীদ ও ইনসাফ',
        accentClass: 'from-emerald-950 via-teal-900 to-stone-900',
        youtubeSearchQuery: 'মুফতি আবদুল মালেক অমুসলিমদের অধিকার পূজা',
      },
      {
        id: 'min-2',
        scholarNameEn: 'Shaykh Ahmadullah',
        scholarNameBn: 'শায়খ আহমাদুল্লাহ',
        scholarTitleEn: 'As-Sunnah Foundation',
        scholarTitleBn: 'আস-সুন্নাহ ফাউন্ডেশন',
        quoteEn: 'Never normalize compromising Hijab or Aqeedah to please crowds; seek Allah’s pleasure first.',
        quoteBn: 'মানুষকে খুশি করতে গিয়ে পর্দা বা আকীদার বিধানকে হালকা করবেন না—আগে আল্লাহর সন্তুষ্টি তালাশ করুন।',
        explanationEn: 'Cites Jami at-Tirmidhi 2414 reminding Muslims that seeking people’s approval at Allah’s displeasure brings loss in both worlds.',
        explanationBn: 'তিরমিযী শরীফের হাদীস উল্লেখ করে বোঝান—মানুষকে খুশি করে আল্লাহর অসন্তুষ্টি খুঁজলে দুনিয়া ও আখিরাত উভয়ই ক্ষতিগ্রস্ত হয়।',
        duration: '০৪:২০',
        verdictTagEn: 'Pleasing Allah',
        verdictTagBn: 'আল্লাহর সন্তুষ্টি',
        accentClass: 'from-teal-950 via-emerald-950 to-slate-900',
        youtubeSearchQuery: 'শায়খ আহমাদুল্লাহ পূজায় যাওয়া পর্দা বিধান',
      },
      {
        id: 'min-3',
        scholarNameEn: 'Mufti Arif Bin Habib',
        scholarNameBn: 'মুফতি আরিফ বিন হাবিব',
        scholarTitleEn: 'Reform & Dawah Guidance',
        scholarTitleBn: 'আকীদা ও সমাজ সংস্কার',
        quoteEn: 'Begin reformation with yourself and your household (Surah at-Tahrim 66:6); righteous homes build a righteous Ummah.',
        quoteBn: 'সংস্কার শুরু হোক নিজেকে ও নিজের পরিবারকে জাহান্নাম থেকে বাঁচানোর মাধ্যমে—সুন্নাহময় পরিবারই পরিবর্তনের ভিত্তি।',
        explanationEn: 'Refutes fatalistic inertia while also warning against sacrificing religious ethics on top-down political altars.',
        explanationBn: 'ইমাম মাহদীর নামে নিষ্ক্রিয় বসে থাকা নয় বরং নিজের ঘর ও প্রতিবেশীকে দ্বীনের আলোয় গড়ার প্রেরণা দেন।',
        duration: '০৩:৫২',
        verdictTagEn: 'Family First',
        verdictTagBn: 'তৃণমূল সংস্কার',
        accentClass: 'from-emerald-950 via-emerald-800 to-teal-900',
        youtubeSearchQuery: 'মুফতি আরিফ বিন হাবিব পরিবার ও সমাজ সংস্কার',
      },
      {
        id: 'min-4',
        scholarNameEn: 'Mufti Mustaqunnabi Qasemi',
        scholarNameBn: 'মুফতি মুস্তাকুন্নবী কাসেমী',
        scholarTitleEn: 'Tazkiyah & Courage',
        scholarTitleBn: 'তাজকিয়াহ ও দ্বীনি দৃঢ়তা',
        quoteEn: 'Fearing labels of “extremism” must never scare believers out of stating clear Quranic obligations.',
        quoteBn: '‘ট্যাগিং’ বা সমালোচনার ভয়ে কুরআনের সুস্পষ্ট ফরজ বিধান বলতে সংকোচ করা ঈমানী দুর্বলতা।',
        explanationEn: 'Encourages gentle yet firm adherence to Sunnah modesty and unambiguous moral speech.',
        explanationBn: 'নম্রতা ও হিকমতের সাথে কিন্তু আপসহীন স্পষ্টতায় দ্বীনের ফরজ বিধানগুলো তুলে ধরার আহ্বান জানান।',
        duration: '০৪:০৫',
        verdictTagEn: 'Firm Conviction',
        verdictTagBn: 'দৃঢ় ঈমান',
        accentClass: 'from-amber-950 via-stone-900 to-emerald-950',
        youtubeSearchQuery: 'মুফতি মুস্তাকুন্নবী কাসেমী পর্দা ও দাওয়াহ',
      },
    ],
    debateThreadTitleEn: 'Full 13-Turn Verbatim Debate: Puja Attendance, Votes vs Iman & Grassroots Reform',
    debateThreadTitleBn: 'হুবহু ১৩-ধাপের সম্পূর্ণ তর্ক-বিতর্ক: পূজায় যাওয়া, ভোট বনাম ঈমান, পর্দা নরমালাইজেশন ও তৃণমূল সংস্কার',
    debateThreadSubtitleEn: 'Every single comment between Noor A., M. Sourov, and Mohammad Jahid Hossen preserved word-for-word.',
    debateThreadSubtitleBn: 'Noor A., M. Sourov ও Mohammad Jahid Hossen-এর মধ্যকার প্রতিটি কমেন্ট ও জবাব কোনো কাটছাঁট ছাড়াই হুবহু সংরক্ষিত।',
    debateThread: [
      {
        id: 'min-t1',
        side: 'question',
        speakerNameEn: 'Noor A.',
        speakerNameBn: 'Noor A.',
        roleEn: 'Comment #1 & #2',
        roleBn: 'মন্তব্য ১ ও ২',
        messageEn: `Mohammad Jahid Hossen — You must keep in mind that this is a democratic country. You cannot establish a Shariah-based state just because you want to! Deeply entrenched secular forces exist in this land.\n\nWell, which political party in Bangladesh could possibly do politics leaving out Hindu citizens?`,
        messageBn: `Mohammad Jahid Hossen গনতান্ত্রিক দেশ এটা আপনার মাথায় রাখতে হবে।\nআপনি চাইলেই শরীয়াতান্ত্রিক রাষ্ট্র গড়ে তুলতে পারবেন না!\nএ দেশে মোদীর বীজ বেশি।\n\nআচ্চা কোন রাজনৈতিক দল হিন্দুদের ছাড়া বাংলাদেশে রাজনীতি করতে পারবে।`,
      },
      {
        id: 'min-t2',
        side: 'response',
        speakerNameEn: 'M. Sourov',
        speakerNameBn: 'M. Sourov',
        roleEn: 'Post Author Clarification',
        roleBn: 'পোস্টদাতার স্পষ্টীকরণ',
        messageEn: `Noor A. — I did not speak about general politics here. I spoke specifically about the issue of attending Puja.`,
        messageBn: `Noor A. এখানেত রাজনৈতিক কথা বলি নাই। বলচি পুজা যাওয়ার বিশয় নিয়া।`,
      },
      {
        id: 'min-t3',
        side: 'question',
        speakerNameEn: 'Noor A.',
        speakerNameBn: 'Noor A.',
        roleEn: 'Counter-Question',
        roleBn: 'পাল্টা প্রশ্ন',
        messageEn: `M. Sourov — That’s exactly it! Which party can do politics without going to Puja?`,
        messageBn: `M. Sourov সেটাইতো।পূজায় না গিয়ে কোন দল রাজননীতি করতে পারবে। ?`,
      },
      {
        id: 'min-t4',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Iman Priority',
        roleBn: 'ঈমানের অগ্রাধিকার',
        messageEn: `Noor A. — So politics and getting into power have become bigger than Iman—alas, O Muslims!\n\nThis matter is tied directly to Islam and Iman, and yet you are laughing. Deep reflection (Fikir) is needed.`,
        messageBn: `Noor A. ইমানের চেয়ে রাজনীতি আর ক্ষমতায় যাওয়াটাই বড় হয়ে গেলো, হায়রে মুসলমান।\n\nবিষয়টা ইসলামের সাথে জড়িত, ইমানের সাথে জড়িত আর আপনি হাসছেন। ফিকির করা দরকার।`,
      },
      {
        id: 'min-t5',
        side: 'question',
        speakerNameEn: 'Noor A.',
        speakerNameBn: 'Noor A.',
        roleEn: 'Objection',
        roleBn: 'প্রতিপক্ষের মন্তব্য',
        messageEn: `Mohammad Jahid Hossen — If you run on emotion, laughter is bound to come... Clerics keep biting one another and dividing Islam. In a democratic state you cannot move forward making such divisions.`,
        messageBn: `Mohammad Jahid Hossen আবেগ দিয়া চল্লে তো হাসি আসবেই,,,\nমোল্লারা মোল্লারা কামড়া কামড়ি করে,,ইসলাম টারে বিভক্ত করতাছে।\nগণতান্ত্রিক রাষ্ট্রে এগুলো ভেদাভেদ করে চলতে পারবেন না।`,
      },
      {
        id: 'min-t6',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Civic Security vs Shirk',
        roleBn: 'নাগরিক নিরাপত্তা বনাম শিরক',
        messageEn: `Noor A. — The state is democratic and full Islamic rule cannot be enacted right now—I accept that reality, and everyone knows it. Yet just because the state does not run completely by Islam, are we supposed to abandon Islam and Iman in our personal lives too?!
Ensuring the civic rights, protection, and safety of people of other faiths is the duty of the state and society—there is zero disagreement on that.
However, protecting them as citizens and directly attending their Shirk festivals as a Muslim to offer religious greetings are NOT the same thing. There is no room in Islam to compromise core creed (Iman) for politics or votes. Instead of inviting them to Islam, we are congratulating them upon Shirk!`,
        messageBn: `Noor A. রাষ্ট্র গণতান্ত্রিক, ইসলাম এখণ কায়েম করা যাবে না। সেটা আমি মানি আর তা সবাই জানে। কিন্তু রাষ্ট্র সম্পূর্ণ ইসলাম অনুযায়ী চলছে না বলে ব্যক্তি পর্যায়ে কি আমরা ইসলাম আর ইমান ছেড়ে দিবো নাকি।\nঅন্য ধর্মাবলম্বীদের নাগরিক অধিকার, তাদের সুরক্ষা ও নিরাপত্তা নিশ্চিত করা রাষ্ট্রের এবং সমাজের দায়িত্ব, এতে কোনো দ্বিমত নেই।\nকিন্তু নাগরিক হিসেবে তাদের নিরাপত্তা দেওয়া আর মুসলিম হিসেবে তাদের শিরকি উৎসবে সরাসরি অংশ নিয়ে শুভেচ্ছা জানানো—দুটি এক বিষয় নয়। রাজনীতি বা ভোটের স্বার্থে ঈমানি বিশ্বাসে আপস করার কোনো সুযোগ ইসলামে নেই।\nতাদের কে আমরা ইসলামের প্রতি দাওয়াত দিবো, তা না করে তাদের কে উল্টো আমরা শিরকের প্রতি শুভেচ্ছা জানাচ্ছি।`,
      },
      {
        id: 'min-t7',
        side: 'question',
        speakerNameEn: 'Noor A.',
        speakerNameBn: 'Noor A.',
        roleEn: 'Pushback on Dawah Path',
        roleBn: 'দাওয়াতের পথ নিয়ে প্রশ্ন',
        messageEn: `Mohammad Jahid Hossen — Have you built that path for giving Islamic Dawah, or has anyone else built it?! There are so many Islamic organizations in the country—has anyone done it? They won’t, and nobody will let them either...`,
        messageBn: `Mohammad Jahid Hossen ইসলামের দাওয়াত দেওয়ার সেই পথ কি আপনি তৈরি করে দিয়েছেন বা কেউ কি দিয়েছে!\nদেশে এত ইসলামী সংগঠন কেউ কি করেছে।\nকরবে না এবং কাউকে করতেও দিবে না।।।`,
      },
      {
        id: 'min-t8',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Personal Accountability Before Allah',
        roleBn: 'আল্লাহর কাছে ব্যক্তিগত জবাবদিহিতা',
        messageEn: `Noor A. — Brother, how much Dawah is being done nationwide or what political parties do is a separate debate—they themselves will answer to Allah for their deeds. Yet if I refuse to call their wrong a wrong and instead support the same act, I myself will have to answer to Allah for it!
My core point is very simple: whatever the state’s political reality, personally refraining from participating in or endorsing Shirk as a Muslim is a matter of our Iman. Shirk does not become permissible depending on whether an organization or state succeeded or failed.
You are viewing it through a political lens; I am viewing it from personal responsibility of faith. “My party is doing it, so I too will back my party’s crooked deeds”—that can never be Islamic teaching or an Islamic ideal.`,
        messageBn: `Noor A. ভাই, দেশে দাওয়াত কে কতটুকু দিচ্ছে বা রাজনৈতিক দলগুলো কী করছে—সেটা ভিন্ন আলোচনা। সেটা তাদের নিজ নিজ বিষয়, সে বেপারে তারা আল্লাহর নিকট দায়ি থাকবে, আর আমি যদি তাদের দোষকে দোষ না বলে তাদের সাথে একই কাজকে সাপোর্ট করি তাহলে তার হিসাব আমাকে দিতে হবে ।\nআমার মূল কথা খুব সাধারণ: রাষ্ট্রের রাজনৈতিক বাস্তবতা যাই হোক, ব্যক্তিগতভাবে একজন মুসলিম হিসেবে শিরকে অংশ না নেওয়া বা সমর্থন না করা আমাদের ঈমানের বিষয়। সংগঠন বা রাষ্ট্র পারল কি পারল না, তার ওপর নির্ভর করে তো আর শিরক বৈধ হয়ে যায় না।\nআপনি আপনার রাজনৈতিক দৃষ্টিকোণ থেকে দেখছেন, আমি দেখছি ব্যক্তিগত ঈমানি দায়িত্বের জায়গা থেকে। দল করছে বলে আমিও করবো দলের উল্টা-পাল্টা কাজকে সাপোর্ট করবো, এটা ইসলামি শিক্ষা হতে পারে না, এটা ইসলামের আদর্শ হতে পারে না।`,
      },
      {
        id: 'min-t9',
        side: 'question',
        speakerNameEn: 'Noor A.',
        speakerNameBn: 'Noor A.',
        roleEn: 'Strategy Defense',
        roleBn: 'কৌশলের পক্ষে যুক্তি',
        messageEn: `Mohammad Jahid Hossen — Participation and endorsement are two different things. What you say about your Iman is fine, yet you only want YOUR own Iman to stay safe regardless of what happens to others! You haven’t participated at all in establishing Islam in the country. Not everyone thinks only of themselves—they look for opportunities to convey Dawah. It takes time, yet one day it will bear fruit, InshaAllah.`,
        messageBn: `Mohammad Jahid Hossen অংশগ্রহন এবং সমর্থন ২ টা ২ জিনিস।\nআপনার ঈমান এর কথা ঠিক আছে,আপনি চাচ্ছেন শুধু আপনার ঈমান ঠিক থাকুক,,অন্যের টা যা হচ্ছে হোক।\nআপনি দেশের ইসলাম কায়েম এ কোনো অংশগ্রহন ই করেন নাই।\nকিন্তু সবাই তো আর নিজের কথা চিন্তা করে না।\nতারা সুযোগ খুজে কিভাবে ইসলামি দাওয়াত দেওয়া যায়,,সুযোগ তৈরি করা যায়।\nএটা সময় সাপেক্ষ,তবে একদিন কাজে আসবে ইনশাআল্লাহ।`,
      },
      {
        id: 'min-t10',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Exposing Contradiction & Hijab Normalization',
        roleBn: 'দাওয়াত বনাম ফরজ নরমালাইজেশন',
        messageEn: `Noor A. — Brother, your earlier statement and your current claim don’t match at all!
You began with vote politics—“no party can do politics without going to Puja”—and now you claim they go there to give Islamic Dawah! If greeting at Puja mandaps, eating sweets, and asking for votes is called ‘Islamic Dawah,’ the very definition of Dawah changes.
And whom do you mean by ‘others are establishing Islam’? Expressing solidarity with Shirk rituals can never be a Prophetic method of Dawah. Warning a fellow Muslim against error and urging abstention from Shirk IS Dawah—that is what I have been explaining all along.
Moreover, instead of giving Dawah, they are normalizing obligatory Islamic laws like Hijab (Pardah)—turning Islam into a watered-down ‘moderate’ version, harming Islam, and creating confusion among ordinary Muslims.`,
        messageBn: `Noor A. ভাই, আপনার আগের কথা আর বর্তমান কথার মধ্যে কোনো মিল নেই।\nআপনি শুরু করেছিলেন ভোটের রাজনীতি নিয়ে—'পূজায় না গিয়ে কোন দল রাজনীতি করতে পারবে না' আর এখন বলছেন উনারা নাকি সেখানে ইসলামের দাওয়াত দিতে যান! পূজামণ্ডপে গিয়ে শুভেচ্ছা জানানো, মিষ্টি খাওয়া আর ভোট চাওয়াকে যদি আপনি 'ইসলামের দাওয়াত' বলেন, তবে দাওয়াতের সংজ্ঞাই বদলে যায়।\nআর আপনি বলছেন অন্যরা ইসলাম কায়েম করছে আর আমি শুধু নিজের কথা ভাবছি? 'অন্যরা ইসলাম কায়েম করছে' বলতে আপনি কাদের বোঝাচ্ছেন? ইসলামের দাওয়াত দিতে গিয়ে তাদের শিরকি কাজে একাত্মতা প্রকাশ করা বা শুভেচ্ছা জানানো কখনো ইসলামের দাওয়াতের পদ্ধতি হতে পারে না।\nভাই, একজন মুসলিমকে ভুলের ব্যাপারে সতর্ক করা এবং শিরক থেকে বিরত থাকার কথা বলা—এটাও তো দীনের দাওয়াত। আমি এতক্ষণ ধরে আপনাকে সে কথাই বোঝানোর চেষ্টা করছি।\nরাজনীতি আর দাওয়াতকে গুলিয়ে ফেলে শিরকি কাজে অংশগ্রহণকে 'কৌশল' বলে জায়েজ করার সুযোগ ইসলামে নেই। আপনি আপনার অবস্থানে থাকুন, আমি সত্যটুকু জানিয়ে রাখলাম। আল্লাহ আমাদের সবাইকে সহিহ বুঝ দান করুন।\nআর তারা ইসলামের দাওয়াতের পরিবর্তে ইসলামের বিভিন্ন আইন কানুন যেগুলো ফরজ বিধান সেগুলোকে নরমালাইজ করছে, পর্দার মতো বিধানকে নরমালাইজ করছে এগুলো কখনো ইসলামের দাওয়াত হতে পারে না বরং এগুলোর মাধ্যমে , ইসলামকে মডারেট বানাচ্ছে, ইসলাম এর ক্ষতি হচ্ছে। যারা সাধারন মুসলিম আছে তাদের মন্ধে দ্বিধা-দন্দ তৈরি হচ্ছে।`,
      },
      {
        id: 'min-t11',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Follow-up Note on Greed for Power',
        roleBn: 'ক্ষমতার লোভ প্রসঙ্গে মন্তব্য',
        messageEn: `Noor A. — Personal attacks or ridicule are never arguments, brother. At the end of the day you yourself admitted the real motive—“let them come to power first!” Compromising Deen out of greed for power is the exact root problem I have been pointing out from the beginning. My sole aim was reminding of Shariah’s limits, not blaming anyone. May Allah grant us understanding; stay well.`,
        messageBn: `Noor A. ব্যক্তিগত আক্রমণ বা তাচ্ছিল্য কোনো যুক্তি হতে পারে না ভাই। দিনশেষে আসল কথাটা আপনি নিজেই স্বীকার করে নিলেন—'ক্ষমতায় আসুক!' এই ক্ষমতার লোভে দীনের সাথে আপস করাই যে মূল সমস্যা, শুরু থেকেই আমি সে কথা বলছিলাম।\nকাউকে দোষারোপ করার জন্য নয়, শুধু শরীয়তের বিধান ও ঈমানের সীমারেখা স্মরণ করিয়ে দেওয়াটাই আমার উদ্দেশ্য ছিল। মানা না মানা আপনার বিষয়। আল্লাহ আমাদের সবাইকে বোঝার তৌফিক দিন, ভালো থাকবেন।`,
      },
      {
        id: 'min-t12',
        side: 'question',
        speakerNameEn: 'Noor A.',
        speakerNameBn: 'Noor A.',
        roleEn: 'Final Question',
        roleBn: 'চূড়ান্ত প্রশ্ন',
        messageEn: `Mohammad Jahid Hossen — Then who will build the path?\nShould we just sit idle counting days for Imam Mahdi?`,
        messageBn: `Mohammad Jahid Hossen তাহলে পথ তৈরি করবে কে?\nইমাম মাহদীরর জন্য বসে বসে দিন গনবো,?`,
      },
      {
        id: 'min-t13',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Closing Prophetic Roadmap & Brotherhood',
        roleBn: 'সমাপনী নবীসুলভ দাওয়াত রোডম্যাপ ও ভ্রাতৃত্ব',
        messageEn: `Noor A. — The foundation of building the path starts with personal rectification and one’s own family, brother—Allah’s command: “Save yourselves and your families from the Fire of Hell.” If we break the boundaries of our own Iman while trying to build a path, goodness will never come through it. Rectifying personal life first, then family, then neighbors, society, and region—that is the Prophetic method of Dawah. Sacrificing principles at the top out of greed for power never builds a lasting path.\n\nBrother, talking with you this long showed me that you truly care about Islam and wish to see Islam prevail. There is no need to sit idle waiting for Imam Mahdi; our duty is starting effort from our own stations right today. Before big political equations, let us shape our personal lives fully upon the Sunnah, bring our families and children onto Islam, and illuminate our neighbors, society, and country with the beauty of Deen. Grassroots transformation will one day pave the road to true victory, InshaAllah. Please forgive me if any word hurt you. May Allah bless us all with right understanding and authentic practice.`,
        messageBn: `Noor A. পথ তৈরির ভিত্তি শুরু হয় ব্যক্তিগত সংশোধন ও নিজের পরিবার থেকে ভাই—আল্লাহর হুকুম: 'তোমরা নিজেদের এবং পরিবারকে জাহান্নামের আগুন থেকে বাঁচাও'।\nপথ তৈরি করতে গিয়ে যদি নিজের ঈমানের সীমানাই ভেঙে ফেলি, তবে সেই পথ দিয়ে কল্যাণ আসবে না। আগে ব্যক্তিজীবন ঠিক করা, পরিবার ঠিক করা, তারপর প্রতিবেশী, সমাজ ও অঞ্চলকে দীনের পথে ডাকা—এটাই রসুলুল্লাহ (ﷺ)-এর দেখানো দাওয়াতের পদ্ধতি। উপর থেকে ক্ষমতার লোভে নীতি বিসর্জন দিয়ে কখনো টেকসই পথ তৈরি হয় না।\nভাই, আমার দিক থেকে বক্তব্য স্পষ্ট। আল্লাহ আমাদের সবাইকে সহিহভাবে নিজের দায়িত্ব পালন করার তাওফিক দিন।\n\nভাই, আপনার সাথে এতক্ষণ কথা বলে এটা বুঝলাম যে আপনি ইসলামের প্রতি আন্তরিক এবং ইসলামকে বিজয়ী দেখতে চান।\nপথ তৈরি করতে ইমাম মাহদীর জন্য নিষ্ক্রিয় বসে থাকার প্রয়োজন নেই; আমাদের কাজ হলো নিজেদের জায়গা থেকে মেহনত শুরু করা। আসুন, আমরা বড় বড় রাজনৈতিক সমীকরণে যাওয়ার আগে আজ থেকেই নিজের ব্যক্তিগত জীবনকে পূর্ণাঙ্গভাবে সুন্নাহ অনুযায়ী গড়ি, নিজের পরিবার ও সন্তানদের ইসলামের পথে আনি, এরপর প্রতিবেশী, সমাজ ও দেশকে দীনের সুন্দর শিক্ষায় আলোকিত করি। তৃণমূলের এই পরিবর্তনই একসময় প্রকৃত বিজয়ের পথ তৈরি করবে, ইনশাআল্লাহ।\nযদি কোনো কথায় কষ্ট পেয়ে থাকেন তবে মাফ করবেন। আল্লাহ আমাদের সবাইকে সঠিক বুঝ ও সহিহ আমল করার তৌফিক দান করুন।`,
        referenceEn: 'Surah at-Tahrim 66:6 · Prophetic Grassroots Reform Sequence',
        referenceBn: 'সূরা তাহরিম ৬৬:৬ · নবীসুলভ তৃণমূল দাওয়াতের ক্রমধারা',
      },
    ],
    sourceNotes: [
      {
        id: 'ideological-politics-vs-showoff',
        badgeEn: 'Full Essay & Author Highlight',
        badgeBn: 'পূর্ণাঙ্গ প্রবন্ধ ও লেখকের নোট',
        titleEn: 'Ideological Politics vs Performative Culture: Where Is Our Destination?',
        titleBn: 'আদর্শিক রাজনীতি বনাম লোকদেখানো সংস্কৃতি: আমাদের গন্তব্য কোথায়?',
        authorNoteEn: 'Mohammad Jahid Hossen · 24 Feb 2026',
        authorNoteBn: 'Mohammad Jahid Hossen · ২৪ ফেব্রুয়ারি ২০২৬',
        bodyEn: `Seeing the recent activities of a particular political party, I cannot refrain from writing a few words. Every step of those who claim to be an 'Islamic party' ought to be measured by the Quran and Sunnah. Yet what do we see in reality?

Placing flowers at the Shaheed Minar or standing silently before a monument to show reverence is not a recognized act of worship in Islam; rather, scholars classify it as an innovation (Bid'ah) or imitated foreign custom. According to Islamic law, making Dua for the forgiveness of the deceased, giving charity (Sadaqah), or visiting graves is the Sunnah-compliant way.

Now the questions are—
1. Out of fear of public embarrassment or 'tagging politics,' shall we alter Allah’s rulings?
2. Trying to please secularists or so-called progressives, shall we cast our religious identity into ambiguity?

The Messenger of Allah (ﷺ) said:
"Whoever seeks the displeasure of Allah by pleasing people, Allah becomes displeased with him and causes the people to become displeased with him as well." (Tirmidhi: 2414)

If an Islamic party itself deviates from Islam’s core, ordinary Muslims will naturally fall into confusion. Sacrificing fundamental pillars of Deen merely to sustain politics is never acceptable. Are we doing politics to please Allah, or people? True honor for the language martyrs lies not in placing flowers on monuments, but in Dua and Isale Sawab. No victory achieved by sacrificing principle is ever a true victory.

----------------------------------
Author’s Highlight Comment:
"Pleasing people’s whims is not Islam. Whether I sacrifice my ideals for human applause or obey Allah’s command—now is the time to choose.
The Messenger of Allah (ﷺ) said: 'Whoever seeks Allah’s pleasure even if people are displeased, Allah suffices him against people’s harm. And whoever displeases Allah to seek people’s pleasure, Allah leaves him to the people.' (Tirmidhi: 2414)
Therefore, if out of fear of 'tags' or criticism we mix Islamic principles with secularism, does our devotion remain for Allah? A believer’s duty is standing firm on truth. Whether society labels me 'extremist' or anything else matters nothing so long as my Allah is pleased with me. At day’s end, our accountability is not to creation, but to the Creator."`,
        bodyBn: `সম্প্রতি একটি বিশেষ রাজনৈতিক দলের কর্মকাণ্ড দেখে কিছু কথা না লিখে পারছি না। যারা নিজেদের 'ইসলামী দল' হিসেবে দাবি করেন, তাদের প্রতিটি পদক্ষেপ হওয়া উচিত ছিল কুরআন ও সুন্নাহর মানদণ্ডে। কিন্তু বাস্তবে আমরা কী দেখছি?

শহীদ মিনারে ফুল দেওয়া বা স্তম্ভের সামনে দাঁড়িয়ে শ্রদ্ধা জানানো ইসলামের দৃষ্টিতে কোনো স্বীকৃত ইবাদত নয়, বরং আলেমগণ একে 'বিদআত' বা বিজাতীয় সংস্কৃতি হিসেবে গণ্য করেছেন। ইসলামের বিধান অনুযায়ী, মৃতদের আত্মার মাগফিরাতের জন্য দোয়া করা, সদকা করা বা কবর জিয়ারত করাই হলো সুন্নাহসম্মত পদ্ধতি।

এখন প্রশ্ন হলো— 
১. লোকলজ্জা বা 'ট্যাগিং পলিটিক্স'-এর ভয়ে কি আমরা আল্লাহর বিধানকে পরিবর্তন করে ফেলব? 
২. সেকুলার বা তথাকথিত প্রগতিশীলদের খুশি করতে গিয়ে কি আমরা আমাদের ধর্মীয় পরিচয়কে ধোঁয়াশায় ফেলে দেব?

রাসূলুল্লাহ (সা.) ইরশাদ করেছেন:
"যে ব্যক্তি মানুষকে খুশি করার মাধ্যমে আল্লাহর অসন্তুষ্টি তালাশ করে, আল্লাহ তার ওপর রাগান্বিত হন এবং মানুষকেও তার ওপর রাগান্বিত করে দেন।" (তিরমিযী: ২৪১৪)

যদি একটি ইসলামী দলই ইসলামের মূল চ্যুতি ঘটায়, তবে সাধারণ মুসলমানরা তো দ্বিধাদ্বন্দ্বে পড়বেই। রাজনীতি টিকিয়ে রাখার জন্য দ্বীনের মৌলিক স্তম্ভগুলোকে বিসর্জন দেওয়া কখনোই কাম্য নয়। আমরা কি আল্লাহকে খুশি করার জন্য রাজনীতি করছি, নাকি মানুষকে?
স্মৃতিস্তম্ভে ফুল দিয়ে নয়, বরং ভাষা শহীদদের জন্য দোয়া ও ইসালে সওয়াবের মাধ্যমে প্রকৃত সম্মান প্রদর্শন করা সম্ভব। আদর্শ বিসর্জন দিয়ে কোনো জয়ই প্রকৃত জয় নয়।

----------------------------------
লেখকের হাইলাইট মন্তব্য:
"মানুষের মন জুগিয়ে চলার নাম ইসলাম নয়।
আমি কি মানুষের প্রশংসার জন্য নিজের আদর্শ বিসর্জন দেব, নাকি আল্লাহর বিধান মেনে চলব—তা বেছে নেওয়ার সময় এখনই।
রাসূলুল্লাহ (সা.) ইরশাদ করেছেন:
'যে ব্যক্তি মানুষকে অসন্তুষ্ট করে আল্লাহর সন্তুষ্টি খোঁজে, আল্লাহ তার জন্য মানুষের কষ্টের বিপরীতে যথেষ্ট হয়ে যান। আর যে ব্যক্তি আল্লাহকে অসন্তুষ্ট করে মানুষের সন্তুষ্টি খোঁজে, আল্লাহ তাকে মানুষের হাতেই সোপর্দ করে দেন।' (তিরমিজি: ২৪১৪)
সুতরাং, মানুষ 'ট্যাগ' করবে বা সমালোচনা করবে—এই ভয়ে যদি আমরা ইসলামের নীতিকে সেকুলারিজমের সাথে গুলিয়ে ফেলি, তবে আমার ইবাদত কি আর আল্লাহর জন্য রইল? মুমিনের কাজ হলো সত্যের ওপর অবিচল থাকা। সমাজ আমাকে 'চরমপন্থী' বলল নাকি 'সুবিধাবাদী' বলল, তাতে কিছু যায় আসে না, যদি আমার আল্লাহ আমার ওপর সন্তুষ্ট থাকেন। দিনশেষে আমাদের জবাবদিহিতা সৃষ্টির কাছে নয়, স্রষ্টার কাছে।"`,
      },
    ],
  },
  {
    id: 9,
    titleEn: 'Western Technology, Muslim Scientific Pioneers & Unsung Educational Patrons',
    titleBn: 'পশ্চিমা প্রযুক্তি নির্ভরতা বনাম মুসলিম মনীষীদের বিজ্ঞান অবদান ও ঐতিহাসিক কৃতজ্ঞতা',
    excerptEn:
      'Answering jibes about using modern tech, spotlighting Al-Khwarizmi, Al-Jazari & Ibn al-Haytham, calling for Muslim dialogue, and honoring Nawab Sir Salimullah...',
    excerptBn:
      'আধুনিক প্রযুক্তি ব্যবহার নিয়ে কটাক্ষের জবাবে মুসলিম বিজ্ঞানীদের অবদান, মুসলিম দেশগুলোর মধ্যে সংলাপের আহ্বান এবং নবাব স্যার সলিমুল্লাহর ঐতিহাসিক দান স্মরণ...',
    contentEn:
      'Modern computing, optics, robotics, and medicine did not emerge from a civilizational vacuum—Muslim pioneers such as Al-Khwarizmi (Algorithms and Algebra), Ismail al-Jazari (automata, gears, and foundational robotics), Ibn al-Haytham (Camera Obscura and modern optical theory), and Ibn Sina & Jabir ibn Hayyan (medicine and chemistry) laid indispensable stones. Meanwhile, true ethical maturity demands two further commitments: resolving disputes between Muslim-majority nations (such as border tensions between Afghanistan and Pakistan) through dignified scholarly dialogue rather than bloodshed, and preserving grateful historical memory for local educational benefactors like Nawab Sir Salimullah, whose endowment of 600 acres enabled the establishment of the University of Dhaka, Dhaka Medical College, and BUET.',
    contentBn:
      'আজকের কম্পিউটার, স্মার্টফোন, অ্যালগরিদম, রোবোটিক্স ও চিকিৎসাশাস্ত্র কেবল কোনো এক অঞ্চলের একচেটিয়া সৃষ্টি নয়—এর মৌলিক ভিত্তি স্থাপন করেছেন মুসলিম মনীষীগণ। আল-খোয়ারিজমির ‘অ্যালগরিদম’ ও বীজগণিত ছাড়া আধুনিক কম্পিউটার বা AI কল্পনা করা অসম্ভব; ইসমাইল আল-জাজারি প্রথম স্বয়ংক্রিয় যন্ত্র ও গিয়ার মেকানিজমের পথ দেখিয়েছেন; ইবনে আল-হাইসামের ‘ক্যামেরা অবস্কুরা’ আধুনিক স্মার্টফোন লেন্সের ভিত্তি; আর ইবনে সিনা ও জাবির ইবনে হাইয়ান আধুনিক সার্জারি ও রসায়নের স্থপতি। পাশাপাশি উম্মাহর দায়িত্বশীলতার দুটি বড় দিক হলো: প্রতিবেশী মুসলিম দেশগুলোর সীমান্ত সংঘাতে যুদ্ধ নয় বরং আলেম-রাজনীতিবিদদের মাধ্যমে শান্তিপূর্ণ সংলাপের আহ্বান জানানো, এবং দেশের শিক্ষা বিস্তারে নবাব স্যার সলিমুল্লাহর দানকৃত ৬০০ একর জমির ওপর ঢাকা বিশ্ববিদ্যালয়, ঢাকা মেডিকেল কলেজ ও বুয়েট গড়ে ওঠার প্রামাণ্য ইতিহাস কৃতজ্ঞতার সাথে তুলে ধরা।',
    keyPointsEn: [
      'Al-Khwarizmi (Algorithms), Al-Jazari (Robotics/Gears), Ibn al-Haytham (Camera/Optics), Ibn Sina & Jabir (Medicine/Chemistry).',
      'Advocate peaceful dialogue over bloodshed between Muslim-majority neighbors (e.g., Afghanistan–Pakistan border tensions).',
      'Remember verified local heritage: Nawab Sir Salimullah’s 600-acre endowment behind Dhaka University, DMCH, and BUET.',
    ],
    keyPointsBn: [
      'আল-খোয়ারিজমি (অ্যালগরিদম/AI), ইসমাইল আল-জাজারি (রোবোটিক্স), ইবনে আল-হাইসাম (লেন্স/ক্যামেরা), ইবনে সিনা ও জাবির ইবনে হাইয়ান।',
      'দুই মুসলিম দেশের সীমান্ত সংঘাতে কোনো এক পক্ষে উসকানি নয়—উভয় পক্ষের মাঝে শান্তিপূর্ণ সংলাপ ও ভ্রাতৃত্বের আহ্বান।',
      'ইতিহাসের নির্মোহ কৃতজ্ঞতা: নবাব স্যার সলিমুল্লাহর দানকৃত ৬০০ একর জমিতে ঢাকা বিশ্ববিদ্যালয়, ঢামেক ও বুয়েট প্রতিষ্ঠা।',
    ],
    category: 'Social Customs',
    categoryBn: 'সামাজিক প্রথা ও আমল',
    scholar: 'Dr. Abdullah Jahangir (rh.), Shaykh Ahmadullah & Mufti Arif Bin Habib',
    scholarBn: 'ড. আবদুল্লাহ জাহাঙ্গীর (রহ.), শায়খ আহমাদুল্লাহ ও মুফতি আরিফ বিন হাবিব',
    references: 17,
    complexity: 'beginner',
    date: '1447 Rajab',
    dateBn: '১৪৪৭ রজব',
    timeframe: 'month',
    views: 3790,
    verdictType: 'ijma',
    boyans: [
      {
        id: 'sci-1',
        scholarNameEn: 'Dr. Abdullah Jahangir (rh.)',
        scholarNameBn: 'ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.)',
        scholarTitleEn: 'Islamic History & Ethics',
        scholarTitleBn: 'ইসলামের ইতিহাস ও সভ্যতা',
        quoteEn: 'Beneficial science is humanity’s shared trust; Muslims pioneered algebra, optics, and experimental science for centuries.',
        quoteBn: 'উপকারী বিজ্ঞান মানবজাতির যৌথ আমানত; শতাব্দীর পর শতাব্দী মুসলিম বিজ্ঞানীরাই গণিত, আলোকবিজ্ঞান ও চিকিৎসায় নেতৃত্ব দিয়েছেন।',
        explanationEn: 'Reminds youth to reclaim confidence in Islamic intellectual heritage rather than suffering inferiority complexes.',
        explanationBn: 'হীনম্মন্যতা ঝেড়ে মুসলিম মনীষীদের বিজ্ঞান ও গবেষণার সোনালি ঐতিহ্য স্মরণ করে নতুন করে জ্ঞানচর্চায় এগিয়ে আসার আহ্বান জানান।',
        duration: '০৪:৫০',
        verdictTagEn: 'Muslim Pioneers',
        verdictTagBn: 'মনীষীদের অবদান',
        accentClass: 'from-emerald-950 via-teal-900 to-slate-900',
        youtubeSearchQuery: 'ড. আবদুল্লাহ জাহাঙ্গীর মুসলিম বিজ্ঞানীদের অবদান',
      },
      {
        id: 'sci-2',
        scholarNameEn: 'Shaykh Ahmadullah',
        scholarNameBn: 'শায়খ আহমাদুল্লাহ',
        scholarTitleEn: 'Digital Wisdom & Gratitude',
        scholarTitleBn: 'ডিজিটাল ব্যবহার ও কৃতজ্ঞতা',
        quoteEn: 'Use modern technology responsibly as a tool for Dawah, and honor every benefactor whose charity built institutions.',
        quoteBn: 'আধুনিক প্রযুক্তিকে দ্বীনের দাওয়াতে কাজে লাগান এবং সমাজের প্রকৃত উপকারী মনীষীদের অবদান কৃতজ্ঞতার সাথে স্মরণ করুন।',
        explanationEn: 'Emphasizes using digital platforms ethically for truth, while remembering charitable ancestors who endowed land for schools and hospitals.',
        explanationBn: 'যেভাবে পূর্বসূরিরা শিক্ষাপ্রতিষ্ঠানের জন্য জমি ওয়াকফ করেছেন, আমাদেরও নতুন প্রজন্মকে তাঁদের প্রতি কৃতজ্ঞ হতে শেখাতে হবে।',
        duration: '০৩:৪৮',
        verdictTagEn: 'Grateful Heritage',
        verdictTagBn: 'কৃতজ্ঞ ইতিহাস',
        accentClass: 'from-teal-950 via-emerald-900 to-stone-900',
        youtubeSearchQuery: 'শায়খ আহমাদুল্লাহ সোশ্যাল মিডিয়া ইসলামিক ব্যবহার',
      },
      {
        id: 'sci-3',
        scholarNameEn: 'Dr. Enayetullah Abbasi',
        scholarNameBn: 'ড. এনায়েত উল্লাহ আব্বাসী',
        scholarTitleEn: 'Ummah Brotherhood',
        scholarTitleBn: 'উম্মাহর সংহতি',
        quoteEn: 'Conflict between neighboring Muslim nations serves only outside interests; scholars must mediate toward peace.',
        quoteBn: 'প্রতিবেশী মুসলিম দেশগুলোর সংঘাত কেবল শত্রুর লাভ আনে; আলেমদের উচিত উভয়পক্ষকে সংলাপ ও ভ্রাতৃত্বে ফিরিয়ে আনা।',
        explanationEn: 'Calls for wisdom, patience, and diplomatic restraint whenever border friction emerges between Muslim lands.',
        explanationBn: 'মুসলিম দেশগুলোর মাঝে সীমান্ত উত্তেজনা বা যুদ্ধের বদলে পারস্পরিক শ্রদ্ধা ও আলোচনার মাধ্যমে সমাধানের পথকে অগ্রাধিকার দেন।',
        duration: '০৪:১৫',
        verdictTagEn: 'Peaceful Dialogue',
        verdictTagBn: 'সংলাপের আহ্বান',
        accentClass: 'from-slate-900 via-emerald-950 to-amber-950',
        youtubeSearchQuery: 'ড. এনায়েত উল্লাহ আব্বাসী মুসলিম ঐক্য ও শান্তি',
      },
      {
        id: 'sci-4',
        scholarNameEn: 'Mufti Arif Bin Habib',
        scholarNameBn: 'মুফতি আরিফ বিন হাবিব',
        scholarTitleEn: 'Seeking Knowledge & Tools',
        scholarTitleBn: 'জ্ঞানচর্চা ও প্রযুক্তি',
        quoteEn: '“Wisdom is the lost property of the believer”—adopt valid tools while anchoring morals in revelation.',
        quoteBn: 'প্রযুক্তিগত উপকরণ মুমিনের হারানো সম্পদ—নৈতিকতা ওহীর আলোকে রেখে বৈধ সব মাধ্যম কল্যাণে ব্যবহার করুন।',
        explanationEn: 'Encourages students to excel in science, engineering, and ethics simultaneously without ideological inferiority.',
        explanationBn: 'বিজ্ঞান ও প্রযুক্তিতে দক্ষতা অর্জনের পাশাপাশি ঈমান ও চরিত্র রক্ষার সুষম সমন্বয়ের কথা বলেন।',
        duration: '০৩:৫৮',
        verdictTagEn: 'Hikmah & Science',
        verdictTagBn: 'প্রজ্ঞা ও বিজ্ঞান',
        accentClass: 'from-emerald-950 via-emerald-800 to-teal-900',
        youtubeSearchQuery: 'মুফতি আরিফ বিন হাবিব বিজ্ঞান ও ইসলাম',
      },
    ],
    debateThreadTitleEn: 'Full Verbatim Debate: Border Peace Dialogue & “Using American Technology” Rebuttal',
    debateThreadTitleBn: 'হুবহু পূর্ণাঙ্গ তর্ক-বিতর্ক: আফগান-পাকিস্তান সীমান্ত সংলাপ এবং “আমেরিকার প্রযুক্তি ব্যবহার” খোঁচার জবাব',
    debateThreadSubtitleEn: 'Complete unabridged exchange between Belal H., Shahinul H. (শহিদুল হা.), and Mohammad Jahid Hossen.',
    debateThreadSubtitleBn: 'Belal H., শহিদুল হা. এবং Mohammad Jahid Hossen-এর মধ্যকার সম্পূর্ণ অখণ্ড কমেন্ট বিতর্ক।',
    debateThread: [
      {
        id: 'sci-t1',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Opening Post Context',
        roleBn: 'মূল পোস্ট প্রেক্ষাপট',
        messageEn: `Defeating subservient agents of foreign hegemony, followers of truth (Haqq) will prevail, Insha-Allah.\n(Comments — Nurunnodi M. & Jahidul I.: "InshaAllah")`,
        messageBn: `বৈদেশিক আধিপত্যবাদী শক্তির অনুসারীদের পরাজিত করে, হক পন্থিদের জয় হবে ইনশা-আল্লাহ।\n(কমেন্টে — Nurunnodi M. ও Jahidul I.: "ইনশাআল্লাহ")`,
      },
      {
        id: 'sci-t2',
        side: 'question',
        speakerNameEn: 'Belal H.',
        speakerNameBn: 'Belal H.',
        roleEn: 'Political Objection',
        roleBn: 'প্রথম আপত্তি',
        messageEn: `Your party supported them though!`,
        messageBn: `তোমার দল তো তাদেরকে সমর্থন দিয়েছে`,
      },
      {
        id: 'sci-t3',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Clarification on Border Peace',
        roleBn: 'সীমান্ত সংঘাতে সংলাপের আহ্বান',
        messageEn: `Belal H. — In the ongoing border conflict between Afghanistan and Pakistan, Charmonai (Islami Andolan Bangladesh) did not back one side directly; instead, they called on both Muslim countries to show restraint and resolve disputes through dialogue [1]. Pir Saheb Charmonai emphasized brotherly ties between both nations and urged an end to border clashes [1].

Key Points:
• Call for Dialogue: Charmonai Pir urged scholars (Ulama) and politicians of both countries to step forward to end the conflict [1].
• Concern: He described armed clashes between two neighboring Muslim countries as deeply negative [1].
• Historical Brotherhood: Recalling Pakistan’s history of sheltering Afghans, Charmonai Pir advised peaceful coexistence on both sides [1].`,
        messageBn: `Belal H. আফগানিস্তান ও পাকিস্তানের চলমান সীমান্ত সংঘাতে চরমোনাই (ইসলামী আন্দোলন বাংলাদেশ) কোনো এক পক্ষকে সরাসরি সমর্থন না দিয়ে উভয় মুসলিম দেশকে সহনশীল হয়ে আলোচনার মাধ্যমে বিরোধ সমাধানের আহ্বান জানিয়েছে [১]। পীর সাহেব চরমোনাই উভয় দেশের মধ্যে ভ্রাতৃত্বপূর্ণ সম্পর্কের ওপর জোর দিয়ে সীমান্ত সংঘাতের অবসান চেয়েছেন [১]।
মূল বিষয়সমূহ:
সংলাপের আহ্বান: চরমোনাই পীর উভয় দেশের উলামায়ে কেরাম ও রাজনীতিবিদদের সংঘাত নিরসনে এগিয়ে আসার আহ্বান জানিয়েছেন [১]।
উদ্বেগ: প্রতিবেশী দুই মুসলিম দেশের মধ্যে সংঘর্ষকে তিনি নেতিবাচক হিসেবে উল্লেখ করেছেন [১]।
চরমোনাই পীর ঐতিহাসিক সম্পর্কের আলোকে আফগানদের পাকিস্তানের আশ্রয় গ্রহণের বিষয়টিকে স্মরণে রেখে উভয়পক্ষকে শান্তিপূর্ণ সহাবস্থানের পরামর্শ দিয়েছেন [১]।`,
      },
      {
        id: 'sci-t4',
        side: 'question',
        speakerNameEn: 'Shahidul H.',
        speakerNameBn: 'শহিদুল হা.',
        roleEn: '“American Tech” Jibe',
        roleBn: 'প্রযুক্তি নিয়ে কটাক্ষ',
        messageEn: `The technology you are using to campaign right now is also America’s invention! Just look at Afghanistan and Iraq to see the consequence of poking holes in the very plate you eat from.`,
        messageBn: `আপনি যে টেকনোলজি ব্যবহার করে প্রচার করতেছেন এটাও আমেরিকার আবিষ্কার। যে থালিতে খাচ্ছেন সেখানে ফুটা করলে কেমন পরিনতি হবে আফগানিস্তান ইরাকের দিকে তাকালেই বুঝবেন`,
      },
      {
        id: 'sci-t5',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Full Historical & Scientific Rebuttal',
        roleBn: 'পূর্ণাঙ্গ ঐতিহাসিক ও বিজ্ঞানভিত্তিক জবাব',
        messageEn: `Shahidul H. — The manner in which America fled Afghan soil can be summed up in one phrase: ‘the fall of technological arrogance.’
Even with the world’s strongest military, drones, and satellites, they failed to break the Afghans’ resolve over 20 long years. Their departure on planes in the dead of night proves that no nation can be bought or conquered by modern weaponry alone.

And those who boast about modern technology ought to remember—the foundation of today’s digital world was NOT laid by any Western country, rather by Muslim pioneers:
• Algorithms & Algebra: What you call an ‘Algorithm’ comes directly from the name of Muslim mathematician Al-Khwarizmi. Without him, today’s computers or Artificial Intelligence (AI) could not even be imagined.
• Robotics & Sensors: History’s first programmable automata—the father of robotics—was Ismail al-Jazari. He introduced the foundational gear systems behind modern sensor mechanics.
• Camera & Lenses: Modern smartphone cameras rest on Ibn al-Haytham’s ‘Camera Obscura.’
• Medicine & Chemistry: When Ibn Sina and Jabir ibn Hayyan pioneered modern chemistry and surgery, Europe was still plunged in the Dark Ages.`,
        messageBn: `শহিদুল হা.
আমেরিকা যেভাবে আফগানিস্তানের মাটি থেকে পালিয়েছে, সেটাকে এক কথায় 'প্রযুক্তির অহংকারের পতন' বলা যায়।
বিশ্বের সবচেয়ে শক্তিশালী সেনাবাহিনী, ড্রোন আর স্যাটেলাইট নিয়েও তারা দীর্ঘ ২০ বছরে আফগানদের মনোবল ভাঙতে পারেনি। শেষে রাতের অন্ধকারে বিমানে করে তাদের এই পলায়ন প্রমাণ করে যে, কেবল আধুনিক অস্ত্র দিয়ে কোনো জাতিকে কেনা বা জয় করা সম্ভব নয়।
আর যারা বর্তমানের প্রযুক্তির দোহাই দেন, তাদের মনে রাখা উচিত—আজকের এই ডিজিটাল দুনিয়ার ভিত্তি কিন্তু কোনো পশ্চিমা দেশ দেয়নি, বরং তা দিয়েছেন মুসলিম মণীষীগণ।
অ্যালগরিদম ও বীজগণিত:
আপনি যাকে 'অ্যালগরিদম' বলছেন, সেটি সরাসরি মুসলিম গণিতবিদ আল-খোয়ারিজমি (Al-Khwarizmi)-এর নাম থেকে এসেছে। তাকে ছাড়া আজকের কম্পিউটার বা কৃত্রিম বুদ্ধিমত্তা (AI) কল্পনাও করা যেত না।
রোবোটিক্স ও সেন্সর:
ইতিহাসের প্রথম স্বয়ংক্রিয় যন্ত্র বা রোবটের জনক ছিলেন ইসমাইল আল-জাজারি। আজকের সেন্সর প্রযুক্তির যে মূল মেকানিজম বা গিয়ার সিস্টেম, তার প্রাথমিক ধারণা তিনিই দিয়েছিলেন।
ক্যামেরা ও লেন্স:
আধুনিক স্মার্টফোনের ক্যামেরার ভিত্তি হলো ইবনে আল-হাইসামের 'ক্যামেরা অবস্কুরা'।
চিকিৎসা ও রসায়ন:
ইবনে সিনা বা জাবির ইবনে হাইয়ানরা যখন আধুনিক রসায়ন আর সার্জারি আবিষ্কার করেছিলেন, ইউরোপ তখন অন্ধকার যুগে ডুবে ছিল।`,
        referenceEn: 'History of Science (Al-Khwarizmi, Al-Jazari, Ibn al-Haytham, Ibn Sina, Jabir ibn Hayyan)',
        referenceBn: 'বিজ্ঞানের ইতিহাস (আল-খোয়ারিজমি, ইসমাইল আল-জাজারি, ইবনে আল-হাইসাম, ইবনে সিনা ও জাবির ইবনে হাইয়ান)',
      },
    ],
    sourceNotes: [
      {
        id: 'nawab-salimullah-600-acres-full',
        badgeEn: 'Collected Historical Post',
        badgeBn: 'সংগৃহীত ঐতিহাসিক নোট (হুবহু পাঠ)',
        titleEn: 'Nawab Sir Salimullah’s 600-Acre Endowment Behind Dhaka University, DMCH & BUET',
        titleBn: 'নবাব স্যার সলিমুল্লাহর দানকৃত ৬০০ একর জমিতে ঢাকা বিশ্ববিদ্যালয়, ঢামেক ও বুয়েট প্রতিষ্ঠা প্রসঙ্গ',
        authorNoteEn: 'Collected Note · Preserved in Full',
        authorNoteBn: 'সংগৃহীত নোট · সম্পূর্ণ পাঠ',
        warningBannerEn: 'Editorial Note: Nawab Sir Salimullah’s historic patronage and land endowment for higher education in Dhaka are documented historical facts; specific verbal quotes attributed in popular posts should additionally be cross-checked with archival records when cited academically.',
        warningBannerBn: 'সম্পাদকীয় নোট: ঢাকা বিশ্ববিদ্যালয় ও উচ্চশিক্ষা বিস্তারে নবাব স্যার সলিমুল্লাহর ঐতিহাসিক পৃষ্ঠপোষকতা ও জমি ওয়াকফ প্রামাণ্য সত্য; আর প্রচলিত পোস্টে উল্লিখিত সুনির্দিষ্ট মৌখিক উদ্ধৃতিগুলো একাডেমিক রেফারেন্সে ব্যবহারের পূর্বে মূল আর্কাইভ দলীল মিলিয়ে নেওয়া উত্তম।',
        bodyEn: `"What university in a land of fools—they don't even know how to speak properly!" ............. Rabindranath.

Conversely, upon whose donated 600 acres of land stand today’s finest premier educational institutions of the country—
• University of Dhaka,
• Dhaka Medical College,
• BUET—
on the death anniversary of that revered Nawab Sir Salimullah Saheb, not a single commemorative discussion is organized inside those institutions!

Meanwhile, Rabindranath Tagore’s opposition to establishing the University of Dhaka during that era is widely discussed—he lobbied British authorities against setting up a university in Dhaka, and popular accounts cite his disparaging remarks alongside "O enchanted mother of seventy million children, you kept them Bengalis without making them human." Yet his birth anniversary, death anniversary, and literary festivals are celebrated with grand fanfare—while many students today barely even know the name of Nawab Sir Salimullah, the true architect of Dhaka University!

Alongside teaching the history of the Liberation War, this foundational history must also be taught to the new generation. (Collected)`,
        bodyBn: `“মূর্খের দেশে আবার কিসের বিশ্ববিদ্যালয়, তারাতো ঠিকমতো কথাই বলতে জানেনা"
............. রবীন্দ্রনাথ।

বিপরীতে যাঁর দানকৃত ৬০০ একর জমির উপর আজকের 
• ঢাকা বিশ্ববিদ্যালয়, 
• ঢাকা মেডিকেল কলেজ, 
• বুয়েটের মতো 
দেশের নামকরা শ্রেষ্ঠ শিক্ষা প্রতিষ্ঠানগুলো দাঁড়িয়ে আছে, সেই শ্রদ্ধেয় স্যার সলিমুল্লাহ সাহেবের মৃত্যুবার্ষিকীতে এইসব প্রতিষ্ঠানে কোন আলোচনা অনুষ্ঠানের আয়োজন করা হয়নি। 

অন্যদিকে তৎকালীন সময়ে কবি রবীন্দ্রনাথ ঠাকুরের বাঙালি বিদ্বেষ এবং ঢাকা বিশ্ববিদ্যালয় প্রতিষ্ঠায় বিরোধীতার কথা কমবেশি সবারই জানা। রবীন্দ্রনাথ ঠাকুর ঢাকা বিশ্ববিদ্যালয় প্রতিষ্ঠায় শুধু কঠোরভাবে বিরোধিতা করেই ক্ষান্ত হননি বরং তিনি ব্রিটিশদের সাথে রীতিমতো দেন-দরবার করেছিলেন যাতে ঢাকায় বিশ্ববিদ্যালয় না করা হয়। সেসময় রবীন্দ্রনাথ এক অনুষ্ঠানে দাম্ভিকতার সাথে বলেছিলেন “মূর্খের দেশে আবার কিসের বিশ্ববিদ্যালয়, তারাতো ঠিকমতো কথাই বলতে জানেনা!” অন্যত্র এক অনুষ্ঠানে এদেশের মানুষকে তীব্রভাবে কটাক্ষ করে রবী ঠাকুর বলেছিলেন “সাত কোটি সন্তানের হে মুগ্ধ জননী, রেখেছো বাঙালী করে মানুষ করোনি”। অথচ সেই রবীন্দ্রনাথ ঠাকুরের জন্মদিন, মৃত্যুদিন, সাহিত্য উৎসবসহ আরো অনেক আয়োজন ধুমধামের সাথে পালন করা হয়।

আর যে বঙ্গসন্তান ঢাকা বিশ্ববিদ্যালয়ের রূপকার সেই নবাব স্যার সলিমুল্লাহকে আজকের শিক্ষার্থীদের অনেকেই চেনাতো দূরের কথা নামটাও জানেনা। আমরা এতোটা অকৃতজ্ঞ যে বলতেও লজ্জা লাগে!
মুক্তিযুদ্ধের ইতিহাস জানানোর সাথে সাথে এইসব ইতিহাস ও জানাতে হবে নতুন প্রজন্ম কে।
(সংগৃহীত)`,
      },
    ],
  },
  {
    id: 10,
    titleEn: 'Shura Councils vs Dynasty, Accountability of Umar (RA) & Role-Model Leadership',
    titleBn: 'শূরা ব্যবস্থা বনাম পরিবারতন্ত্র, হযরত উমর (রা.)-এর জবাবদিহিতা ও আদর্শিক নেতৃত্ব',
    excerptEn:
      'Why principle outweighs personality worship: the 3 criteria for leadership, Majlis-e-Shura accountability, Caliph Umar (RA) checking a governor’s son, and why Amir = Role Model...',
    excerptBn:
      'ব্যক্তি নয় আদর্শকে মাপকাঠি বানানোর ৩টি সূত্র, মজলিসে শূরা বনাম পরিবারতন্ত্র, হযরত উমর (রা.)-এর ইনসাফ এবং কেন “আমির শুধু প্রশাসক নন, তিনি রোল মডেল”...',
    contentEn:
      'True Islamic political ethics rejects both blind personality worship and hereditary authoritarianism. Caliph Umar ibn al-Khattab (RA) famously held the son of Egypt’s governor accountable before an oppressed citizen, proving nobody stands above Allah’s law. Evaluating any Islamic initiative rests on three core metrics: (1) Sound creed and principle, (2) Integrity, knowledge, and personal Taqwa of leadership, and (3) Institutional accountability through a real Majlis-e-Shura (electoral council) rather than forced family dynasty. Because “an Amir is not just an administrator—he is a role model” (cf. Surah as-Saff 61:2), consistent ethical conduct in word and deed matters equally from household consumption to public trust.',
    contentBn:
      'ইসলামী নেতৃত্বের ইতিহাস ব্যক্তি-পূজা এবং জোরপূর্বক পরিবারতন্ত্র—উভয়কেই প্রত্যাখ্যান করে। মিশরের গভর্নরের ছেলে অন্যায় করলে খলিফা হযরত উমর (রা.) গভর্নর ও তাঁর পুত্রকে সাধারণ নাগরিকের সামনে জবাবদিহিতার কাঠগড়ায় দাঁড় করিয়ে প্রমাণ করেছিলেন যে আদর্শ ও ন্যায়বিচার প্রতিষ্ঠিত থাকলে কেউ আইনের ঊর্ধ্বে নয়। যেকোনো সংগঠন বা নেতৃত্ব বিচারের তিনটি মূল মাপকাঠি: ১. আদর্শ সঠিক হওয়া, ২. নেতৃত্ব সৎ, আলেম ও নৈতিক হওয়া, এবং ৩. মজলিসে শূরা বা কাউন্সিলের মাধ্যমে কার্যকর জবাবদিহিতা থাকা। মনে রাখতে হবে—আমির কেবল প্রশাসক নন, তিনি অনুসারীদের রোল মডেল; নেতা নিজে কথা-কাজে আপসহীন না হলে কর্মীদের মাঝেও শিথিলতা তৈরি হয়।',
    keyPointsEn: [
      'Three leadership pillars: (1) Right Principle, (2) Moral & Scholarly Integrity, (3) Effective Accountability.',
      'Majlis-e-Shura council elections reflect internal accountability based on Taqwa and Shariah knowledge, not family force.',
      '“An Amir is not just an administrator—he is a role model” (Surah as-Saff 61:2).',
    ],
    keyPointsBn: [
      'নেতৃত্ব যাচাইয়ের ৩ মানদণ্ড: সঠিক আদর্শ, সৎ-নৈতিক নেতৃত্ব এবং কার্যকর জবাবদিহিতা।',
      'জোরপূর্বক পরিবারতন্ত্রের বিপরীতে মজলিসে শূরার ভোটে তাকওয়া ও শরীয়াহ জ্ঞানসম্পন্ন আমীর নির্বাচন।',
      '“আমির শুধু প্রশাসক নন, তিনি রোল মডেল”—উম্মাহ ও কর্মীরা নেতার চরিত্র দেখেই দ্বীনের গুরুত্ব শেখে।',
    ],
    category: 'Shura & Governance',
    categoryBn: 'শূরা ও শাসনব্যবস্থা',
    scholar: 'Mufti Abdul Malek, Dr. Abbasi & Mufti Mustaqunnabi Qasemi',
    scholarBn: 'মুফতি আবদুল মালেক, ড. এনায়েত উল্লাহ আব্বাসী ও মুফতি মুস্তাকুন্নবী',
    references: 24,
    complexity: 'intermediate',
    date: '1447 Rajab',
    dateBn: '১৪৪৭ রজব',
    timeframe: 'month',
    views: 4180,
    verdictType: 'ijma',
    boyans: [
      {
        id: 'sh-1',
        scholarNameEn: 'Mufti Abdul Malek',
        scholarNameBn: 'মুফতি আবদুল মালেক',
        scholarTitleEn: 'Usul & Shura Ethics',
        scholarTitleBn: 'উসূল ও শূরা নীতি',
        quoteEn: 'Islam requires consultation (Shura), knowledge, and moral uprightness—never blind loyalty to personalities.',
        quoteBn: 'ইসলামে নেতৃত্বের ভিত্তি হলো শূরা, ইলম ও তাকওয়া—কোনো ব্যক্তির প্রতি অন্ধ আনুগত্য নয়।',
        explanationEn: 'Cites Rashidun Caliphate precedents demonstrating that even the Caliph could be questioned openly in the masjid.',
        explanationBn: 'খোলাফায়ে রাশেদীনের উদাহরণ দিয়ে দেখান যে আমীর ভুল করলে সাধারণ মানুষও আদবের সাথে জবাবদিহি চাইতে পারতেন।',
        duration: '০৫:১৮',
        verdictTagEn: 'Shura Rule',
        verdictTagBn: 'শূরা বিধান',
        accentClass: 'from-emerald-950 via-stone-900 to-teal-900',
        youtubeSearchQuery: 'মুফতি আবদুল মালেক শূরা ও ইসলামী নেতৃত্ব',
      },
      {
        id: 'sh-2',
        scholarNameEn: 'Dr. Enayetullah Abbasi',
        scholarNameBn: 'ড. এনায়েত উল্লাহ আব্বাসী',
        scholarTitleEn: 'Caliph Umar Precedent',
        scholarTitleBn: 'উমর (রা.)-এর শাসনাদর্শ',
        quoteEn: 'Justice like Umar (RA) refuses exemptions for governors’ families and holds every ruler answerable to Allah.',
        quoteBn: 'হযরত উমর (রা.)-এর ইনসাফে শাসকের সন্তানের জন্যও কোনো ছাড় ছিল না—সবাই আইনের অধীন ছিলেন।',
        explanationEn: 'Recounts Umar’s historic reprimand defending an Egyptian citizen against a governor’s son.',
        explanationBn: 'মিশরের গভর্নরের ছেলের বিরুদ্ধে সাধারণ নাগরিকের পক্ষে হযরত উমর (রা.)-এর বিচারের ঐতিহাসিক নজির আলোচনা করেন।',
        duration: '০৪:৪০',
        verdictTagEn: 'Equal Justice',
        verdictTagBn: 'সমান ইনসাফ',
        accentClass: 'from-slate-900 via-emerald-950 to-amber-950',
        youtubeSearchQuery: 'ড. এনায়েত উল্লাহ আব্বাসী হযরত উমর ইনসাফ',
      },
      {
        id: 'sh-3',
        scholarNameEn: 'Mufti Mustaqunnabi Qasemi',
        scholarNameBn: 'মুফতি মুস্তাকুন্নবী কাসেমী',
        scholarTitleEn: 'Tazkiyah in Leadership',
        scholarTitleBn: 'নেতৃত্বে তাকওয়া ও আদর্শ',
        quoteEn: 'When leaders preach sacrifice while indulging contradictions in action, workers lose moral conviction.',
        quoteBn: 'কথায় ও কাজে মিল না থাকলে কর্মী ও সমাজ আদর্শিক দৃঢ়তা হারায়—নেতাকে রোল মডেল হতে হবে।',
        explanationEn: 'Connects Surah as-Saff (61:2) with authentic leadership integrity across spiritual and civic life.',
        explanationBn: 'সূরা আস-সাফের আয়াত সামনে রেখে কথা ও কাজের সামঞ্জস্য বজায় রাখার গুরুত্ব ব্যাখ্যা করেন।',
        duration: '০৩:৫৫',
        verdictTagEn: 'Role Model',
        verdictTagBn: 'রোল মডেল',
        accentClass: 'from-amber-950 via-emerald-950 to-stone-900',
        youtubeSearchQuery: 'মুফতি মুস্তাকুন্নবী কাসেমী ইসলামী নেতৃত্ব ও তাকওয়া',
      },
      {
        id: 'sh-4',
        scholarNameEn: 'Mufti Arif Bin Habib',
        scholarNameBn: 'মুফতি আরিফ বিন হাবিব',
        scholarTitleEn: 'Authentic Governance',
        scholarTitleBn: 'শরয়ী শাসননীতি',
        quoteEn: 'Prioritize leaders strongest in Quranic knowledge, Shariah commitment, and genuine accountability.',
        quoteBn: 'নেতৃত্বে অগ্রাধিকার পাবে সেই ব্যক্তি যার দ্বীনি ইলম, আমানতদারিতা ও জবাবদিহিতা সবচেয়ে স্পষ্ট।',
        explanationEn: 'Guides voters and community members to inspect principles and institutional checks rather than slogans.',
        explanationBn: 'স্লোগান নয়, বরং প্রার্থীর আদর্শ, চরিত্র ও জবাবদিহিতার কাঠামো দেখে সিদ্ধান্ত নেওয়ার পরামর্শ দেন।',
        duration: '০৪:০২',
        verdictTagEn: '3 Pillars',
        verdictTagBn: '৩ মানদণ্ড',
        accentClass: 'from-emerald-950 via-teal-950 to-slate-900',
        youtubeSearchQuery: 'মুফতি আরিফ বিন হাবিব নেতা নির্বাচন ও আমানত',
      },
    ],
    debateThreadTitleEn: 'Full Verbatim Comment Exchange: Stating Islamic Law Aloud & Conditional Loyalty to Leaders',
    debateThreadTitleBn: 'হুবহু কমেন্ট সংলাপ: নেতার সাথে থাকার শর্ত, ইসলামী আইন সমস্বরে বলা ও শত বছরের নিঃস্বার্থ চেষ্টা',
    debateThreadSubtitleEn: 'Unabridged exchanges between Mohammad Jahid Hossen, Rony H., Mahdi H., Abdul Ahad M., and Jahidul I.',
    debateThreadSubtitleBn: 'Mohammad Jahid Hossen, Rony H., Mahdi H., Abdul Ahad M. ও Jahidul I.-এর হুবহু কথোপকথন।',
    debateThread: [
      {
        id: 'sh-t1',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Core Pledge on Leadership',
        roleBn: 'নেতৃত্বের প্রশ্নে মূল অঙ্গীকার',
        messageEn: `The moment I see my leader is no longer standing upon the ideals of Islam, I am no longer with that leader either.`,
        messageBn: `যখন দেখবো আমার নেতা আর ইসলামের আদর্শের উপর নেই, তখন আমিও আর নেতার সাথে নেই।`,
      },
      {
        id: 'sh-t2',
        side: 'question',
        speakerNameEn: 'Abdul Ahad M. & Jahidul I.',
        speakerNameBn: 'Abdul Ahad M. ও Jahidul I.',
        roleEn: 'Community Endorsement',
        roleBn: 'সহমত প্রকাশ',
        messageEn: `Abdul Ahad M.: "Me too." (Mohammad Jahid Hossen: "Insha Allah")\nJahidul I.: "Right." (Mohammad Jahid Hossen: "Hmm")`,
        messageBn: `Abdul Ahad M.: "আমিও" — (Mohammad Jahid Hossen: "ইনশা আল্লাহ")\nJahidul I.: "ঠিক" — (Mohammad Jahid Hossen: "হুম")`,
      },
      {
        id: 'sh-t3',
        side: 'question',
        speakerNameEn: 'Rony H.',
        speakerNameBn: 'Rony H.',
        roleEn: 'Video Reel Comment',
        roleBn: 'রিল শেয়ার ও প্রশ্ন',
        messageEn: `Brother, requesting you to watch this reel:\n"Country will run by conventional law — Mamunul Haque sees no fault in Jamaat Amir’s statement (#Jamaat #Amir)"`,
        messageBn: `ভাই এইটা দেখার অনুরোধ রইলো।\n(রিল শিরোনাম: "প্রচলিত আইনে দেশ চলবে— জামায়াত আমিরের কথায় ভুল দেখছেন না মামুনুল হক #জামায়াত #আমির")`,
      },
      {
        id: 'sh-t4',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Unambiguous Reply #1 & #2',
        roleBn: 'স্পষ্ট জবাব ১ ও ২',
        messageEn: `Rony H. — And my word is only one:\nThose who fear or feel shy to proclaim Islamic laws aloud in unison—whatever else they may be, they are not an Islamic party at all.\n\nAnd I never claimed Charmonai alone will establish complete Shariah overnight; rather I said that among Islamic parties right now Charmonai is my preference. Your preference may differ, and I have no issue with that, brother.`,
        messageBn: `Rony H. আর আমার কথা একটাই,\nযারা ইসলামী আইন গুলো সমস্বরে বলতে ভয় পায়, বা সংকোচ বোধ করে।\nআর যাই হোক, তারা মোটেও ইসলামী দল নয়।\n\nচরমোনাই সম্পূর্ন শরিয়াহ প্রতিষ্ঠা করতে পারবে, এটা আমি বলিনি।\nবরং বলেছি ইসলামিক দল হিসেবে বর্তমানে চরমোনাই আমার পছন্দ, আপনার পছন্দ আলাদা হতে পারে তাতে আমার কোনো সমস্যা নেই ভাই`,
      },
      {
        id: 'sh-t5',
        side: 'response',
        speakerNameEn: 'Mahdi H. & Abdul Ahad M.',
        speakerNameBn: 'Mahdi H. ও Abdul Ahad M.',
        roleEn: 'Closing Pledge',
        roleBn: 'নিঃস্বার্থ পথ নির্মাণের প্রত্যয়',
        messageEn: `Mahdi H.: "We will strive to build the path—not for MP or ministerial posts! Even if we don’t attain state power in a hundred years, we will keep striving; success rests in Allah’s hands, InshaAllah."\nAbdul Ahad M.: "Alhamdulillah, Hatpakha."`,
        messageBn: `Mahdi H.: "আমরা পথ তৈরীর চেষ্টা করবো এমপি মন্ত্রীগীরির জন্য না শত বছরেও ক্ষমতা না পেলেও আমরা চেষ্টা চালিয়ে যাবো সফলতা আল্লাহর হাতে ইনশাআল্লাহ।"\nAbdul Ahad M.: "আলহামদুলিল্লাহ হাতপাখা"`,
      },
    ],
    sourceNotes: [
      {
        id: 'ideal-not-person-full',
        badgeEn: 'Full Two-Part Essay',
        badgeBn: 'পূর্ণাঙ্গ দুই-পর্বের প্রবন্ধ',
        titleEn: 'Not Personality, Let Principle Be Our Yardstick! (Caliph Umar RA & The 3 Leadership Criteria)',
        titleBn: 'ব্যক্তি নয়, আদর্শই হোক আমাদের মাপকাঠি! (হযরত ওমর রা.-এর বিচার ও নেতা নির্বাচনের ৩ মানদণ্ড)',
        authorNoteEn: 'Mohammad Jahid Hossen · Complete Text',
        authorNoteBn: 'Mohammad Jahid Hossen · হুবহু পূর্ণ পাঠ',
        bodyEn: `Not personality, let principle be our yardstick!
Many ask: if a candidate is unappealing or has personal shortcomings, why should we still back that particular party?
The answer is simple—we are voting not for the individual, but for that party’s core principles and ideology. The strength of an ideological party lies in its ability to correct an individual if he errs. Islamic history teaches us exactly this: when the son of Egypt’s governor committed injustice, Caliph Umar (RA) did not spare the governor—establishing ordinary citizens’ rights and proving that when governance stands on truth, nobody is above the law. Thus our aim should be establishing a system run by Shariah and justice; if the ideology stays sound, reforming an individual or candidate is only a matter of time.

--------------------------------------------
My core purpose is clarifying one point. Currently in our locality only one party openly pledges to establish Islamic Shariah, though its local candidate has some personal limitations—which I do not deny. Meanwhile, all other parties here explicitly oppose Shariah-based governance. Against this backdrop, three core criteria matter most to me in choosing a leader or party:
1. Sound ideology
2. Honest and moral leadership
3. Effective accountability

If a party stands closest to Islam ideologically and clearly pledges Shariah compared to others, prioritizing that principle is reasonable. If a candidate has minor personal flaws confined to private life that do not contradict the party’s foundational creed, should we reject the entire ideal solely for that? In my view, when core principles and accountability mechanisms remain intact and flaws are not grave public injustices, giving room for correction is sound—my stance is principle-based support, never personality worship.`,
        bodyBn: `ব্যক্তি নয়, আদর্শই হোক আমাদের মাপকাঠি!
অনেকেই প্রশ্ন করেন, প্রার্থী পছন্দ না হলে বা প্রার্থী যদি কোনো অপরাধ এর সাথে জড়িত থাকে তাহলে আমরা কেন তারপরও ঐ নির্দিষ্ট দলকে সমর্থন দেব? 
উত্তরটা খুব সহজ—আমরা ব্যক্তিকে নয়, বরং সেই দলের মূলনীতি ও আদর্শকে ভোট দিচ্ছি।
একটি আদর্শিক দলের শক্তি এখানেই যে, যদি ব্যক্তি ভুল করলে দল তাকে সংশোধন করার ক্ষমতা রাখে।
ইসলামের ইতিহাস আমাদের এটাই শেখায়। 
মিশরের গভর্নরের ছেলে যখন অন্যায় করেছিলেন, খলিফা হযরত ওমর (রাঃ) কিন্তু গভর্নরকে ছাড় দেননি। বরং সাধারণ মানুষের অধিকার প্রতিষ্ঠা করে বুঝিয়ে দিয়েছিলেন যে, শাসনব্যবস্থা সঠিক থাকলে কেউ আইনের ঊর্ধ্বে নয়।
তাই আমাদের লক্ষ্য হওয়া উচিত এমন একটি ব্যবস্থা বা দল প্রতিষ্ঠা করা, যা শরিয়া ও ন্যায়ের ভিত্তিতে চলে। আদর্শ ঠিক থাকলে ব্যক্তিকে বা প্রার্থী কে সংশোধন করা সময়ের ব্যাপার মাত্র।

--------------------------------------------
আমার বক্তব্যের মূল উদ্দেশ্য হলো একটি বিষয় পরিষ্কার করা। বর্তমানে আমাদের এলাকায় এমন একটি মাত্র দল রয়েছে যারা প্রকাশ্যে ইসলামী শরিয়াহ প্রতিষ্ঠার কথা বলেছে। কিন্তু সেই দলের আমাদের এলাকার প্রার্থীর ব্যক্তিগত জীবনে কিছু সীমাবদ্ধতা বা সমস্যা আছে—এটা আমি অস্বীকার করছি না।
অন্যদিকে, এলাকার বাকি দলগুলো স্পষ্টভাবেই জানিয়েছে যে তারা ইসলাম বা শরিয়াভিত্তিক রাষ্ট্রব্যবস্থা প্রতিষ্ঠার পক্ষে নয়। এই বাস্তবতার প্রেক্ষিতেই আমি বলছি—ভোট দেওয়ার ক্ষেত্রে আমাদের কিছু মৌলিক বিষয় বিবেচনা করা প্রয়োজন।
নেতা বা দল নির্বাচনের ক্ষেত্রে আমার কাছে তিনটি বিষয় সবচেয়ে গুরুত্বপূর্ণ:
১. আদর্শ সঠিক হওয়া
২. নেতৃত্ব সৎ ও নৈতিক হওয়া
৩. জবাবদিহিতা কার্যকর থাকা
আদর্শগতভাবে একটি দল যদি ইসলামের সবচেয়ে কাছাকাছি অবস্থানে থাকে এবং অন্য দলগুলোর তুলনায় স্পষ্টভাবে শরিয়াহ প্রতিষ্ঠার অঙ্গীকার করে, তাহলে সেই আদর্শকে অগ্রাধিকার দেওয়াটা অযৌক্তিক নয়।
এখন প্রশ্ন হলো—যদি কোনো প্রার্থীর কিছু ছোটখাটো ব্যক্তিগত ভুল থাকে, যা তার ব্যক্তিগত জীবনের মধ্যে সীমাবদ্ধ এবং দলের মৌলিক আদর্শের সঙ্গে সাংঘর্ষিক নয়, তাহলে কি শুধু সেই কারণে আমরা পুরো আদর্শকে প্রত্যাখ্যান করব?
আমার মতে, যদি দলের মূলনীতি সঠিক থাকে, জবাবদিহিতার ব্যবস্থা থাকে, এবং প্রার্থীর ভুলগুলো গুরুতর অন্যায় বা জনস্বার্থবিরোধী না হয়—তাহলে তাকে সুযোগ দেওয়াটা অযৌক্তিক নয়। কারণ আদর্শ ঠিক থাকলে ব্যক্তি সংশোধনের সুযোগও থাকে।
আমার অবস্থান ব্যক্তি পূজা নয়, বরং আদর্শভিত্তিক সমর্থন।`,
      },
      {
        id: 'shura-vs-dynasty-constitution-full',
        badgeEn: 'Constitutional Clarification (4 Points)',
        badgeBn: 'গঠনতান্ত্রিক বিশ্লেষণ (পূর্ণ ৪ দফা)',
        titleEn: 'Majlis-e-Shura vs Family Dynasty in Islami Andolan Bangladesh’s Constitution',
        titleBn: 'ইসলামী আন্দোলন বাংলাদেশের সংবিধানে নেতৃত্ব নির্বাচন: মজলিসে শূরা বনাম পরিবারতন্ত্র',
        authorNoteEn: 'Mohammad Jahid Hossen · Complete Text',
        authorNoteBn: 'Mohammad Jahid Hossen · হুবহু পূর্ণ পাঠ',
        bodyEn: `Nowhere in the constitution of Islami Andolan Bangladesh does it state that only Pir Sahebs can become Amir. Here is the reality regarding leadership:
1. Shura or Council Method: Leadership in Islami Andolan is elected by vote of the 'Majlis-e-Shura' (Council). At regular intervals, delegates from across the country convene to elect the Amir. Current Amir Mufti Rezaul Karim Saheb has been elected repeatedly by council members’ votes.
2. Yardstick of Qualification: In Islamic politics, leadership requires not merely political skill, but deep knowledge of Shariah and spiritual purity (Taqwa). Workers see these qualities in Pir Saheb and vote him Amir repeatedly—reflecting grassroots affection rather than forceful seizure of office.
3. Family Dynasty vs Popularity: Many political parties impose family rule by force, whereas if the party council considers someone else more qualified than Pir Saheb, the constitution grants full scope to elect that person Amir.
4. Service & Sacrifice: Being Amir is not enjoying privilege, rather a post of immense duty and sacrifice. Workers trust their leadership because of how they sacrifice personal comfort to conduct Dawah nationwide.
Bottom Line: Brother, the constitution bars no one—the vast workforce elects whomever it deems worthiest, proving internal democracy and discipline.`,
        bodyBn: `ইসলামী আন্দোলন বাংলাদেশের সংবিধানে কোথাও বলা নেই যে কেবল পীর সাহেবরাই আমীর হবেন। নেতৃত্বের বিষয়ে প্রকৃত বাস্তবতা হলো:
১. শুরা বা কাউন্সিল পদ্ধতি: ইসলামী আন্দোলনে নেতৃত্ব নির্বাচিত হয় 'মজলিসে শুরা' বা কাউন্সিলের ভোটের মাধ্যমে। প্রতি নির্দিষ্ট মেয়াদ পর পর সারা দেশের প্রতিনিধিরা বসে আমীর নির্বাচন করেন। বর্তমান আমীর মুফতি রেজাউল করিম সাহেব কাউন্সিলের সদস্যদের ভোটেই বারবার নির্বাচিত হয়ে আসছেন।
২. যোগ্যতার মাপকাঠি: ইসলামী রাজনীতিতে নেতৃত্বের জন্য কেবল রাজনৈতিক জ্ঞান নয়, বরং শরীয়াহর গভীর জ্ঞান এবং আধ্যাত্মিক বিশুদ্ধতা (তাকওয়া) অনেক বড় মাপকাঠি। কর্মীরা মনে করেন পীর সাহেবের মধ্যে এই গুণগুলো আছে, তাই তারা তাকেই বারবার ভোট দিয়ে আমীর নির্বাচিত করেন। এটা তার জোর করে পদ দখল নয়, বরং কর্মীদের ভালোবাসার প্রতিফলন।
৩. পরিবারতন্ত্র বনাম জনপ্রিয়তা: অনেক রাজনৈতিক দলে জোর করে পরিবারতন্ত্র চালানো হয়, কিন্তু এখানে বিষয়টি তেমন নয়। যদি দলের কাউন্সিল মনে করে অন্য কেউ পীর সাহেবের চেয়ে বেশি যোগ্য, তবে গঠনতন্ত্র অনুযায়ী তাকেই আমীর করার পূর্ণ সুযোগ রয়েছে।
৪. সেবা ও কোরবানি: আমীর হওয়া মানে কেবল পদ পাওয়া নয়, বরং এটি একটি বিশাল দায়িত্ব ও ত্যাগের জায়গা। পীর সাহেবরা তাদের ব্যক্তিগত জীবন ও আরাম বিসর্জন দিয়ে সারা দেশে যেভাবে দাওয়াতের কাজ করছেন, কর্মীরা সেই ত্যাগের মূল্য হিসেবেই তাদের নেতৃত্বে আস্থা রাখেন।
সারকথা: ভাই, সংবিধান কাউকে বাধা দেয় না, কিন্তু দলের বিশাল কর্মী বাহিনী যাকে যোগ্য মনে করেন, তাকেই নেতা বানান। এটা বরং সংগঠনের অভ্যন্তরীণ গণতন্ত্র ও শৃঙ্খলারই প্রমাণ।`,
      },
    ],
  },
  {
    id: 11,
    titleEn: 'Gradual Reform (Tadrij) vs Unprincipled Strategy: The Fog & Steering Analogy',
    titleBn: 'ক্রমান্বয়ে বাস্তবায়ন বনাম আদর্শ বিসর্জন: “কুয়াশায় গাড়ি ও স্টিয়ারিং” উপমা',
    excerptEn:
      'Clarifying the line between Prophetic gradualism (driving slow in fog) and reversing direction (normalizing haram or chasing quick power over 100-year perseverance)...',
    excerptBn:
      'নবীসুলভ তাদরীজ (কুয়াশায় ধীরে চলা) আর গন্তব্য বদলে ফেলার (উল্টো পথে যাওয়া বা হারামকে স্বাভাবিক করার) মধ্যকার সূক্ষ্ম সীমারেখা এবং শত বছরের ধৈর্যশীল মেহনত...',
    contentEn:
      'Islamic reform acknowledges that deep social transformation requires patience and gradual implementation (Tadrij), just as Quranic laws took root step-by-step in Madinah. Yet scholars warn fiercely against confusing wise pacing with ideological surrender: a driver slows down in dense fog (Hikmah), but never turns the steering wheel in the opposite direction! When leaders publicly excuse impermissible practices as “strategy” to win applause, supporters gradually treat compromised rulings as “modern Islam” and lose conviction. Believers prioritize righteous grassroots work—even if worldly power takes generations—leaving final victory to Allah.',
    contentBn:
      'সমাজের প্রস্তুতি বিবেচনায় ধাপে ধাপে শরীয়াহ বাস্তবায়ন (তাদরীজ) অবশ্যই ইসলামের বাস্তবসম্মত পদ্ধতি। কিন্তু সময় নেওয়া বা কৌশলের নামে হারাম ও বেপর্দা কাজকে সমর্থন দিয়ে স্বাভাবিক (‘Normalize’) করে ফেলা কখনো হেকমত হতে পারে না। এখানেই ‘ড্রাইভার ও স্টিয়ারিং’ উপমাটি মূল চাবিকাঠি: কুয়াশা থাকলে ড্রাইভার গাড়ি ধীরে চালাবেন (এটাই কৌশল), কিন্তু কুয়াশার দোহাই দিয়ে গাড়ি উল্টো পথে ঘুরিয়ে খাদে ফেলতে পারেন না! স্টিয়ারিং সবসময় সঠিক গন্তব্যের দিকেই রাখতে হবে। আর ক্ষমতা দ্রুত আসুক বা শত বছর লাগুক—মুমিন এমপি-মন্ত্রীত্বের লোভে নয়, আল্লাহর সন্তুষ্টির জন্য নিঃস্বার্থভাবে সত্যের পথ তৈরি করে যায়।',
    keyPointsEn: [
      'Wisdom paces reform through social education (Tadrij); it never legalizes or normalizes haram.',
      'Steering-wheel principle: drive slowly in fog, never drive in reverse.',
      'Work steadfastly for righteousness even if political success takes 100 years; results belong to Allah.',
    ],
    keyPointsBn: [
      'সময়ের অপেক্ষা ব্যয় হতে হবে সমাজ সংস্কারে (Social Reformation)—পাপকে নরমালাইজ করার জন্য নয়।',
      'ড্রাইভার কুয়াশার কারণে গাড়ি ধীরে চালাতে পারেন, কিন্তু উল্টো পথে চালাতে পারেন না।',
      '“শত বছরেও ক্ষমতা না পেলেও আমরা সঠিক পথ তৈরির চেষ্টা চালিয়ে যাবো, সফলতা আল্লাহর হাতে।”',
    ],
    category: 'Gradual Implementation',
    categoryBn: 'ক্রমান্বয়ে বাস্তবায়ন',
    scholar: 'Shaykh Ahmadullah, Mufti Abdul Malek & Dr. Abdullah Jahangir (rh.)',
    scholarBn: 'শায়খ আহমাদুল্লাহ, মুফতি আবদুল মালেক ও ড. আবদুল্লাহ জাহাঙ্গীর (রহ.)',
    references: 16,
    complexity: 'intermediate',
    date: '1447 Jumada II',
    dateBn: '১৪৪৭ জমাদিউস সানি',
    timeframe: 'month',
    views: 3520,
    verdictType: 'jumhur',
    boyans: [
      {
        id: 'grad-1',
        scholarNameEn: 'Shaykh Ahmadullah',
        scholarNameBn: 'শায়খ আহমাদুল্লাহ',
        scholarTitleEn: 'Social Reformation Guidance',
        scholarTitleBn: 'সমাজ সংস্কার দিকনির্দেশনা',
        quoteEn: 'Spend transition years educating hearts and strengthening family taqwa—never diluting clear Shariah directives.',
        quoteBn: 'ধাপে ধাপে সংস্কারের সময়টা ব্যয় করুন মানুষের ঈমান, চরিত্র ও পারিবারিক তাকওয়া গঠনে—দ্বীনের বিধান লুকিয়ে রেখে নয়।',
        explanationEn: 'Highlights the Prophet’s Meccan nurturing of character before institutional mandates in Madinah.',
        explanationBn: 'মক্কী জীবনে চরিত্র ও আকীদা গঠনের পর মাদানী সমাজে আইন বাস্তবায়নের নবীসুলভ ধারাবাহিকতা ব্যাখ্যা করেন।',
        duration: '০৪:২০',
        verdictTagEn: 'Social Reform',
        verdictTagBn: 'সমাজ সংস্কার',
        accentClass: 'from-emerald-950 via-teal-900 to-emerald-900',
        youtubeSearchQuery: 'শায়খ আহমাদুল্লাহ সমাজ সংস্কার ও দাওয়াত',
      },
      {
        id: 'grad-2',
        scholarNameEn: 'Mufti Abdul Malek',
        scholarNameBn: 'মুফতি আবদুল মালেক',
        scholarTitleEn: 'Usul al-Fiqh Authority',
        scholarTitleBn: 'উসূলুল ফিকহ বিশেষজ্ঞ',
        quoteEn: 'Hikmah means choosing the gentlest truthful way—never calling haram permissible for popularity.',
        quoteBn: 'হেকমত মানে সত্যকে সুন্দরভাবে পৌঁছে দেওয়া; জনপ্রিয়তার জন্য হারামকে বৈধ বলা হেকমত নয়, বরং বিকৃতি।',
        explanationEn: 'Warnings from Usul al-Fiqh against altering fixed rulings in the name of contemporary expediency.',
        explanationBn: 'রাজনৈতিক বা সামাজিক সুবিধার দোহাই দিয়ে শরীয়তের মীমাংসিত বিধান শিথিল করার বিপদ সম্পর্কে সতর্ক করেন।',
        duration: '০৫:০৮',
        verdictTagEn: 'Usul Boundary',
        verdictTagBn: 'উসূলী সীমা',
        accentClass: 'from-slate-900 via-emerald-950 to-teal-900',
        youtubeSearchQuery: 'মুফতি আবদুল মালেক হেকমত ও শরীয়াহর সীমা',
      },
      {
        id: 'grad-3',
        scholarNameEn: 'Dr. Abdullah Jahangir (rh.)',
        scholarNameBn: 'ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.)',
        scholarTitleEn: 'Da’wah Strategy & Patience',
        scholarTitleBn: 'দাওয়াত ও সবর',
        quoteEn: 'Our duty is sincere, spotless effort; results and victory rest strictly in Allah’s hands.',
        quoteBn: 'আমাদের দায়িত্ব হলো নিখুঁত মেহনত করে যাওয়া; বিজয় ও ফলাফল দেওয়ার মালিক একমাত্র আল্লাহ।',
        explanationEn: 'Reassures believers never to rush into harmful compromises for quick worldly wins.',
        explanationBn: 'তাড়াহুড়ো করে আদর্শ বিসর্জন না দিয়ে সবর ও দাওয়াতের ওপর অটল থাকার অনুপ্রেরণা দেন।',
        duration: '০৪:৩৫',
        verdictTagEn: 'Patience & Effort',
        verdictTagBn: 'সবর ও মেহনত',
        accentClass: 'from-teal-950 via-emerald-950 to-stone-900',
        youtubeSearchQuery: 'ড. আবদুল্লাহ জাহাঙ্গীর দাওয়াত ও ধৈর্য',
      },
      {
        id: 'grad-4',
        scholarNameEn: 'Mufti Arif Bin Habib',
        scholarNameBn: 'মুফতি আরিফ বিন হাবিব',
        scholarTitleEn: 'Steadfastness on Haqq',
        scholarTitleBn: 'হকের ওপর অবিচলতা',
        quoteEn: 'In the Seerah, Makkah’s leaders offered kingship in exchange for silence—and the Prophet ﷺ refused unconditionally.',
        quoteBn: 'মক্কার কাফেররা আপস ও ক্ষমতার প্রস্তাব দিয়েছিল, কিন্তু রাসূল ﷺ একচুলও আপস করেননি—কারণ লক্ষ্য ও পথ উভয়ই স্বচ্ছ থাকা চাই।',
        explanationEn: 'Draws the direct parallel between Meccan negotiations and modern temptations to trade creed for influence.',
        explanationBn: 'আদর্শ ঠিক রেখে পথ চলাই প্রকৃত বিজয়—মক্কার আপস-প্রস্তাব প্রত্যাখ্যানের সীরাত থেকে তা প্রমাণ করেন।',
        duration: '০৪:১২',
        verdictTagEn: 'Zero Compromise',
        verdictTagBn: 'আপসহীন সত্য',
        accentClass: 'from-emerald-950 via-emerald-800 to-slate-900',
        youtubeSearchQuery: 'মুফতি আরিফ বিন হাবিব সীরাত ও আদর্শ',
      },
    ],
    debateThreadTitleEn: 'Full Verbatim Debate: Why Parties Using Islam’s Name Face Stricter Accountability',
    debateThreadTitleBn: 'হুবহু পূর্ণাঙ্গ তর্ক-বিতর্ক: ইসলামের নামধারী দলের দ্বিমুখী নীতি বনাম সেক্যুলার দলের পার্থক্য',
    debateThreadSubtitleEn: 'Unabridged comment exchange between Mohammad Jahid Hossen, Belal H., Limon, and Fahad S.',
    debateThreadSubtitleBn: 'Mohammad Jahid Hossen, Belal H., Limon ও Fahad S.-এর সম্পূর্ণ কমেন্ট বিতর্ক।',
    debateThread: [
      {
        id: 'grad-t1',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Original Post & Author Replies',
        roleBn: 'মূল পোস্ট ও লেখকের মন্তব্য',
        messageEn: `When a party stays silent even after grave disrespect toward the Prophet (ﷺ) and the Sahabah, does speaking in Islam’s name suit their lips?\nIf anyone else had done this, everyone—even Jamaat itself—would have taken to the streets in protest by now! Today nobody steps out or says a word because an Islamic label is tied behind it.\n\nRegarding that MP’s remark on the burqa, our party leadership already told that MP it was wrong. Yet when your party-level leaders or affiliated content creators commit anti-Islamic excesses, your party says nothing at all—instead defending and trying to validate unauthorized acts!`,
        messageBn: `রাসুল সা. ও সাহাবীদের এমন জঘন্য অবমাননার পরও দল যখন নীরব, তখন কি তাদের মুখে ইসলামের কথা মানায়?\nঅন্য কেউ হলে এতক্ষনে এই অবমাননার প্রতিবাদের জন্য সবাই একত্রে মাঠে নেমে যেতো, এমনকি জামাত হয়তো নিজেই নেমে যেতো মাঠে, এখন নামছে না, কেউ কিছু বলছে না, কারণ পেছনে ইসলামের নামই জড়িত।\n\nবোরকার সে বিষয় নিয়ে আমাদের দলিও পর্যায়ের বক্তব্য—তিনি অলরেডি ঐ এমপি কে বলেছেন এটা করা ঠিক হয় নি। কিন্তু আপনাদের দলিয় পর্যায়ের নেতারা, বা আপনাদের দলের কনটেন্ট ক্রিয়েটরেরা যে ইসলামি বিদ্বেষী এতো কিছু করে সে বেপারে আপনার দল থেকে তো কিছুই বলে না বরং তার পক্ষে কথা বলে তাকে বৈধতা দেওয়ার চেষ্টা করে অথচ এগুলো সব ইসলাম অননুমোদিত কাজ।`,
      },
      {
        id: 'grad-t2',
        side: 'question',
        speakerNameEn: 'Belal H.',
        speakerNameBn: 'Belal H.',
        roleEn: 'Counter-Comment #1',
        roleBn: 'প্রতিপক্ষের প্রশ্ন ১',
        messageEn: `Mohammad Jahid Hossen — Still haven’t seen your protest against an MP’s remark in parliament yesterday regarding an obligatory (Fard) Islamic ruling.`,
        messageBn: `Mohammad Jahid Hossen গতকাল সংসদে একটি ফরজ বিধান এর ব্যাপারে একজন সংসদ সদস্যদের বক্তব্যের প্রতিবাদ এখনো দেখতেছি না।`,
      },
      {
        id: 'grad-t3',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Secular vs Islamic-Labeled Party Analogy',
        roleBn: 'সেকুলার বনাম ইসলামী নামধারী দলের উপমা',
        messageEn: `Belal H. — That isn’t the shock here because they are a secular party—they don’t even claim to establish Islam, so speaking against Islam is expected from them (though that too must be protested).
We hold Jamaat accountable because Jamaat does politics using the name of Islam—so people do not expect double standards from them!
For example: ordinary people criticize a religious scholar (Hujur) far more sharply than ten ordinary offenders if he commits a crime, because he wears the attire of Deen and represents Islam. Likewise, when an ‘Islamic party’ turns a blind eye to disrespect against the Prophet (ﷺ) and Sahabah just to shield its own figure, the damage inflicted upon Islam itself is the greatest.`,
        messageBn: `Belal H. সেটা নিয়ে কথা হচ্ছে না কারন, তারা তো সেকুলার দল, তারা ইসলাম সম্পর্কে কী বলল না বলল তাতে কিছু যায় আসে না; কারণ তারা ইসলাম কায়েমের দাবিও করে না। তারাতো ইসলামে বিপক্ষে বলবেই। (সেটারও প্রতিবাদ করা দরকার)।
জামাতকে বলার কারণ হলো—জামাত তো ইসলামের নাম নিয়ে রাজনীতি করে, তাই মানুষ জামাত এর কাছ থেকে এমন দ্বিমুখী নীতি আশা করে না।
যেমন ধরেন- সাধারণ মানুষ, আর দশটা অপরাধীর চেয়ে একজন হুজুর অপরাধ করলে বেশি কথা বলে, কারণ সে দ্বীনের পোশাক পরে থাকে, সে ইসলামকে ধারন করে।
ঠিক তেমনি, কোনো ‘ইসলামী দল’ যখন নেতার চামড়া বাঁচাতে রাসুল ও সাহাবীদের অবমাননা দেখেও অন্ধ হয়ে থাকে, তখন ইসলামের ক্ষতিটা সবচেয়ে বেশি হয়।`,
      },
      {
        id: 'grad-t4',
        side: 'question',
        speakerNameEn: 'Belal H. & Limon',
        speakerNameBn: 'Belal H. ও Limon',
        roleEn: 'Follow-up Comments',
        roleBn: 'পরবর্তী কমেন্টসমূহ',
        messageEn: `Belal H.: "The party is vocal; he is an online content creator, not a party official."\n\nLimon: "When Amir Hamza makes unbefitting remarks in parliament or student leaders commit grave moral scandals, their conscience never wakes up—yet when Monirul Islam said one thing, suddenly outrage erupted (even though his remark was wrong too)."`,
        messageBn: `Belal H.: "দল সরব, সে অনলাইন কন্টেন্ট কিউটর, এবং সে দলের কেউ না"\n\nLimon: "আমীর হামজা সংসদে দাঁড়িয়ে নারীদের বিষয়ে অনুচিত কথা বললে বা ছাত্রনেতাদের গুরুতর নৈতিক স্খলনের ঘটনায় তখন তাদের চেতনা দাঁড়ায় না... আর মনিরুল ইসলাম একটা কথা বললো তখন চেতনা জোরেশোরে দাঁড়িয়ে গেছে (যদিও তার এ কথা বলা ঠিক হয় নাই)।"`,
      },
      {
        id: 'grad-t5',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen & Fahad S.',
        speakerNameBn: 'Mohammad Jahid Hossen ও Fahad S.',
        roleEn: 'Closing Observation',
        roleBn: 'সমাপনী পর্যবেক্ষণ',
        messageEn: `Mohammad Jahid Hossen: "Perhaps the party suffered no political loss from those actions of Amir Hamza or Shibir leaders, so nobody spoke up—yet they fail to see the harm being done to Islam itself. Alas, how indifferent they are toward Islam!"\n\nFahad S.: "Verify the clip again before commenting—walk with Iman, not blind party fanaticism."`,
        messageBn: `Mohammad Jahid Hossen: "হতে পারে আমির হামজা ও শিবির নেতাদের কার্যক্রম এ- দলের কোনো ক্ষতি হয়নি, তাই কেউ কিছু বলেনি। ইসলামের যে ক্ষতি হচ্ছে সেটা তারা দেখছেনা, আপসোস তারা ইসলাম সম্পর্কে কতটা উদাসিন।"\n\nFahad S.: "আবারও দেখে মন্তব্য করিও—দলকানা নয় ইমান নিয়ে চলো।"`,
      },
    ],
    sourceNotes: [
      {
        id: 'hypocrisy-in-name-of-strategy-full',
        badgeEn: 'Full Critical Essays (2 Notes)',
        badgeBn: 'পূর্ণাঙ্গ প্রবন্ধ (২টি হুবহু লেখা)',
        titleEn: 'How Long Will Hypocrisy Run Under the Guise of “Strategy”? & Strategy vs Sacrificing Ideals',
        titleBn: 'কৌশলের নামে ভণ্ডামি আর কতকাল? এবং কৌশল নাকি আদর্শ বিসর্জন?',
        authorNoteEn: 'Mohammad Jahid Hossen · Complete Unabridged Text',
        authorNoteBn: 'Mohammad Jahid Hossen · হুবহু পূর্ণ পাঠ',
        bodyEn: `How long will hypocrisy run in the name of strategy?
Claiming to be an 'Islamic party,' yet whenever implementing Shariah comes up saying "for strategic reasons we aren't speaking of it now"—how much longer will this double standard continue? Islam has room for strategy (Hikmah), yet flattery at the cost of ideals is not strategy—it is duplicity.
My questions:
1. Is the ideal greater, or power? If an Islamic constitutional order is not your goal, who gave you the right to play with ordinary Muslims’ emotions using the name of 'Islam'?
2. Are Quranic laws optional? Allah clearly states in Surah al-Maidah (5:44–47) regarding judging by what Allah revealed—where is the room to dodge it under excuses of strategy?
3. What does the Prophet’s (ﷺ) Sunnah teach? When Makkah’s Quraish offered compromise, did the Prophet (ﷺ) say "let’s accept strategically now and see later"? No—he declared that even if they placed the sun in one hand and the moon in the other, he would never budge from truth!
Being tactical in politics is wise, yet burying fundamental pillars of Islam in the name of strategy is deception. Either speak of Shariah with courage, or drop the 'Islamic' label and do ordinary secular politics.

------------------------------------------------
Strategy or Sacrificing Ideals?
"Lately many groups claim to be 'Islamic' yet evade Shariah implementation claiming 'this is our strategy.' Can a strategy that loses the very ideal still be called strategy?
1. Quranic Lens: Saying one thing while doing another contradicts faith—Allah says, 'Why do you say what you do not do?' (Surah As-Saff: 2).
2. Prophetic Example: Even amid severe Meccan persecution, the Prophet (ﷺ) never compromised core Islamic demands.
3. Clarity vs Ambiguity: For an Islamic party, both destination and path must be transparent. Hiding Islam’s core spirit behind 'strategy' deceives both ordinary believers and one’s own conscience. May Allah protect us from double standards and keep us steadfast upon truth."`,
        bodyBn: `কৌশলের নামে ভণ্ডামি আর কতকাল?
নিজেদের 'ইসলামি দল' দাবি করবেন, অথচ শরীয়াহ বাস্তবায়নের কথা আসলে বলবেন 'কৌশলগত কারণে এখন বলছি না'—এই দ্বিমুখী নীতি আর কতদিন চলবে?
ইসলামে কৌশলের স্থান আছে, কিন্তু আদর্শ বিসর্জন দিয়ে চাটুকারিতার নাম কৌশল নয়। একে সরাসরি ভাষায় বলা হয় 'নিফাক' বা দ্বিমুখীতা।
আমার কিছু প্রশ্ন:
১. আদর্শ বড় নাকি ক্ষমতা?
যদি ইসলামি শাসনতন্ত্রই আপনাদের লক্ষ্য না হয়, তবে 'ইসলাম' নাম ব্যবহার করে সাধারণ মানুষের আবেগ নিয়ে খেলা করার অধিকার আপনাদের কে দিয়েছে?
২. কুরআনের আইন কি অপশনাল? 
আল্লাহ পরিষ্কার বলেছেন, "যারা আল্লাহর নাজিলকৃত বিধান অনুযায়ী বিচার-ফয়সালা করে না, তারা কাফির/জালিম/ফাসেক।" (সূরা মায়িদা)। এখানে কৌশলের অজুহাতে এড়িয়ে যাওয়ার সুযোগ কোথায়?
৩. রাসূল (সা.)-এর সুন্নাহ কী বলে? 
মক্কার কাফেররা যখন আপসের প্রস্তাব দিয়েছিল, রাসূল (সা.) কি বলেছিলেন যে "এখন কৌশলে মেনে নিই, পরে দেখা যাবে"? না, তিনি বলেছিলেন এক হাতে সূর্য আর অন্য হাতে চাঁদ এনে দিলেও তিনি সত্য থেকে সরবেন না।
------------------------------------------------
রাজনীতিতে কৌশলী হওয়া বুদ্ধিমানের কাজ, কিন্তু কৌশলের নামে ইসলামের মূল স্তম্ভগুলোকে ধামাচাপা দেওয়া স্রেফ ধোঁকাবাজি। মুখে ইসলামের বুলি আওড়ানো আর কাজে সেক্যুলারদের মতো চলা—এই মুনাফেকি আচরণ বন্ধ হওয়া উচিত। ইসলামের দোহাই দিয়ে জনগণকে বিভ্রান্ত করা বন্ধ করুন।
হয় বুক ফুলিয়ে শরীয়াহর কথা বলুন, নয়তো 'ইসলামি' তকমা ছেড়ে দিয়ে সাধারণ রাজনীতি করুন। ইসলামের লোগো ব্যবহার করে ভণ্ডামি অন্তত ঈমানদার জনতা মেনে নেবে না।

================================================

কৌশল নাকি আদর্শ বিসর্জন?
"ইদানীং লক্ষ্য করা যাচ্ছে, অনেক দল নিজেদের 'ইসলামি' দাবি করলেও শরীয়াহ বাস্তবায়নের প্রশ্নে তারা কৌশলী অবস্থান নেয় বা এড়িয়ে যায়। যখন জিজ্ঞাসা করা হয়, তখন উত্তর আসে—'এটা আমাদের কৌশল'।
কিন্তু প্রশ্ন হলো, যে কৌশলে আদর্শই হারিয়ে যায়, তাকে কি আদৌ কৌশল বলা যায়?
১. কুরআনের দৃষ্টিতে: মুখে এক বলা আর কাজে অন্যটা করা মুনাফেকের অন্যতম আলামত। আল্লাহ তায়ালা বলেন, 'তোমরা যা করো না, তা কেন বলো?' (সূরা আস-সাফ: ২)।
২. রাসূল (সা.)-এর আদর্শ: মক্কী জীবনে চরম নির্যাতনের মাঝেও রাসূল (সা.) ইসলামের মৌলিক দাবিতে কোনো আপস করেননি। তিনি 'কৌশল' হিসেবে মূর্তিপূজা বা অন্যায়ের সাথে সমঝোতা করেননি।
৩. স্পষ্টতা বনাম অস্পষ্টতা: ইসলামি রাজনীতির মূল ভিত্তি হওয়া উচিত সত্যের ওপর অটল থাকা। কৌশলের দোহাই দিয়ে শরীয়াহর চেতনাকে বিসর্জন দেওয়া প্রকারান্তরে দ্বিমুখী আচরণ।
ইসলামি দল হতে হলে লক্ষ্য এবং পথ—উভয়ই স্বচ্ছ হওয়া জরুরি। কৌশলের নাম দিয়ে ইসলামের মূল চেতনাকে আড়ালে রাখা আসলে সাধারণ মানুষের সাথে এবং নিজের ঈমানের সাথে এক ধরনের প্রতারণা।
আল্লাহ আমাদের এই দ্বিমুখী নীতি থেকে হিফাজত করুন এবং সত্যের ওপর অবিচল থাকার তৌফিক দিন।"`,
      },
      {
        id: 'jamaat-charmonai-alliance-geopolitics-full',
        badgeEn: 'Full Geopolitical Transcript & Quote',
        badgeBn: 'জোট ভাঙার নেপথ্য ও পূর্ণাঙ্গ ভূ-রাজনৈতিক ট্রান্সক্রিপ্ট',
        titleEn: 'Behind the Breakdown of the Jamaat–Charmonai Alliance: US Embassy Quote & Full Geopolitical Transcript',
        titleBn: 'জামায়াত ও চরমোনাই জোট ভাঙার নেপথ্য, ডা. তাহেরের বক্তব্য এবং পূর্ণাঙ্গ ভূ-রাজনৈতিক বিশ্লেষণ',
        authorNoteEn: 'Full Archived Transcript & Reflections (Lines 1023–1084)',
        authorNoteBn: 'সংরক্ষিত পূর্ণ ট্রান্সক্রিপ্ট ও পর্যবেক্ষণ (হুবহু পাঠ)',
        bodyEn: `How can Muslims who genuinely want Islamic rule ignore such a grave admission?
"If we had moved forward only with Islamists, this would have been branded a fundamentalist alliance. Once we brought others in, it transformed into a national alliance. Our first alliance was with Charmonai. When I went to the American Embassy, they said: 'You are with fundamentalists.' I replied: 'No problem—there is some extremism among them, and we are pulling them away from that.' They said: 'Okay, fine. Then it’s alright.'"
— Dr. Syed Abdullah Muhammad Abu Taher, Nayeb-e-Amir, Jamaat-e-Islami

------------------------------------------------
Full Geopolitical Commentary Transcript (00:00 – 06:58):
The breakup of the alliance between Jamaat-e-Islami and Charmonai Pir is far more complex than it looks on the surface—it involves not just domestic politics, but geopolitics, as leaked yesterday by Jamaat Nayeb-e-Amir Dr. Abdullah Mohammad Taher at a rally in Feni (in AB Party’s Mujibur Rahman Manju’s constituency). He stated openly that forming an alliance solely with Islami Andolan, Khelafat Majlis, and Nizam-e-Islam would be labeled a "fundamentalist bloc," so AB Party, NCP, and LDP were brought in to make it a "national alliance," and recounted telling the US Embassy they were "moving them away from extremism."

Clearly, the US Embassy disliked Jamaat’s alliance with Islami Andolan because Washington views Jamaat as a "liberal Islamic party," whereas Islami Andolan openly pledges Shariah governance—which Western diplomats oppose. Initially many blamed Islami Andolan for breaking a strong electoral bloc, yet deeper inquiry (including analyst Goutam Das and accounts from Charmonai leaders) showed that Charmonai Pir himself initiated the "all Islamic votes in one ballot box" talks with Khelafat Majlis, Bangladesh Khelafat Majlis, and Nizam-e-Islam, with Jamaat joining later.

[02:35 – 04:40] Under Western diplomatic encouragement and once NCP, AB Party, and LDP entered, Jamaat began sidelining Islami Andolan. Diplomatic cables and prior history (including Ambassador Peter Haas’s 2022–2023 outreach and October 27, 2023 embassy meeting prior to the October 28 rallies, followed now by local embassy decision-making independent of whether Biden or Trump sits in Washington) illustrate deep diplomatic engagement.

[05:57 – 06:58] Islami Andolan did not oppose anti-autocracy youth leaders of NCP, yet unilateral alliance decisions were repeatedly taken without consulting founding Islamic partners. The final breaking point came when Jamaat Amir Dr. Shafiqur Rahman announced that if the Jamaat-led bloc won, they would form a "National Government" including BNP—their primary electoral rival! Sidelined and belittled over poll percentages until they announced their exit, Islami Andolan walked away.

------------------------------------------------
Closing Reflection (Lines 1077–1084):
They drifted away from Shariah long ago—now everything is out in the open. What are supporters still waiting for?
If a group takes power in Islam’s name yet displays injustice rather than authentic Shariah, ordinary people will think "Islam came to power and THIS is what Islam looks like"—pushing the dream of genuine Khilafah or Imarat-e-Islam in Bangladesh back by two hundred years.`,
        bodyBn: `এরপরেও আমরা যারা মুসলিমরা আছি, আসলেই ইসলামকে ক্ষমতায় দেখতে চাই, শরীয়াহ আইন প্রতিষ্ঠা করতে চাই, তারা কিভাবে এত বড় গুরুতর বিষয়কে ইগনোর করতে পারি।
আপনারা কিভাবে বলেন যে জামায়াত-কে সাপোর্ট করতে, কিভাবে?
আমরা তো এখনো মৌলবাদী-দের অন্তর্ভুক্ত আছি, আসেন আপনারাও এই দলে যোগ দিন। এই ট্যাগ পাওয়া তো সৌভাগ্যের বিষয়। 

"আমরা যদি শুধু ইসলামপন্থীদের নিয়ে আগাইতাম, তাহলে এটা মৌলবাদী জোট হিসেবে চিহ্নিত হত। যখন আমরা অন্যদের নিয়ে আসতে শুরু করলাম, তখন এটা জাতীয় জোট হিসেবে রূপান্তরিত হয়েছে। আমাদের প্রথম জোট তো ছিল চরমোনাইয়ের সাথে। আমেরিকান এম্বাসীতে গেলাম, তারা বলল তোমরা তো মৌলবাদীদের সাথে আছ। আমি বললাম, সমস্যা নাই। তাদের মধ্যে কিছু এক্সট্রিমিজম আছে, তাদেরকে আমরা ওখান থেকে দূরে আনতেছি। তারা বলল- ওকে, ফাইন। তাহলে ঠিক আছে।"
— ডা. সৈয়দ আব্দুল্লাহ মুহা. আবু তাহের, নায়েবে আমির, জামায়াতে ইসলামী

------------------------------------------------
পূর্ণাঙ্গ ভূ-রাজনৈতিক বিশ্লেষণ ট্রান্সক্রিপ্ট (০০:০০ – ০৬:৫৮):
জামাত ইসলামী এবং চরমোনাইয়ের পীরের যে জোটটা ভেঙে গেল এটা আসলে আমরা আপাতদৃষ্টিতে যা দেখি তার চেয়ে অনেক জটিল বিষয়। এতে শুধু জাতীয় না, এতে কিন্তু ভূ-রাজনীতিও জড়িত। এবং যেটা গতকালকে ফাঁস করে দিলেন জামাত ইসলামের নায়েবে আমীর ডক্টর আব্দুল্লাহ মোহাম্মদ তাহের। তিনি গিয়েছিলেন ফেনীতে, এবি পার্টির মুজিবুর রহমান মঞ্জুর একটা আসনে। তো তিনি সেখানে বলতেছেন একটা পথসভায় যে, আমরা যদি ইসলামী আন্দোলন, খেলাফতে মজলিস বা নেজামে ইসলামীদেরকে নিয়ে জোট করতাম তাহলে সবাই বলত এটা মৌলবাদীদের জোট। এজন্য আমরা এবি পার্টিকে নিছি, এনসিপি কে নিছি, লিবারেল ডেমোক্রেট নিছি। এখন এটা হইছে জাতীয় জোট। তো আমি যখন মার্কিন দূতাবাস গেলাম তখন আমারে তারা বলল যে, এই তোমরা ইসলামী আন্দোলনের সঙ্গে জোট করছ, তারা তো উগ্রবাদী, মৌলবাদী। তখন আমি বললাম যে, না যারা মৌলবাদী আছে তাদেরকে আমরা সেখান থেকে সরিয়ে নেওয়ার ব্যবস্থা করতেছি। এখন সরিয়ে নেওয়ার ব্যবস্থা করতেছি বলতে কি ধরনের ব্যবস্থা এটা আমি জানি না। তো এক্ষেত্রে একটা বিষয় স্পষ্ট যে মার্কিন দূতাবাস এই যে ইসলামী আন্দোলনের সঙ্গে জামাত ইসলামের জোটটা তারা পছন্দ করতেছিল না। কারণ তারা মনে করতেছে যে জামাত ইসলাম হচ্ছে একটি লিবারেল ইসলামিক দল। কিন্তু ইসলামী আন্দোলন হচ্ছে শরিয়া ভিত্তিক ইসলামিক দল। যারা আসলে বাংলাদেশকে আফগানিস্তান বানাতে চায়। যেটা মার্কিন যুক্তরাষ্ট্রের পছন্দ হওয়ার কথা না এবং তারা বলেছেও তাই। এখানে তো জাতীয় রাজনীতি আছেই এবং ভূ-রাজনৈতিক বিষয়ও জড়িত। আসলে জাতীয় পর্যায়ে এবং ভূ-রাজনৈতিক পর্যায়ে জামাত ইসলামকে ইসলামী আন্দোলনের সঙ্গে থাকতে নিরুৎসাহিত করা হয়েছে। যখন এনসিপি এবং এবি পার্টি এবং লিবারেল ডেমোক্রেট পার্টি যোগ দিল জোটে তখন জামাত ইসলাম ইসলামী আন্দোলনকে আরও অবহেলা শুরু করল। এবং প্রথমে অনেকেই জোট ভাঙার জন্য ইসলামী আন্দোলনকে দায়ী করলেও পরে গৌতম দাস এবং চরমোনাইয়ের দায়িত্বশীলদের তথ্য থেকে স্পষ্ট হয় যে 'সকল ইসলামী ভোট এক বাক্সে' আলোচনাটা শুরুই করেছিল চরমোনাইর পীর; সেখানে খেলাফতে মজলিস, বাংলাদেশ খেলাফতে মজলিস, নেজামে ইসলাম যোগ দেওয়ার পর জামাত ইসলাম পরে যোগ দেয়।

[০২:৩৫] পশ্চিমারা ও প্রগতিশীল সমাজ বলছিল জামাত আধুনিক বিশ্বের সঙ্গে খাপ খায়, কিন্তু ইসলামী আন্দোলন ক্ষমতায় এলে শরিয়া ভিত্তিক শাসন চালু করবে—এটা হতে দেওয়া যাবে না। এনসিপি, এবি পার্টি, লিবারেল ডেমোক্রেট আসার পর জামাত শক্তি পেল যে তারা ইসলামী আন্দোলনের বিরুদ্ধে দাঁড়াতে পারবে। ফাঁস হওয়া কূটনৈতিক আলাপেও দেখা গেছে মার্কিন দূতাবাস জামাতকে বন্ধু বানাতে ও মিডিয়া কাভারেজ দিতে চায়। ২০২৩ সালের ২৮ অক্টোবর বিএনপি ৪৫ মিনিটে মাঠ ছাড়লেও জামাত মাঠে টিকে ছিল এবং ২৭ অক্টোবর ডা. তাহের মার্কিন রাষ্ট্রদূত পিটার হাসের সঙ্গে বৈঠক করেছিলেন।

[০৪:৪০] ডোনাল্ড ট্রাম্প বা বাইডেন কেন্দ্রে কে এলো তাতে বাংলাদেশের মতো ছোট দেশে স্থানীয় মার্কিন দূতাবাসের দৃষ্টিভঙ্গিতে তেমন পরিবর্তন হয় না; স্থানীয় দূতাবাসকে আলাদা সিদ্ধান্ত নেওয়ার ক্ষমতা দেওয়া থাকে, যা আগে পিটার হাস এবং পরে নতুন রাষ্ট্রদূত বেন ক্রিস্টেনসেন প্রয়োগ করেছেন।

[০৫:৫৭ – ০৬:৫৮] ইসলামী আন্দোলন এনসিপির তরুণ সংগ্রামীদের বিরুদ্ধে ছিল না, কিন্তু জোটের শরিকদের সঙ্গে কোনো আলোচনা ছাড়াই একের পর এক দল নেওয়া ও সিদ্ধান্ত চাপিয়ে দেওয়া হতে থাকে। সবচেয়ে বড় আঘাত আসে যখন জামাত আমির শফিকুর রহমান ঘোষণা দেন যে জামাত জোট ক্ষমতায় গেলে তিনি 'জাতীয় সরকার' করবেন এবং প্রধান প্রতিপক্ষ বিএনপিকেও সরকারে রাখবেন! শরিকদের একবারও জিজ্ঞেস না করে ও জরিপে ১–১.৫% ভোট বলে তুচ্ছ-তাচ্ছিল্য করায় শেষ পর্যন্ত অবহেলা সহ্য না করে ইসলামী আন্দোলন জোট ছেড়ে বেরিয়ে আসে।

------------------------------------------------
সমাপনী পর্যবেক্ষণ (লাইন্স ১০৭৭–১০৮৪):
তারা তো কবেই শরীয়াহ থেকে দূরে সড়ে গেছে, এখন তো সব কিছুই পরিষ্কার। তারপরও সমর্থকরা কিসের জন্য অপেক্ষা করছে?
জামাতে ইসলাম ক্ষমতায় যাক এটা না চাওয়ার মৌলিক কারণ হলো—তারা ক্ষমতায় গেলে মানুষ যে শাসন দেখবে ওটা আসল ইসলাম নয়; অথচ মানুষ মনে করবে 'ইসলাম ক্ষমতায় গিয়েছে' এবং ইসলামের রূপটাই বোধহয় এমনই! ফলে ভবিষ্যতে বাংলাদেশে খেলাফত বা ইমারতে ইসলামের স্বপ্ন অন্তত দুইশ বছর পিছিয়ে যাওয়ার আশঙ্কা তৈরি হবে।`,
      },
    ],
  },
  {
    id: 12,
    titleEn: 'Prophetic Infallibility (Ismah), Book Citation Verification & Refusing Takfeer',
    titleBn: 'নবীদের ইসমত (ইনশাআল্লাহ মাসআলা), মূল কিতাব যাচাইয়ের মানদণ্ড, গুজব খণ্ডন ও তাকফীর পরিহার',
    excerptEn:
      'Answering why Surah Kahf (18:23-24) on forgetting "InshaAllah" differs fundamentally from imputing flaws to Prophets, plus rules on unverified quotes, dua cards & 5:44...',
    excerptBn:
      'নবীজির ﷺ “ইনশাআল্লাহ” ভুলে যাওয়ার ঘটনা বনাম নবীদের ভুল সংক্রান্ত বইয়ের বক্তব্যের মৌলিক পার্থক্য, আনভেরিফাইড উদ্ধৃতি যাচাই, ভাইরাল কার্ড গুজব ও সূরা মায়েদা ৫:৪৪ উসূল...',
    contentEn:
      'This entry resolves four sensitive confusions that frequently circulate online: (1) Why Allah’s temporary withholding of “InshaAllah” from the Prophet ﷺ (Surah al-Kahf 18:23–24) was a legislative instruction from Allah (Tashri’i Hikmah, cf. 87:6–7) protecting his total sinlessness (Ismah)—fundamentally different from alleging greed, pride, or moral error against Prophets or Sahabah; (2) Why contested quotations attributed to modern Urdu authors (14 circulating claims) MUST be verified directly inside original Urdu print editions before ever being used as settled evidence; (3) Fact-checking viral clips such as devotional Quran/dhikr pocket cards distributed at religious gatherings versus superstition; and (4) Rejecting lay takfeer—clarifying through Ibn Abbas’s classical tafsir of Surah al-Maidah 5:44 (“Kufr duna Kufr”) and Jami at-Tirmidhi 2414 that rejecting Allah’s law in creed differs sharply from helplessness, while remembering honor for the deceased lies in sincere Dua and Isale Sawab rather than symbolic flowers.',
    contentBn:
      'সোশ্যাল মিডিয়ায় ঘুরতে থাকা চারটি অত্যন্ত সূক্ষ্ম বিভ্রান্তির দলীলভিত্তিক নিষ্পত্তি: ১. সূরা কাহাফে (১৮:২৩-২৪) নবীজির ﷺ ‘ইনশাআল্লাহ’ বলতে ভুলে যাওয়া আর কোনো লেখকের বইয়ে নবীদের বিরুদ্ধে মানবিক দুর্বলতা বা গুনাহের অভিযোগ আনা এক নয়—ইনশাআল্লাহর ঘটনাটি ছিল স্বয়ং রব্বুল আলামীনের পক্ষ থেকে উম্মাহকে বিধান শেখানোর তাশরিয়ি হিকমাত (সূরা আ’লা ৮৭:৬-৭), যাতে নবুওয়াতের কোনো ত্রুটি ছিল না; ২. যেকোনো মতবাদের লেখকের উর্দু বা আরবি বই থেকে সংকলিত স্পর্শকাতর উদ্ধৃতি মূল ছাপা কিতাব, পৃষ্ঠা ও প্রেক্ষাপট যাচাই ছাড়া প্রমাণ হিসেবে ব্যবহার করা আমাদের নীতিমালায় নিষিদ্ধ; ৩. মাহফিলের ভাইরাল কার্ডকে জাদু না বলে প্রকৃত তথ্য যাচাই (ওগুলো অবসর সময়ে দোয়া-জিকির পাঠের কার্ড ছিল) এবং শহীদদের জন্য ফুলের পরিবর্তে দোয়া ও ঈসালে সওয়াব করাই সুন্নাহ; ৪. সূরা মায়েদা ৫:৪৪ উদ্ধৃত করে সাধারণ মুসলিমকে কাফের ফতোয়া দেওয়া (তাকফীর) হারাম—কিতাব ও সুন্নাহ অস্বীকার (‘জুহুদ’) ছাড়া কেবল অক্ষমতায় আমল করতে না পারাকে ইবনে আব্বাস (রা.) ‘কুফর দুনা কুফর’ বলেছেন।',
    keyPointsEn: [
      'Divine legislative forgetting (18:23–24) leaves Prophetic Ismah spotless; imputing moral sin violates Ahlus Sunnah creed.',
      'All 14 circulated Urdu claims remain strictly queued for primary-edition Mufti verification before citation.',
      'Devotional dua/dhikr cards are not magic charms; respect the deceased via Dua & Isale Sawab, never lay takfeer (5:44 Kufr duna Kufr).',
    ],
    keyPointsBn: [
      'উম্মাহকে বিধান শেখাতে সাময়িক তাশরিয়ি বিস্মৃতি (১৮:২৩-২৪) নবীদের নিষ্পাপতা (ইসমত) ক্ষুণ্ন করে না।',
      'প্রচলিত ১৪টি উর্দু কিতাব-উদ্ধৃতি মূল ছাপা সংস্করণ ও প্রেক্ষাপট যাচাইয়ের পূর্বে প্রমাণ হিসেবে অগ্রহণযোগ্য।',
      'গুজব ছড়ানোর আগে যাচাই (তাবাইয়ুন), ফুলের বদলে দোয়া-সদকা ও সূরা মায়েদা ৫:৪৪-এ “কুফর দুনা কুফর” উসূল মানা ফরজ।',
    ],
    category: 'Adab of Ikhtilaf',
    categoryBn: 'ইখতিলাফের আদব',
    scholar: 'Dr. Abdullah Jahangir (rh.), Mufti Abdul Malek & Mufti Arif Bin Habib',
    scholarBn: 'ড. আবদুল্লাহ জাহাঙ্গীর (রহ.), মুফতি আবদুল মালেক ও মুফতি আরিফ বিন হাবিব',
    references: 26,
    complexity: 'advanced',
    date: '1447 Sha’ban',
    dateBn: '১৪৪৭ শাবান',
    timeframe: 'week',
    views: 4910,
    verdictType: 'ijma',
    boyans: [
      {
        id: 'ism-1',
        scholarNameEn: 'Mufti Abdul Malek',
        scholarNameBn: 'মুফতি আবদুল মালেক',
        scholarTitleEn: 'Aqeedah & Research Ethics',
        scholarTitleBn: 'আকীদাহ ও তাহকীক উসূল',
        quoteEn: 'Never quote second-hand accusations against an author until you open his primary original book and check context.',
        quoteBn: 'অন্যের তৈরি করা উদ্ধৃতি দেখে সিদ্ধান্ত নেবেন না—আগে মূল উর্দু বা আরবি ছাপা কিতাব খুলে পূর্বাপর প্রেক্ষাপট যাচাই করুন।',
        explanationEn: 'Teaches rigorous academic honesty (Amanah Ilmiyyah): verify page numbers, editions, and context before passing judgment.',
        explanationBn: 'ইলমি আমানতের দাবি হলো যেকোনো লেখকের বক্তব্যের সমালোচনার আগে মূল কিতাব থেকে পৃষ্ঠা ও সাদৃশ্য মিলিয়ে নেওয়া।',
        duration: '০৬:০৫',
        verdictTagEn: 'Primary Check',
        verdictTagBn: 'মূল কিতাব যাচাই',
        accentClass: 'from-emerald-950 via-stone-900 to-slate-900',
        youtubeSearchQuery: 'মুফতি আবদুল মালেক তাহকীক ও কিতাব যাচাই',
      },
      {
        id: 'ism-2',
        scholarNameEn: 'Dr. Abdullah Jahangir (rh.)',
        scholarNameBn: 'ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.)',
        scholarTitleEn: 'Islami Aqeedah & Takfeer Restraint',
        scholarTitleBn: 'আকীদাহ ও তাকফীর সতর্কতা',
        quoteEn: 'Ahlus Sunnah never declares ordinary Muslims disbelievers without clear creed denial (Juhud); read 5:44 through Ibn Abbas’s tafsir.',
        quoteBn: 'হৃদয় থেকে শরীয়াহ অস্বীকার (‘জুহুদ’) না করলে সূরা মায়েদা ৫:৪৪ দেখিয়ে সাধারণ মুসলিমকে কাফের বলা খারেজী প্রবণতা—এ থেকে সাবধান।',
        explanationEn: 'Details the classical distinction between Major Kufr (rejecting Allah’s law) and Minor Kufr (failure/inability due to context).',
        explanationBn: 'আলেমদের তাফসীর অনুযায়ী ইবনে আব্বাস (রা.)-এর “কুফর দুনা কুফর” ব্যাখ্যা তুলে ধরে সাধারণ তাকফীর থেকে সতর্ক করেন।',
        duration: '০৫:৪৮',
        verdictTagEn: 'No Lay Takfeer',
        verdictTagBn: 'তাকফীর বর্জন',
        accentClass: 'from-teal-950 via-emerald-900 to-stone-900',
        youtubeSearchQuery: 'ড. আবদুল্লাহ জাহাঙ্গীর তাকফীর ও সূরা মায়েদা ৫:৪৪',
      },
      {
        id: 'ism-3',
        scholarNameEn: 'Shaykh Ahmadullah',
        scholarNameBn: 'শায়খ আহমাদুল্লাহ',
        scholarTitleEn: 'Rumor Check & Isale Sawab',
        scholarTitleBn: 'গুজব যাচাই ও ঈসালে সওয়াব',
        quoteEn: 'Praying and giving charity reaches our deceased martyrs; placing flowers at monuments imitates non-Islamic customs.',
        quoteBn: 'শহীদ বা মৃতদের আসল সম্মান হলো দোয়া, সদকা ও ঈসালে সওয়াব—স্তম্ভে ফুল দেওয়া নয়; আর কোনো ভিডিও ছড়ানোর আগে সত্যতা যাচাই করুন।',
        explanationEn: 'Advises believers to verify viral social media claims and maintain pure Sunnah manners in commemorating departed loved ones.',
        explanationBn: 'ভাইরাল ক্লিপ দেখে মন্তব্য করার আগে বাস্তব প্রেক্ষাপট জানা এবং মৃতদের জন্য সুন্নাহসম্মত দোয়া-সদকার পথ বেছে নেওয়ার আহ্বান জানান।',
        duration: '০৩:৫৫',
        verdictTagEn: 'Verify & Pray',
        verdictTagBn: 'যাচাই ও দোয়া',
        accentClass: 'from-slate-900 via-teal-950 to-emerald-950',
        youtubeSearchQuery: 'শায়খ আহমাদুল্লাহ শহীদ মিনার ফুল দোয়া ঈসালে সওয়াব',
      },
      {
        id: 'ism-4',
        scholarNameEn: 'Mufti Arif Bin Habib',
        scholarNameBn: 'মুফতি আরিফ বিন হাবিব',
        scholarTitleEn: 'Prophetic Ismah Clarity',
        scholarTitleBn: 'নবীদের নিষ্পাপতা (ইসমত)',
        quoteEn: 'Temporary omission of “InshaAllah” (18:23) was divine legislation to teach us, leaving the Prophet’s Ismah completely immaculate.',
        quoteBn: 'সূরা কাহাফের “ইনশাআল্লাহ” বিষয়ক ঘটনা উম্মাহকে বিধান শেখানোর জন্য আল্লাহর তাশরিয়ি হিকমাত—নবুওয়াতের মর্যাদায় এতে কোনো দোষ আসে না।',
        explanationEn: 'Resolves lay confusion comparing Allah’s legislative teaching in Surah Kahf with later writers who criticized Prophets’ conduct.',
        explanationBn: 'সাধারণ মানুষ প্রায়ই উভয় বিষয়কে এক করে ফেলেন—কুরআনের তাফসীর ও আলেমদের ব্যাখ্যা অনুযায়ী সূক্ষ্ম পার্থক্য পরিষ্কার করেন।',
        duration: '০৪:৩০',
        verdictTagEn: 'Ismah Intact',
        verdictTagBn: 'ইসমতে আম্বিয়া',
        accentClass: 'from-emerald-950 via-emerald-800 to-teal-900',
        youtubeSearchQuery: 'মুফতি আরিফ বিন হাবিব নবীদের ইসমত সূরা কাহাফ',
      },
    ],
    debateThreadTitleEn: 'Full Verbatim Questions & Clarifications: Prophetic Ismah (InshaAllah), Viral Dua Cards & Surah 5:44',
    debateThreadTitleBn: 'হুবহু মৌলিক প্রশ্ন ও বিশ্লেষণ: নবীজির ﷺ ইনশাআল্লাহ মাসআলা, মাহফিলের দোয়া কার্ডের প্রকৃত ঘটনা ও সূরা মায়েদা ৫:৪৪',
    debateThreadSubtitleEn: 'Preserving Mohammad Jahid Hossen’s exact question and fact-checks alongside verified Ahle Sunnah Usul.',
    debateThreadSubtitleBn: 'Mohammad Jahid Hossen-এর হুবহু মৌলিক জিজ্ঞাসা ও ফ্যাক্ট-চেক নোট এবং আহলে সুন্নাহর দলীলভিত্তিক সমাধান।',
    debateThread: [
      {
        id: 'ism-t1',
        side: 'question',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Sincere Layman Question (Verbatim)',
        roleBn: 'একজন সাধারণ মুসলিম হিসেবে হুবহু প্রশ্ন',
        messageEn: `I want to place a personal question—which is really the question of many ordinary Muslims:\n\nThere is an incident regarding the Prophet (ﷺ) forgetting to say "InshaAllah," and here Hanafi and mainstream scholars say that "Allah caused the Prophet (ﷺ) to forget." So are Hanafi or other mainstream scholars blaming Allah to defend the Prophet (ﷺ), or are Maududi’s allegations against Prophets and this incident two completely different matters? How exactly do they differ? Verifying this thoroughly is essential!`,
        messageBn: `আমি আমার একটা মত রাখতে চাই বলতে গেলে এটা অনেক সাধারন মানুষের মত—\n\nনবিজী সাঃ এর কোনো এক ঘটনা আছে যে নবিজী ইনশা আল্লাহ বলতে ভুলে গেছেন এখন হানাফিরাই আবার এখানে বলে যে আল্লাহ নবিজীকে ভুলিয়ে রেখেছেন তো হানাফিরা বা অন্যন্য ঘরোনার আলেম কি এক্ষেত্রে মওদুদীর মতো নবিজীকে বাচাতে আল্লাহকে দোষারোপ করছে না নাকি ঐ সব গুলো মওদুদীর করা অভিযোগ আর এটা সম্পর্ন আলাদা হিসাব সেটা কিভাবে তা যাচাই বাছাই করা অত্যবশ্যকিয়।`,
      },
      {
        id: 'ism-t2',
        side: 'response',
        speakerNameEn: 'Ahle Sunnah Aqeedah & Tahqiq Panel',
        speakerNameBn: 'আহলে সুন্নাহর আকীদা ও তাহকীক জবাব',
        roleEn: 'Tashri’i Hikmah vs Moral Flaw',
        roleBn: 'তাশরিয়ি হিকমাত বনাম মানবিক দোষারোপ',
        messageEn: `This is a brilliant question, and in Aqeedah the two are worlds apart:\n1) Allah’s Legislative Wisdom (Tashri’i Hikmah — Surah al-Kahf 18:23–24 & Surah al-A’la 87:6–7): Mainstream scholars do NOT invent an excuse blaming Allah—Allah Himself declared in the Quran ("Except what Allah wills" — 87:7) that He temporarily withheld remembrance of saying "InshaAllah" so a permanent Quranic etiquette would be revealed for the entire Ummah until Qiyamah! There is zero sin, zero moral weakness, and zero blame on Allah (as Allah is the Wise Lawgiver)—Prophetic Ismah remains 100% spotless.\n2) Imputing Moral Sins to Prophets: Claiming Prophets committed sins out of human weakness, greed, or partisan passion directly contradicts Ahlus Sunnah consensus. At the same time, any 14-point list circulated online MUST first be verified directly inside original Urdu printed books before passing final judgment.`,
        messageBn: `অত্যন্ত গুরুত্বপূর্ণ প্রশ্ন—এবং আকীদার মানদণ্ডে এই দুটি বিষয় সম্পূর্ণ আলাদা হিসাব:\n১) তাশরিয়ি হিকমাত বা শরীয়ত শেখানোর ঐশী কৌশল (সূরা কাহাফ ১৮:২৩–২৪ ও সূরা আ’লা ৮৭:৬–৭): হানাফি বা মূলধারার আলেমরা নিজেরা বানিয়ে আল্লাহকে দোষ দিচ্ছেন না; বরং আল্লাহ তাআলা নিজেই কুরআনে ("ইল্লা মা শাআল্লাহ" — ৮৭:৭) জানিয়েছেন যে উম্মাহকে কেয়ামত পর্যন্ত "ইনশাআল্লাহ" বলার আদব শেখানোর হিকমতে তিনিই সাময়িকভাবে তা স্মরণ হতে দেননি। এতে না আল্লাহর কোনো দোষ হয় (কারণ তিনি প্রজ্ঞাময় বিধানদাতা), আর না নবীজির ﷺ নিষ্পাপতায় (ইসমত) বিন্দুমাত্র ত্রুটি আসে।\n২) মানবিক প্রবৃত্তি বা গুনাহ আরোপের পার্থক্য: বিপরীতে নবীদের ওপর মানবিক দুর্বলতা, লোভ, রাগ বা রেসালতের দায়িত্ব পালনে ভুল-ত্রুটি ও গুনাহের অভিযোগ চাপানো আহলে সুন্নাহর সর্বসম্মত ইসমত আকীদার পরিপন্থী। তবে ইনসাফ ও আমানতের দাবি হলো—অনলাইনে প্রচলিত ১৪টি উর্দু উদ্ধৃতি অবশ্যই মূল ছাপা কিতাব খুলে পৃষ্ঠা ও পূর্বাপর প্রেক্ষাপটসহ যাচাই করতে হবে।`,
        referenceEn: 'Surah al-Kahf 18:23–24 · Surah al-A’la 87:6–7 · Aqeedah al-Tahawiyyah',
        referenceBn: 'সূরা কাহাফ ১৮:২৩–২৪ · সূরা আ’লা ৮৭:৬–৭ · আকীদাতুত তাহাবিয়্যাহ',
      },
      {
        id: 'ism-t3',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Viral Video Fact-Check (16 Feb 2026)',
        roleBn: 'চরমোনাই মাহফিলের কার্ড নিয়ে প্রকৃত ঘটনা (হুবহু নোট)',
        timestampEn: '16 Feb 2026, 15:58',
        timestampBn: '১৬ ফেব্রুয়ারি ২০২৬, ১৫:৫৮',
        messageEn: `What was the actual incident?\nIn the viral video, special cards or small pouches are seen being distributed among attendees at the mahfil with remarks about barakah or business prosperity.\nReality: Charmonai Pir Saheb’s administration subsequently issued an official clarification:\n• It was NOT any 'magical' card.\n• It simply contained printed Quranic verses, Duas, and Dhikr.\n• Their purpose was for people to keep those Duas in their pockets and recite them during free moments.`,
        messageBn: `প্রকৃত ঘটনাটি কী ছিল?\n\nভাইরাল হওয়া ভিডিওতে দেখা যায়, মাহফিলে আগত মুরিদ বা ভক্তদের মাঝে বিশেষ কিছু কার্ড বা ছোট থলি বিতরণ করা হচ্ছে এবং বলা হচ্ছে এগুলো সাথে রাখলে বরকত হবে বা ব্যবসায় উন্নতি হবে।\n\nবাস্তবতা: চরমোনাই পীর সাহেব বা তাদের কর্তৃপক্ষ পরবর্তীতে এই বিষয়ে একটি ব্যাখ্যা দিয়েছেন। তাদের দাবি অনুযায়ী:\n• এটি কোনো 'জাদুকরী' কার্ড ছিল না।\n• এতে মূলত কুরআনের কিছু আয়াত, দোয়া এবং জিকির লেখা ছিল।\n• তাদের উদ্দেশ্য ছিল মানুষ যেন এই দোয়াগুলো পকেটে রাখে এবং অবসর সময়ে তা পাঠ করে।`,
      },
      {
        id: 'ism-t4',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen + Tafsir Usul Note',
        speakerNameBn: 'সূরা মায়েদা ৫:৪৪ মূল নোট ও মুফাসসিরগণের তাফসীর সতর্কতা',
        roleEn: 'Rejecting Kufr vs Lay Takfeer Safeguard',
        roleBn: 'শরীয়াহ অস্বীকার বনাম অক্ষমতার পার্থক্য',
        messageEn: `Archived Note (Lines 1367–1371): "If a Muslim rejects wanting Shariah law or hates being governed by Allah’s law, there is no scope to call such creed-denial Islam — Surah al-Maidah (5:44): 'Whoever does not judge by what Allah has revealed—such are the disbelievers'; Sahih Muslim: 'Whoever rejects anything of our affair (Islam) is not of us.'"\n\nScholarly Tafsir Guardrail (Ibn Abbas RA): Mainstream scholars clarify that if someone in heart and creed REJECTS (Juhud) Allah’s law or deems man-made law superior to Allah’s revelation, that is indeed major Kufr exiting Islam. However, an ordinary Muslim who believes in Shariah wholeheartedly yet lives helplessly under a non-Shariah system falls under Ibn Abbas’s (RA) narration "Kufr duna Kufr" (not major apostasy)—hence individual takfeer against ordinary Muslims is strictly prohibited.`,
        messageBn: `সংরক্ষিত মূল নোট (লাইন ১৩৬৭–১৩৭১): "যদি কোনো মুসলমান শরীয়া আইন না চায় বা শরীয়া আইনের দ্বারা শাসিত হতে না চায় (অর্থাৎ আল্লাহর বিধানকে অস্বীকার ও অপছন্দ করে)—সুরা মায়েদা (৫:৪৪): 'যারা আল্লাহর অবতীর্ণ বিধান অনুযায়ী বিচার করে না, তারাই কাফির।' হাদিস: রাসুলুল্লাহ (সা.) বলেন: 'যে ব্যক্তি আমাদের (ইসলামের) কোনো কিছু অস্বীকার করে, সে আমাদের অন্তর্ভুক্ত নয়।' (সহিহ মুসলিম)"\n\nআহলে সুন্নাহর তাফসীর ও তাকফীর সতর্কতা: রঈসুল মুফাসসিরীন হযরত ইবনে আব্বাস (রা.) ও জুমহুর আলেমগণ স্পষ্ট করেছেন—কেউ যদি আকীদাগতভাবে আল্লাহর শরীয়াহকে অস্বীকার করে, অপছন্দ করে বা মানবরচিত আইনকে উত্তম মনে করে (জুহুদ), তবে তা অবশ্যই ঈমানবিধ্বংসী বড় কুফর। কিন্তু যে সাধারণ মুসলিম শরীয়াহকে সত্য ও ফরজ মেনেও রাষ্ট্রীয় বা ব্যক্তিগত অক্ষমতায় তা চালু করতে পারছেন না, তাঁর ক্ষেত্রে এটি 'কুফর দুনা কুফর'—তাই ঢালাওভাবে সাধারণ মুসলিমকে কাফের ফতোয়া দেওয়া হারাম।`,
        referenceEn: 'Surah al-Maidah 5:44 · Sahih Muslim · Tafsir Ibn Kathir (Ibn Abbas RA)',
        referenceBn: 'সূরা মায়েদা ৫:৪৪ · সহিহ মুসলিম · তাফসীর ইবনে কাসীর (ইবনে আব্বাস রা.)',
      },
    ],
    sourceNotes: [
      {
        id: 'qawmi-opposition-to-jamaat-5-reasons-full',
        badgeEn: 'Full 5-Point Doctrinal Critique',
        badgeBn: 'পূর্ণাঙ্গ ৫-দফা আকীদা ও নীতিগত বিশ্লেষণ',
        titleEn: 'Reasons Behind Qawmi Scholars’ Opposition to Jamaat and Its Risks for Islam',
        titleBn: 'কওমি আলেমদের জামায়াত বিরোধিতার কারণ এবং ইসলামের জন্য এর ঝুঁকি (হুবহু পূর্ণ পাঠ)',
        authorNoteEn: 'Mohammad Jahid Hossen · 26 Feb 2026, 14:25',
        authorNoteBn: 'Mohammad Jahid Hossen · ২৬ ফেব্রুয়ারি ২০২৬, ১৪:২৫',
        bodyEn: `Other political parties (such as BNP or Awami League) do not claim to be religious parties directly, so people view their mistakes as political errors. Yet Jamaat-e-Islami presents itself as a 'complete Islamic party.' When a party wearing an Islamic mantle holds flawed creed or misinterprets Hadith, it poses a far graver danger to ordinary Muslims’ faith.

1. Doctrinal Deviation & Disrespect Toward the Prophets (AS):
Questions raised in Maulana Maududi’s writings regarding Prophets 'committing errors' or the completeness of their missions contradict the core creed of Ahlus Sunnah wal Jamaah. If belief in the sinlessness (Ismah) of Prophets is shaken, public trust in the entire foundation of Deen is endangered—especially when controversial books remain part of worker curricula.

2. Criticism of the Sahabah (RA):
The Companions are the trustees of Deen. Maududi Saheb criticized Companions administratively and politically in his books. According to Qawmi scholars, criticizing the Sahabah effectively undermines the transformative impact of the Prophet’s (ﷺ) own companionship (Suhbah).

3. Political Misinterpretation of Hadith & Sunnah:
Recent remarks by Jamaat Amir Dr. Shafiqur Rahman—"The Prophet (ﷺ) never forced anyone to wear attire" or promising protection even in immodest dress—misrepresent a foundational ruling. Presenting an obligatory command like Hijab (Pardah) as 'personal choice' for vote politics undermines 'Amr bil Ma'ruf wa Nahi anil Munkar' and attempts to give Islam a secular liberal shape.

4. Lack of Trustworthiness (Amanah) & Opportunism:
Under the pretext of building an 'inclusive' state, strict Islamic rulings are sidelined. Scholars hold that softening Allah’s commands out of desire for worldly power betrays true religious trust.

5. Qawmi Scholars’ Apprehension:
Scholars fear that if Jamaat gains state power, it may propagate partisan ideology at the state level and restrict dissenting mainstream scholars (including Qawmi Ulama and Tabligh workers), reflected in recent conduct toward the Khatib of Baitul Mukarram.

Conclusion — Can One Knowingly Support This?
When a Muslim sees a party questioning Prophetic Ismah, criticizing Sahabah, twisting Hadith for political gain, and leaving obligatory Hijab (as Fard as Salah) to 'personal whim,' backing that party indirectly backs those deviations. Qawmi scholars state clearly: "Unity is impossible upon doctrinal deviation." Preserving Islam’s authentic form matters far more than politics.`,
        bodyBn: `কওমি আলেমদের জামায়াত বিরোধিতার কারণ এবং ইসলামের জন্য এর ঝুঁকি

অন্যান্য রাজনৈতিক দল (যেমন বিএনপি বা আওয়ামী লীগ) নিজেদের সরাসরি ধর্মীয় দল হিসেবে দাবি করে না, তাই তাদের ভুলগুলো মানুষ রাজনৈতিক ভুল হিসেবে দেখে। কিন্তু জামায়াতে ইসলামী নিজেদের একটি 'পূর্ণাঙ্গ ইসলামি দল' হিসেবে পেশ করে। যখন একটি ইসলামি লেবাসধারী দল ভুল আকিদা পোষণ করে বা হাদিসের অপব্যাখ্যা দেয়, তখন তা সাধারণ মুসলিমদের ইমানের জন্য বেশি বিপজ্জনক হয়ে দাঁড়ায়।

১. আকিদাগত বিচ্যুতি ও আম্বিয়ায়ে কেরামের (আ.) অবমাননা:
মাওলানা মওদুদীর লেখনীতে নবীদের 'ভুল' করা বা তাঁদের 'দাওয়াতের পূর্ণতা' নিয়ে যে প্রশ্ন তোলা হয়েছে, তা আহলে সুন্নাত ওয়াল জামাতের মূল বিশ্বাসের পরিপন্থী।
বিপদ: নবীদের 'মাসুম' বা নিষ্পাপ হওয়ার আকিদা যদি নড়বড়ে হয়ে যায়, তবে পুরো দ্বীনের ভিত্তির ওপর মানুষের অবিশ্বাস তৈরি হতে পারে। জামায়াত এই বিতর্কিত কিতাবগুলোকে তাদের কর্মীদের পাঠ্যবই হিসেবে রাখায় আলেমদের আপত্তি আরও জোরালো হয়।

২. সাহাবায়ে কেরাম (রা.)-এর সমালোচনা:
সাহাবীরা হলেন দ্বীনের আমানতদার। মওদুদী সাহেব তাঁর বইয়ে সাহাবীদের প্রশাসনিক ও রাজনৈতিক সমালোচনা করেছেন। কওমি আলেমদের মতে, সাহাবীদের সমালোচনা করা মানে স্বয়ং রাসূল (সা.)-এর সোহবত বা সান্নিধ্যের প্রভাবকে অস্বীকার করা।

৩. রাসূল (সা.)-এর হাদিস ও সুন্নাহর রাজনৈতিক অপব্যাখ্যা:
সম্প্রতি আমীরে জামায়াত ডা. শফিকুর রহমানের বক্তব্য— "রাসূল (সা.) কাউকে পোশাক পরতে বাধ্য করেননি" বা "অশালীন পোশাকেও নিরাপত্তা দেওয়া হবে"—এটি ইসলামের একটি মৌলিক বিধানের অপলাপ।
বিপদ: ভোটের রাজনীতির জন্য পর্দার মতো ফরজ বিধানকে 'ব্যক্তিগত স্বাধীনতা' হিসেবে উপস্থাপন করা মূলত ইসলামের 'আমর বিল মারুফ ওয়া নাহি আনিল মুনকার' (সৎ কাজের আদেশ ও অসৎ কাজের নিষেধ) নীতিকে ধ্বংস করার নামান্তর। এটি ইসলামকে একটি 'সেকুলার' বা 'উদারপন্থী' রূপ দেওয়ার চেষ্টা, যা দ্বীনের বিকৃতি ঘটায়।

৪. আমানতদারিতার অভাব ও সুবিধাবাদ:
জামায়াত নেতারা 'ইনক্লুসিভ' বা সবাইকে নিয়ে রাষ্ট্র গড়ার দোহাই দিয়ে ইসলামের কঠোর বিধানগুলোকে এড়িয়ে যাচ্ছেন। আলেমদের মতে, যারা দুনিয়াবি ক্ষমতার লোভে আল্লাহর বিধানকে নমনীয় করে উপস্থাপন করে, তারা দ্বীনের প্রকৃত আমানতদার হতে পারে না।

৫. কওমি আলেমদের আশঙ্কা:
জামায়াত ক্ষমতায় গেলে তাদের দলীয় আকিদা (মওদুদীজম) রাষ্ট্রীয়ভাবে প্রচার করবে এবং ভিন্নমতের আলেমদের (বিশেষ করে কওমি ও তাবলিগের সাথীদের) ওপর বিধিনিষেধ আরোপ করতে পারে—এমন আশঙ্কা অমূলক নয়। বায়তুল মোকাররমের খতিবের প্রতি তাদের সাম্প্রতিক আচরণ এই আশঙ্কারই প্রতিফলন।

উপসংহার — জেনে-শুনে সাপোর্ট করা কি সম্ভব?
একজন মুসলিম যখন দেখেন যে একটি দল:
• নবীদের ইসমত (নিষ্পাপতা) নিয়ে প্রশ্ন তোলে।
• সাহাবীদের সমালোচনা করে।
• রাসূল (সা.)-এর হাদিসকে রাজনৈতিক স্বার্থে বিকৃত করে।
• পর্দার মতো ফরজ (নামায যেমন ফরজ পর্দাও ফরজ)—এই বিধান তো আল্লাহ করে দিয়েছেন, এই বিধানকে 'ব্যক্তিগত ইচ্ছা'র ওপর ছেড়ে দেয়।
তখন সেই দলকে সমর্থন করা মানে হলো তাদের এই ভ্রান্ত আকিদাগুলোকেও পরোক্ষভাবে সমর্থন দেওয়া। কওমি আলেমদের বক্তব্য স্পষ্ট— "আদর্শিক বিচ্যুতি নিয়ে ঐক্য অসম্ভব।" ইসলামের মূল রূপ রক্ষা করা রাজনীতির চেয়ে অনেক বেশি গুরুত্বপূর্ণ। তাই তারা জামায়াত থেকে দূরে থাকার এবং তাদের আকিদা সম্পর্কে সতর্ক থাকার পরামর্শ দেন।`,
      },
      {
        id: '14-urdu-book-citations-pending-audit-full',
        badgeEn: 'Verification Queue Record (14 Items)',
        badgeBn: 'মূল উর্দু কিতাব যাচাই তালিকা (পূর্ণ ১৪ দফা)',
        titleEn: '14 Circulated Urdu Book Citations Submitted for Primary Original-Edition Verification',
        titleBn: 'অন্য একজনের দেওয়া ১৪টি স্পর্শকাতর উর্দু গ্রন্থ উদ্ধৃতি (মূল ছাপা কিতাব থেকে যাচাইয়ের জন্য সংরক্ষিত)',
        authorNoteEn: 'Submitted List + Author’s Verification Caution',
        authorNoteBn: 'সংগৃহীত তালিকা ও লেখকের সতর্কবার্তা',
        warningBannerEn: 'Author’s Mandatory Verification Warning: "Someone else sent me the items below. These are extremely sensitive—their original Urdu books genuinely need rigorous page-by-page and context verification before being cited as final proof."',
        warningBannerBn: 'লেখকের জরুরি সতর্কবার্তা: "এগুলো আরেকজন লোক আমাকে দিছে। নিচের এগুলো অত্যন্ত স্পর্শকাতর—এগুলো আসলেই তার অরিজিনাল উর্দু গ্রন্থগুলো থেকে পৃষ্ঠা ও পূর্বাপর প্রেক্ষাপটসহ যাচাই-বাছাই করা একান্ত দরকার।"',
        bodyEn: `Circulated Claim List Queued for Original Urdu Print Audit (Abul A'la Maududi References to Verify):

1. Claim: All Prophets are sinners. (Cited ref to check: Tafhimat, Vol. 2, p. 57)
2. Claim: Greed, malice, stinginess, selfishness, and rivalry existed among the Prophet & Sahabah leading to defeat at Uhud. (Cited ref to check: Tafhimul Quran, Vol. 2, p. 60, Note 99)
3. Claim: One hundred years after revelation, Quranic terms changed meaning. (Cited ref to check: Four Basic Quranic Terms, pp. 14–15)
4. Claim: Our Prophet committed mistakes in fulfilling the duty of Risalah. (Cited ref to check: Tafhimul Quran, Vol. 19, p. 286, Note 4; Four Basic Quranic Terms, p. 118)
5. Claim: Keeping a beard or imitating habits exactly like the Prophet (ﷺ) is a dangerous innovation. (Cited ref to check: Rasael o Masael, Vol. 1, pp. 182–183)
6. Claim: Even strong Hadith chains yield supposition rather than absolute certainty (Yaqin). (Cited ref to check: Tarjumanul Quran, Vol. 26, Issue 3, p. 267)
7. Claim: Applying Rajm punishment where free mixing prevails is injustice. (Cited ref to check: Tafhimat, 2/281)
8. Claim: Angels correspond to what Greek and Indian polytheists took as deities. (Cited ref to check: Tajdid o Ihya-e-Deen, p. 10)
9. Claim: Prophet Adam (AS) was afflicted by human weakness. (Cited ref to check: Tafhimul Quran Urdu, 3/123)
10. Claim: Prophet Nuh (AS) drifted in thought from the demand of Deen. (Cited ref to check: Tafhimul Quran, 2/344, 3rd ed., 1964)
11. Claim: Before prophethood, a major sin occurred through Prophet Musa (AS). (Cited ref to check: Rasael o Masael, 1/31)
12. Claim: The Prophet (ﷺ) was not free of human weakness. (Cited ref to check: Tarjumanul Quran, Issue 85, p. 230; Tarjumanus Sunnah, 3/305)
13. Claim: The Noble Quran is only for guidance, not salvation directly. (Cited ref to check: Tafhimul Quran, Vol. 1, p. 321)
14. Claim: Incomplete fragment regarding Caliph Abu Bakr Siddiq’s (RA) caliphate duties. (Incomplete in source note — pending audit)`,
        bodyBn: `অন্য একজনের পাঠানো সংকলিত তালিকা (মূল উর্দু ছাপা সংস্করণ, পৃষ্ঠা ও পুরো অনুচ্ছেদ মিলিয়ে আলেমদের অডিটের জন্য সংরক্ষিত):

১। দাবি: সমস্ত নবী গোনাহগার। (উল্লিখিত রেফারেন্স যাচাইযোগ্য: তাফহীমাত ২য় খণ্ড ৫৭ পৃঃ)
২। দাবি: নবী ও সাহাবীদের মধ্যে লোভ, লালসা, ঘৃণা-বিদ্বেষ, কার্পণ্য, স্বার্থপরতা ও প্রতিহিংসা ছিল, যার ফলে ওহুদ যুদ্ধে পরাজিত হয়েছেন। (উল্লিখিত রেফারেন্স: তাফহীমুল কুরআন ২য় খণ্ড পৃঃ ৬০, ৯৯ নং টীকা)
৩। দাবি: কুরআন নাযিল হওয়ার একশত বছর পরে পরিভাষার অর্থ পরিবর্তন হয়ে গেছে। (উল্লিখিত রেফারেন্স: কুরআনের চারটি মৌলিক পরিভাষা পৃঃ ১৪ ও ১৫)
৪। দাবি: আমাদের নবী তাঁর রেসালতের দায়িত্ব আদায়ে ভুল ত্রুটি করেছেন। (উল্লিখিত রেফারেন্স: তাফহীমুল ১৯ খণ্ড পৃঃ ২৮৬, ৪নং টীকা; কুরআনের চারটি মৌলিক পরিভাষা পৃঃ ১১৮)
৫। দাবি: নবী (ﷺ)-এর মতো লম্বা দাড়ি রাখা বা অভ্যাসগত কর্ম হুবহু নকল করা মারাত্মক বিদাত ও বিকৃতি। (উল্লিখিত রেফারেন্স: রাসায়েল ও মাসায়েল ১ম খণ্ড পৃঃ ১৮২ ও ১৮৩ নং)
৬। দাবি: হাদীসের দ্বারা দৃঢ় বিশ্বাস বা ইয়াকিন রাখা যায় না। (উল্লিখিত রেফারেন্স: তরজমানুল কুরআন পৃঃ ২৬৭ খণ্ড ২৬ সংখ্যা ৩)
৭। দাবি: যে ক্ষেত্রে নর-নারীর অবাধ মেলামেশা সেক্ষেত্রে যেনার কারণে রজম শাস্তি প্রয়োগ করা জুলুম। (উল্লিখিত রেফারেন্স: তাফহীমাত ২/২৮১ — নোট: অথচ জেনাকারীদের রজম শরীয়তের স্বীকৃত বিধান)
৮। দাবি: ফেরেশতা ঐ জিনিস যাকে গ্রীক, ভারত ইত্যাদি দেশের মুশরিকরা দেব-দেবী হিসাবে স্থির করেছে। (উল্লিখিত রেফারেন্স: তাজদীদ ও ইহইয়ায়ে দীন ১০ পৃঃ)
৯। দাবি: হযরত আদম আলাইহিস সালাম মানবিক দুর্বলতায় আক্রান্ত ছিলেন। (উল্লিখিত রেফারেন্স: তাফহীমুল কুরআন উর্দু, ৩/১২৩)
১০। দাবি: হযরত নূহ আলাইহিস সালাম চিন্তাধারার দিক থেকে দীনের চাহিদা থেকে সরে গিয়েছিলেন। (উল্লিখিত রেফারেন্স: তাফহীমুল কুরআন ২/৩৪৪, ৩য় সংস্করণ, ১৯৬৪ ইং)
১১। দাবি: নবী হওয়ার পূর্বে হযরত মুসা আলাইহিস সালাম দ্বারা একটি কবীরা গুনাহ হয়েছিলো। (উল্লিখিত রেফারেন্স: রাসায়েল ও মাসায়েল ১/৩১)
১২। দাবি: মহানবী (ﷺ) মানবিক দুর্বলতা থেকে মুক্ত ছিলেন না। (উল্লিখিত রেফারেন্স: তরজমানুল কুরআন, ৮৫ সংখ্যা, ২৩০ পৃষ্ঠা; তরজমানুস সুন্নাহ ৩/৩০৫)
১৩। দাবি: কোরআনুল করীম নাজাতের জন্য নয়; নিছক হেদায়াতের জন্য। (উল্লিখিত রেফারেন্স: তাফহীমুল কোরআন ১ম খণ্ড, ৩২১ পৃষ্ঠা)
১৪। দাবি: হযরত আবু বকর সিদ্দিক রদ্বিয়াল্লাহু আনহু খিলাফতের দায়িত্ব পালনে... (মূল নোটে অসম্পূর্ণ লাইন — মূল উর্দু গ্রন্থ থেকে যাচাই সাপেক্ষে পেন্ডিং)`,
      },
    ],
  },
  {
    id: 13,
    titleEn: 'Shariah Governance Economic Roadmap (Garments & Sanctions), Hanafi Tadarruj & Alliance Boundaries',
    titleBn: 'শরিয়াহ শাসনের অর্থনৈতিক রোডম্যাপ (গার্মেন্টস-রেমিট্যান্স ও স্যাংশন), হানাফি তাদাররুজ, নারী শিক্ষা ও জোটের সীমানা',
    excerptEn:
      'Complete 10-turn exchange addressing tough real-world objections: How would an Islamic government handle Western tariffs on RMG & remittances without mineral wealth like Afghanistan? Plus principled Tadarruj, separate-shift women’s education, and issue-based coalition vs. Aqeedah unity.',
    excerptBn:
      'বাস্তবমুখী ১০ পর্বের সম্পূর্ণ বিতর্ক: আফগানিস্তানের মতো খনিজ সম্পদ না থাকা অবস্থায় গার্মেন্টস ও রেমিট্যান্স-নির্ভর অর্থনীতিতে কীভাবে ধাপে ধাপে শরিয়াহ (তাদাররুজ) বাস্তবায়ন হবে? সাথে নারী শিক্ষার নিরাপদ সমাধান, জোট-সমঝোতা বনাম আকিদা এবং উগ্রপন্থার দ্বিচারিতা।',
    contentEn: `When discussing establishing Shariah governance in a trade-dependent economy like Bangladesh, sincere critics often ask hard macroeconomic questions instead of rejecting Islam outright. This complete 10-turn exchange (with every argument preserved verbatim) confronts those questions directly:

1. Authentic Fiqhi Gradualism (Tadarruj) vs. Compromising Shariah:
Under Hanafi jurisprudence and Siyasah Shariyyah, dismantling national economic stability overnight without viable alternatives harms human livelihood (Hifz al-Mal & Hifz al-Nafs). Following Caliph Umar ibn Abdul Aziz (rh.), true Tadarruj reforms structures phased step-by-step *within* Shariah limits—never normalizing un-Islamic free-mixing or suspending Shariah principles altogether.

2. Tariffs, Garments, Remittances & Trade Realism:
Muslim countries like Saudi Arabia, Qatar, and the UAE trade hundreds of billions with Western nations while enforcing Shariah laws; sanctions stem from diplomatic hostility rather than Islamic law itself. Still, because Bangladesh lacks oil reserves and trillion-dollar minerals, Islamic movements must present an economist-backed blueprint covering interest-free LCs, diversified Asian/Middle Eastern export corridors, and ethical corruption-free administration—while placing ultimate trust in Allah (ar-Razzaq).

3. Women’s Education Without Compromising Pardah:
Islam strictly forbids immodest free-mixing, never female education itself. Rather than halting university study, the principled roadmap establishes modesty policies immediately alongside separate female shifts and dedicated campuses—building on existing networks of Qawmi female institutions.

4. Issue-Based Electoral Understanding vs. Doctrinal Unity:
Seat discussions do not equal doctrinal endorsement. When allies sideline core ideals or ignore consultation, stepping away is moral responsibility—and lawful diplomatic travel proves constitutional, peaceful engagement.`,
    contentBn: `বাংলাদেশের মতো গার্মেন্টস ও রেমিট্যান্স-নির্ভর অর্থনীতিতে শরিয়াহভিত্তিক শাসনব্যবস্থা কীভাবে বাস্তবায়িত হবে—তা নিয়ে সাধারণ মানুষের মনে থাকা সবচেয়ে বাস্তবসম্মত অর্থনৈতিক, কূটনৈতিক ও সামাজিক প্রশ্নগুলোর পূর্ণাঙ্গ উত্তর এই সম্পূর্ণ ১০ পর্বের সংলাপে উঠে এসেছে:

১. হানাফি ফিকহ ও তাদাররুজ (শরিয়াহর ভেতরে থেকে ধাপে ধাপে বাস্তবায়ন):
আকস্মিক বিশৃঙ্খলা সৃষ্টি করে জনজীবন বিপদে ফেলা ইসলামের নীতি নয়। খলিফা উমর ইবনে আব্দুল আজিজ (রহ.)-এর শাসনপদ্ধতির আলোকে অর্থনীতি সচল রেখে, বিকল্প তৈরি করে ধাপে ধাপে আইন প্রয়োগ করাই হলো আসল 'তাদাররুজ'। তবে এর নামে বেপর্দা বা মৌলিক বিধানের সাথে আপস করা 'শরিয়াহর বাইরে গিয়ে ধাপে ধাপে'—যা আলেমরা প্রত্যাখ্যান করেন।

২. গার্মেন্টস, রেমিট্যান্স ও অর্থনৈতিক রোডম্যাপ:
সৌদি আরব, কাতার বা আমিরাত শরিয়াহ মেনেই পশ্চিমা বিশ্বের সাথে শত শত বিলিয়ন ডলারের বাণিজ্য করছে। তবে বাংলাদেশের যেহেতু আফগানিস্তানের মতো খনিজ বা মধ্যপ্রাচ্যের মতো তেল নেই, তাই আলেমদের পাশাপাশি দক্ষ অর্থনীতিবিদদের নিয়ে সুদমুক্ত এলসি (LC), মধ্যপ্রাচ্য-এশিয়ায় বাজার সম্প্রসারণ ও দুর্নীতিমুক্ত প্রশাসনের স্পষ্ট রোডম্যাপ তুলে ধরা জরুরি—এবং রিজিকের মালিক হিসেবে একমাত্র আল্লাহ তাআলার ওপর তাওয়াক্কুল রাখা।

৩. নারী শিক্ষা ও পর্দার বাস্তব সমাধান:
ইসলামে নারী শিক্ষা হারাম নয়, হারাম হলো বেপর্দা সহশিক্ষা। ক্ষমতায় গেলে মেয়েদের শিক্ষা বন্ধ নয়, বরং শালীনতা ও পর্দার নীতিমালা চালু করে ধাপে ধাপে আলাদা শিফট ও পৃথক ক্যাম্পাস গড়ে তোলাই বাস্তব সমাধান—যেভাবে হাজার হাজার কওমি মহিলা মাদরাসায় লক্ষ লক্ষ মেয়ে পর্দার সাথে শিক্ষা নিচ্ছে।

৪. আকিদাগত ঐক্য বনাম নির্বাচনী সমঝোতা ও দ্বিচারিতা:
ইস্যুভিত্তিক নির্বাচনী সমঝোতা মানেই আকিদাগত ঐক্য নয়; আর জোট আলোচনায় শরিকদের উপেক্ষা ও মৌলিক আদর্শ জলাঞ্জলি দেওয়ার পরিস্থিতি তৈরি হলে সরে আসাই ঈমানি দায়িত্ব। বৈধ আমেরিকা সফর প্রমাণ করে এটি নিয়মতান্ত্রিক শান্তিপূর্ণ আন্দোলন—তাই রাজনৈতিক স্বার্থে 'উগ্রপন্থী' তকমা দেওয়া দ্বিচারিতা।`,
    keyPointsEn: [
      'Hanafi Tadarruj reforms national economics step-by-step within Shariah without causing chaos',
      'Garments & remittance security requires a pre-published economist blueprint + interest-free LCs',
      'Afghanistan’s 40M population & mineral reserves differ structurally from Bangladesh’s RMG economy',
      'Women’s education is never banned—solved cleanly via modesty norms, separate shifts & campuses',
      'Electoral seat-sharing ≠ doctrinal creed unity; peaceful diplomacy refutes "extremist" labels',
    ],
    keyPointsBn: [
      'রাতারাতি বিশৃঙ্খলা নয়—শরিয়াহর গণ্ডির ভেতরে থেকে ধাপে ধাপে সংস্কারই প্রকৃত ফিকহি তাদাররুজ',
      'গার্মেন্টস ও রেমিট্যান্স সুরক্ষায় সুদমুক্ত এলসি, কূটনীতি ও অর্থনীতিবিদদের সমন্বয়ে স্পষ্ট ব্লু-প্রিন্ট জরুরি',
      'আফগানিস্তানের খনিজ ও জনসংখ্যা বাংলাদেশের থেকে ভিন্ন, তাই হুবহু আফগান মডেল বাংলাদেশে চলবে না',
      'নারী শিক্ষা বন্ধ নয়—পর্দার নীতিমালা, পৃথক শিফট ও আলাদা ক্যাম্পাসের মাধ্যমে পূর্ণ শিক্ষার সুযোগ',
      'আকিদাগত ঐক্য বনাম নির্বাচনী সমঝোতা আলাদা বিষয়; আলোচনায় অবহেলা ও আদর্শহীনতায় সরে আসাই দায়িত্ব',
    ],
    category: 'Gradual Implementation',
    categoryBn: 'ক্রমান্বয়ে বাস্তবায়ন',
    scholar: 'Mohammad Jahid Hossen, Mohammad Foysal Rahman & Sheikh Sadi Khan',
    scholarBn: 'মোহাম্মদ জাহিদ হোসেন, ফয়সাল রহমান ও শেখ সাদী খাঁন',
    references: 11,
    complexity: 'advanced',
    date: 'Recent Debate',
    dateBn: 'নতুন বিতর্ক (সংকলিত)',
    timeframe: 'week',
    views: 3120,
    verdictType: 'jumhur',
    bannerImage: '/images/archive/economics-balance.svg',
    debateThreadTitleEn: 'Full 10-Turn Verbatim Debate: Shariah Economy, Gradualism & Alliance Geopolitics',
    debateThreadTitleBn: 'সম্পূর্ণ ১০ পর্বের হুবহু বিতর্ক: শরিয়াহ অর্থনীতি, তাদাররুজ, নারী শিক্ষা ও জোটের সীমানা',
    debateThreadSubtitleEn:
      'Every challenge, economic question, reference link, and newly added clarification reproduced verbatim.',
    debateThreadSubtitleBn:
      'পোস্টের চ্যালেঞ্জ, গার্মেন্টস/রেমিট্যান্স স্যাংশন প্রশ্ন, হানাফি তাদাররুজ, জোট ভেঙে যাওয়ার নেপথ্য ও নতুন সংযোজিত লাইনসহ সম্পূর্ণ হুবহু টেক্সট।',
    debateThread: [
      {
        id: 'eco-t1',
        side: 'question',
        speakerNameEn: 'Challenge Post & Mohammad Foysal Rahman',
        speakerNameBn: 'মূল পোস্ট ও Mohammad Foysal Rahman',
        roleEn: 'Economic Reality & Sanctions Challenge',
        roleBn: 'অর্থনৈতিক বাস্তবতা ও স্যাংশন প্রশ্ন',
        timestampEn: '1d',
        timestampBn: '১ দিন আগে',
        messageEn: `Post Context: "We are agents of neither Awami League, BNP, nor anyone else—we are solely servants/agents of Allah. Whoever dares after such a clear declaration before hundreds of thousands is invited to accept Pir Saheb Charmonai’s challenge."

Mohammad Foysal Rahman:
"This claim that they will immediately implement full Shariah upon taking power sounds nice. But there are realities: our entire economy relies on America and Europe—remittances and garments. If we enforce Shariah, they will impose sanctions and hike tariffs. What happens to the economy then? Charmonai supporters have no answer. A friend said why not run like Afghanistan. I pointed out Afghanistan still suffers food crises despite vast mineral resources, and their economy isn't dependent on the US and Europe, whereas Bangladesh has no major minerals. That friend had no answer. So there are only two outcomes: either Charmonai won't enforce Shariah immediately upon taking power (deceiving the public), or if they do, how will they solve this crisis overnight? I'd benefit from someone explaining this clearly."`,
        messageBn: `মূল পোস্ট: "আমরা আওয়ামিলীগ,বিএনপি কিংবা কারোরই দালাল নই। আমরা একমাত্র আল্লাহর দালাল। লক্ষ লক্ষ মানুষের সামনে এমন স্পষ্ট ঘোষণা দেওয়ার পরও কারো বুকের পাঠা থাকলে পীর সাহেব চরমোনাই'র চ্যালেঞ্জ গ্রহণ করার আহবান রইলো।"

Mohammad Foysal Rahman:
এই যে হুজুর বলে যে তারা ক্ষমতায় আসলে পরিপূর্ণ সাথেসাথে শরীয়াহ কায়েম করবে সুন্দর কথা।
কিন্তু এখানে কিছু বিষয় আছে যেমন আমাদের অর্থনীতি পুরা নির্ভর করে আমেরিকা ও ইউরোপের উপর।
রেমিটেন্স আর গার্মেন্টস। যদি শরীয়াহ কায়েম করতে যাই তাহলে তারা sanction ও ট্যারিফ বাড়িয়ে দিবে।সেই ক্ষেত্রে অর্থনীতির কি হবে ।
এই ক্ষেত্রে চরমোনাই ওয়ালা কিছু বলতে পারে না। এক বন্ধু বলেছিল কেন আফগানিস্তান এর মত চলবে।
পরে বলছিলাম আফগানিস্তান এ এখনো খাবারের সংকট আছে যদিও তাদের বিশাল খনিজ সম্পদ আছে।ওদের অর্থনীতি আমেরিকা ও ইউরোপের উপর নির্ভরশীল নয়। অন্যদিকে বাংলাদেশের কোনো বড় খনিজসম্পদ নাই।
সেই বন্ধু আর কোনো জবাব দিতে পারে নাই।
এখন এই ক্ষেত্রে দুইটাই উত্তর আছে।
হয় চরমোনাই ক্ষমতাও আসলে সাথে সাথে শরীয়াহ কায়েম করবে না সেটা হইলে, তাহলে তারা জনগন কে ধোঁকা দিচ্ছে।
আর যদি আসে তাহলে উক্ত সমস্যা রাতারাতি কিভাবে সমাধান করবে।
এই ব্যাপারটা সুন্দর মত কেউ বুঝিয়ে বললে উপকৃত হতাম।`,
      },
      {
        id: 'eco-t2',
        side: 'response',
        speakerNameEn: 'Muhammad Sheikh Sadi Khan',
        speakerNameBn: 'মুহাম্মদ শেখ সাদী খাঁন. (পোস্ট লেখক)',
        roleEn: 'Post Author',
        roleBn: 'পোস্ট লেখক',
        timestampEn: '1d',
        timestampBn: '১ দিন আগে',
        messageEn: 'Mohammad Foysal Rahman — Wealth can still be earned within Shariah, even when dealing with different countries.',
        messageBn: 'Mohammad Foysal Rahman অর্থ শরিয়াহের ভেতরেও কামাই করা যায়। সেটা ভিন্ন দেশ হলেও।',
      },
      {
        id: 'eco-t3',
        side: 'question',
        speakerNameEn: 'Mohammad Foysal Rahman',
        speakerNameBn: 'Mohammad Foysal Rahman',
        roleEn: 'Presses for Trade Roadmap',
        roleBn: 'সুনির্দিষ্ট রোডম্যাপ দাবি',
        timestampEn: '1d',
        timestampBn: '১ দিন আগে',
        messageEn: 'Muhammad Sheikh Sadi Khan — That’s exactly the point: what is the roadmap? What concrete solution have you devised for sanctions in the garments and remittance sectors? Kindly state that.',
        messageBn: 'মুহাম্মদ শেখ সাদী খাঁন. সেটাই তো রোডম্যাপ টা কি। আপনি গার্মেন্টস আর রেমিট্যান্স সেক্টর এর sanction এর জন্য কি উপায় বের করে রেখেছেন। Kindly সেটা বলেন।',
      },
      {
        id: 'eco-t4',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: '3-Point Hanafi & Economic Analysis',
        roleBn: 'তিন দফা ফিকহি ও অর্থনৈতিক বিশ্লেষণ',
        timestampEn: '1d',
        timestampBn: '১ দিন আগে',
        messageEn: `Brother Foysal’s question is completely realistic. Simply saying "we will establish Shariah" won’t keep an economy of 170 million people running; a clear roadmap is essential for major sectors like garments and remittances. Examining Islamic law, global trade, and Afghanistan’s reality together gives this picture:

1. Overnight Shariah or Gradualism? (Hanafi Fiqh Principle):
Islam has no rule calling for shattering an economy overnight and endangering people. Hanafi jurisprudence and Islamic statecraft rest upon "Tadarruj" (gradual implementation) and protecting human life and livelihood. Even Caliph Umar ibn Abdul Aziz (rh.) did not abolish all prior systems in a single day, because imposing sudden disruption without building alternatives creates chaos. Phased Shariah implementation while keeping the economy functional is not deceiving people—it is the Islamic rule itself.

2. Do the US and Europe impose sanctions merely because Shariah exists?
Not at all. Saudi Arabia, Qatar, and the UAE enforce Shariah law while conducting hundreds of billions of dollars in trade with America and Europe. Western sanctions stem primarily from diplomatic failure or extremist policies. Because we lack oil or mineral wealth like them, before seeking power we must show how trade relations with Europe and America will remain intact while expanding Middle Eastern and Asian markets and introducing interest-free LCs.

3. What is the reality of today’s Taliban and Afghanistan?
Since taking power, the Taliban reduced official corruption and opium cultivation nearly to zero, abolished interest while stabilizing their currency better than many Asian nations, built massive canals with domestic funds, and signed mineral contracts with China and Russia. Even so, due to international non-recognition and lack of banking access (SWIFT) tied to controversies over women’s education and employment restrictions (much amplified in biased reporting), they face severe hurdles. Moreover, they have 40 million people and trillion-dollar minerals underground—which Bangladesh does not. So the exact Afghan model cannot be copied in Bangladesh.

Bottom line: As Brother Foysal rightly noted, a one-line slogan won’t solve this. To earn public trust, Islamic parties must bring skilled economists alongside scholars to unveil a realistic blueprint for garments, banking, and foreign trade. Ultimately our duty is sound planning and sincere effort within Shariah—because the Owner of sustenance (Rizq) is Allah Ta'ala alone, not America or Europe. If we stand by truth and prepare realistically, Allah will open blessed alternative doors of provision, InshaAllah.`,
        messageBn: `ফয়সাল ভাইয়ের প্রশ্নটা একদম বাস্তবসম্মত। শুধু "শরিয়াহ কায়েম করব" বললেই তো আর ১৭ কোটি মানুষের অর্থনীতি চলবে না; গার্মেন্টস আর রেমিট্যান্সের মতো বড় খাতগুলো কীভাবে সামলানো হবে, সেটার পরিষ্কার রোডম্যাপ থাকা জরুরি।
তবে ইসলামি আইন, বিশ্ব অর্থনীতি আর আমরা যদি আফগানিস্তানের বাস্তবতা মিলিয়ে দেখি, তাহলে বিষয়টা এমন:
১. রাতারাতি শরিয়াহ নাকি ধাপে ধাপে? (হানাফি ফিকহের নিয়ম)
ইসলামে অর্থনৈতিক ব্যবস্থা একদিনে ভেঙে দিয়ে মানুষকে বিপদে ফেলার নিয়ম নেই। হানাফি ফিকহ ও ইসলামি রাষ্ট্রনীতির মূল কথাই হলো ‘তাদাররুজ’ (ধাপে ধাপে বাস্তবায়ন) এবং মানুষের জীবিকা ও জানমাল রক্ষা করা। স্বয়ং খলিফা উমর ইবনে আব্দুল আজিজ (রহ.)-ও একদিনে সব প্রথা বাতিল করেননি, কারণ বিকল্প তৈরি না করে হঠাৎ কিছু চাপিয়ে দিলে দেশে বিশৃঙ্খলা তৈরি হয়। তাই অর্থনীতি সচল রেখে ধাপে ধাপে শরিয়াহ চালু করা জনগণকে ধোঁকা দেওয়া নয়, বরং এটাই ইসলামি নিয়ম।
২. শরিয়াহ থাকলেই কি আমেরিকা-ইউরোপ স্যাংশন দেয়?
মোটেও না। সৌদি আরব, কাতার বা আমিরাত শরিয়াহ আইন মেনেই আমেরিকা-ইউরোপের সাথে শত শত বিলিয়ন ডলারের ব্যবসা করছে। পশ্চিমা বিশ্ব স্যাংশন দেয় মূলত কূটনৈতিক ব্যর্থতা বা চরমপন্থী নীতির কারণে। তবে আমাদের যেহেতু ওদের মতো তেল বা খনিজ সম্পদ নেই, তাই ক্ষমতায় যাওয়ার আগেই দেখাতে হবে—কীভাবে ইউরোপ-আমেরিকার সাথে বাণিজ্যিক সম্পর্ক ঠিক রেখে মধ্যপ্রাচ্য ও এশিয়ার বাজার বাড়ানো হবে এবং সুদমুক্ত এলসি (LC) চালু করা হবে।
৩. বর্তমান তালেবান ও আফগানিস্তানের বাস্তবতা কী?
তালেবান ক্ষমতায় এসে সরকারি দুর্নীতি ও আফিম চাষ প্রায় শূন্যে নামিয়ে এনেছে, সুদ বন্ধ করে নিজেদের মুদ্রার মান এশিয়ার অনেক দেশের চেয়ে স্থিতিশীল রেখেছে এবং নিজস্ব অর্থে বিশাল খাল খনন ও চীন-রাশিয়ার সাথে খনিজ চুক্তি করছে। তারপরও নারী শিক্ষা ও কর্মসংস্থানের কড়াকড়ির (যদিও এগুলো সব মিথ্যা নিউজ) এর কারণে আন্তর্জাতিক স্বীকৃতি ও ব্যাংকিং নেটওয়ার্ক (SWIFT) না থাকায় তারা বড় সংকটে আছে। তাছাড়া ওদের জনসংখ্যা মাত্র ৪ কোটি আর মাটির নিচে ট্রিলিয়ন ডলারের খনিজ আছে—যা বাংলাদেশের নেই। তাই বাংলাদেশে হুবহু আফগান মডেল চলবে না।
আসল কথা হলো: ফয়সাল ভাই যেমনটা বলেছেন, এক লাইনের উত্তরে এই সমস্যার সমাধান হবে না। মানুষের আস্থা পেতে হলে ইসলামি দলগুলোর উচিত আলেমদের পাশাপাশি দক্ষ অর্থনীতিবিদদের নিয়ে গার্মেন্টস, ব্যাংকিং ও বৈদেশিক বাণিজ্যের একটা বাস্তবসম্মত ব্লু-প্রিন্ট সামনে আনা।
আর দিনশেষে আমাদের কাজ হলো শরিয়াহ মেনে সঠিক পরিকল্পনা ও সর্বোচ্চ চেষ্টা করে যাওয়া—কারণ রিজিকের মালিক আমেরিকা বা ইউরোপ নয়, বরং একমাত্র আল্লাহ তাআলা। আমরা যদি সত্য ও ন্যায়ের পথে থেকে বাস্তবসম্মত প্রস্তুতি নিতে পারি, তবে আল্লাহই আমাদের জন্য বিকল্প ও বরকতময় রিজিকের দরজা খুলে দেবেন, ইনশাআল্লাহ।`,
        referenceEn: 'Hanafi Usul (Tadarruj) · Caliph Umar ibn Abdul Aziz (rh.) · Siyasah Shariyyah',
        referenceBn: 'হানাফি উসূল (তাদাররুজ) · খলিফা উমর ইবনে আব্দুল আজিজ (রহ.) · তাওয়াক্কুল ও অর্থনৈতিক পরিকল্পনা',
      },
      {
        id: 'eco-t5',
        side: 'question',
        speakerNameEn: 'Mohammad Foysal Rahman',
        speakerNameBn: 'Mohammad Foysal Rahman',
        roleEn: 'Points Out Post Rhetoric vs. Gradualism',
        roleBn: 'পোস্টের দাবি বনাম ধাপে ধাপে নীতি',
        timestampEn: '1d',
        timestampBn: '১ দিন আগে',
        messageEn: 'Mohammad Jahid Hossen — Well said. An extensive discussion on the roadmap and methodology you outlined is essential. Here you yourself acknowledged gradual implementation. Yet the brother who posted this does not believe in gradual steps—what they have always told people is immediate enforcement. In fact, anyone talking about gradual steps gets called a hypocrite, ignorant, or jahil by them.',
        messageBn: 'Mohammad Jahid Hossen সুন্দর বলেছেন।আপনি যা বলেছেন সেটা নিয়ে আলোচনা, কি রোডম্যাপ হওয়া উচিত সেটা নিয়ে বিস্তর আলোচনা ও কর্মপদ্ধতি থাকা জরুরি।\nএখানে আপনি নিজেও স্বীকার করেছেন ধাপে ধাপে। কিন্তু যেই ভাই পোস্ট দিছে তারা তো ধাপে ধাপে বিশ্বাসী না, তারা সাথে সাথে বিশ্বাসী এটাই তো জনগণ কে বলে আসছে তারা।\nউল্টা কেউ ধাপে ধাপে কথা বললে সে মুনাফিক, মূর্খ, জাহেল এদের কাছে থেকেই শোনা যায়।',
      },
      {
        id: 'eco-t6',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Two Opposite Meanings of "Gradualism"',
        roleBn: 'দুই ধরনের ‘ধাপে ধাপে’-র মাঝে মৌলিক পার্থক্য',
        timestampEn: '1d',
        timestampBn: '১ দিন আগে',
        messageEn: `Here there is a massive difference in intent and kind between two types of "gradualism"—which is why scholars strictly oppose one form of it:

1. Gradualism WITHIN Shariah (True Tadarruj):
What Charmonai and Haqqani scholars mean is: standing firm on Shariah principles and transforming state and economic structures step by step strictly inside Shariah boundaries. That is Islamic Tadarruj. Look at Afghanistan’s Taliban—personally and collectively they adhere to fundamental Shariah rulings while phasing in governance and economics inside Shariah law. Gradually enacting and implementing laws under Shariah is itself part of Shariah.

2. "Gradualism" OUTSIDE Shariah (What is opposed):
What Jamaat-e-Islami and similar groups in Bangladesh mean by "gradualism" or strategy is the exact opposite—stepping outside Shariah and compromising foundational Islamic obligations. For example, many of their leaders, even their Amir, are seen freely mixing with non-mahram women or advocating "removing discrimination" with unveiled mixed gatherings—whereas Islam strictly commands lowering one’s gaze immediately even after an accidental glance. Beyond this single example, they have explicitly declared they will govern under the existing system, not enforce Shariah law.

Bottom line: Those who do not practice foundational Shariah commands personally and seek power outside Shariah boundaries can never establish Shariah. Implementing laws progressively in light of reality inside Shariah boundaries is the authentic Islamic method—whereas scholars reject a compromising "gradualism" that sidelines Shariah.`,
        messageBn: `এখানে আসলে ‘ধাপে ধাপে’ বলার ধরন এবং উদ্দেশ্যের মধ্যে একটা বিশাল পার্থক্য আছে—যে কারণে আলেমরা এক ধরনের ‘ধাপে ধাপে’ নীতির কঠোর বিরোধিতা করেন। বিষয়টা দুটি দিক থেকে দেখলে পরিষ্কার হবে:

১. শরিয়াহর ভেতরে থেকে ধাপে ধাপে (প্রকৃত তাদাররুজ):
চরমোনাই বা হক্কানি আলেমরা যেটা মিন করেন, সেটা হলো—শরিয়াহর মূলনীতিতে অটল থেকে, শরিয়াহর গণ্ডির ভেতরে থেকেই রাষ্ট্রীয় ও অর্থনৈতিক কাঠামো ধীরে ধীরে পরিবর্তন করা। ইসলামি রাষ্ট্রনীতির 'তাদাররুজ' মানে এটাই।
যেমন বর্তমান আফগানিস্তানের তালেবানকে দেখুন—তারা নিজেরা ব্যক্তিগত ও সামষ্টিকভাবে শরিয়াহর মৌলিক বিধানগুলো পুরোপুরি মেনে চলেছেন এবং শরিয়াহর নিয়মের ভেতরে থেকেই ধাপে ধাপে রাষ্ট্রব্যবস্থা ও অর্থনীতি সাজাচ্ছেন। শরিয়াহর অধীনে থেকে এভাবে ধীরে ধীরে আইন প্রণয়ন ও বাস্তবায়ন করাটাও শরিয়াহরই অংশ।

২. শরিয়াহর বাইরে গিয়ে ‘ধাপে ধাপে’ (যেটার বিরোধিতা করা হয়):
কিন্তু বাংলাদেশে জামায়াতে ইসলামীসহ কিছু দল যে ‘ধাপে ধাপে’ বা কৌশলের কথা বলে, সেটা পুরোপুরি উল্টো—অর্থাৎ শরিয়াহর বাইরে থেকে, ইসলামের মৌলিক বিধানের সাথে আপস করে আগানো।
উদাহরণস্বরূপ, তাদের ব্যক্তিগত পর্যায়ের অনেক নেতা, এমনকি তাদের আমিরকেও দেখা যায় নন-মাহরাম নারীদের সাথে অবাধে মিশছেন বা নারীদের সামনে রেখে ‘বৈষম্য দূর’ করার কথা বলছেন—অথচ ইসলামে কোনো বেগানা নারীর দিকে হঠাৎ চোখ পড়ে গেলে সাথে সাথে দৃষ্টি নামিয়ে নেওয়ার কঠোর নির্দেশ দেওয়া হয়েছে। এটি তো মাত্র একটি উদাহরণ, এমন আরও বহু বিষয় আছে। তাছাড়া তারা সরাসরি বলেও দিয়েছেন যে তারা প্রচলিত ব্যবস্থাতেই চলবেন, শরিয়াহ আইন চালু করবেন না।

মূলকথা হলো:
যারা নিজেরাই ব্যক্তিগত জীবনে শরিয়াহর মৌলিক বিধান মানেন না এবং শরিয়াহর বাইরে গিয়ে ক্ষমতায় যেতে চান, তাদের দিয়ে কখনোই শরিয়াহ কায়েম সম্ভব নয়।
শরিয়াহর গণ্ডির ভেতরে থেকে বাস্তবতার নিরিখে ধীরে ধীরে আইন প্রয়োগ করাটাই হলো প্রকৃত ইসলামি পদ্ধতি—আর শরিয়াহ বাদ দিয়ে আপসকামী ‘ধাপে ধাপে’ নীতির কথাই আলেমরা প্রত্যাখ্যান করেন।`,
      },
      {
        id: 'eco-t7',
        side: 'question',
        speakerNameEn: 'Mohammad Foysal Rahman',
        speakerNameBn: 'Mohammad Foysal Rahman',
        roleEn: 'Counter-Examples on Co-Ed, Deoband, Cadres & Alliance',
        roleBn: 'সহশিক্ষা, দেওবন্দ, কর্মী-নেতা ও জোট-র‍োডম্যাপ নিয়ে পাল্টা প্রশ্ন',
        timestampEn: '1d',
        timestampBn: '১ দিন আগে',
        messageEn: `You just brought back the very issues you ruled out earlier. For instance, when Afghanistan strengthened ties with India, despite their request, Indian female journalists entered and questioned them—so wasn't their own rule broken too? You shouldn't compare Bangladesh with Afghanistan: they halted women's higher education (claiming reform first). Would Charmonai do that too, and would the public accept it? Even Deoband scholars have been photographed on stages with non-mahram women in India. If you call those unintentional, how do you label Jamaat Amir's case intentional?

As for grassroots cadres, every party has flawed followers—in my own area, a Charmonai follower built a one-story house selling cannabis; would you blame Charmonai for that? BNP openly declared they don't believe in Shariah—honest rather than deceptive. Jamaat openly stated they won't apply Shariah immediately, aiming for a welfare state first to build understanding and economic self-reliance—that is their roadmap.

Consider a real-world dilemma: co-education with free mixing is haram in Islam. If Charmonai gains power, could they immediately ban higher education like Afghanistan? That government wouldn't survive one day! And if you delay it, you allow operating outside core Shariah. How do you get out of this dilemma? Also, if Charmonai thought Jamaat was so flawed, why negotiate an alliance and haggle for seats until the very end? Where is Charmonai's clear economic, diplomatic, and cultural roadmap? We can discuss in inbox too if needed.`,
        messageBn: `Mohammad Jahid Hossen আপনি তো সেই সমস্যায় তো আবার টেনে আনলেন। যেমন আফগানিস্তান এর সাথে ভারত যখন সম্পর্ক জোরদার করছে সেখানে আফগানিস্তান এর request করার পরও ভারতের নারী সাংবাদিক তাদের সামনে এসে প্রশ্ন করছে। এই ক্ষেত্রে তো তাইলে তাদের ও নীতি ভেঙে গেলো।
আফগানিস্তান এর সাথে আমাদের তুলনা করলে হবে না। আফগানিস্তান এসে নারীদের উচ্চশিক্ষা বন্ধ করেছে যদিও তারা দাবি করে কিছু সংস্কার করে তারা চালু করবে । চরমোনাই ও কি সেটা করবে আর সবচেয়ে বড় কথা জনগণ সেটা মেনে নিবে কিনা।
দেওবন্দ এর আলেমদের সাথেও নন মাহরাম মহিলাদের একই মঞ্চে দেখা গেছে ভারতে।
এখানে আপনি যদি বলেন এটা অনিচ্ছাকৃত তাহলে জামাতের আমির এর বেলায় সেটা আপনি ইচ্ছাকৃত বলবেন কিভাবে।
এখন আপনি বলতে পারেন কর্মীদের মধ্যেও দেখা যায় ,এদিক দিয়ে সব দলের কর্মীরাও আছে যাদের মধ্যে প্রচুর fault আছে। যেমন আমার এলাকার চরমোনাই এর এক মুরিদ গাজা বেচে 1 তালা বাসা বানিয়েছে। এর জন্য কি আপনি চরমোনাই কে দোষ দিবেন।
যেমন বিএনপি তারা বলেই নিছে, তারা শরীয়াহ আইনে বিশ্বাসী না, সত্য বলেছে মিথ্যার আশ্রয় নেয় নি।
আর জামাত স্বীকার করেই নিয়েছে, যে তারা শরীয়াহ সাথে সাথে apply করবে না, কল্যাণ মূলক রাষ্ট্র বানানো তাদের লক্ষ্য। পরে মানুষকে আরো বুঝের মাধ্যমে শরীয়াহ apply করবে। তার জন্য আগে নিজদের অর্থনীতি স্বয়ংসম্পূর্ণ হতে হবে।
এইটা হলো তাদের রোডম্যাপ।
কিন্তু আপনি আমাকে প্রথমে আলোচনা ও আফগানিস্তান আর আমাদের পরিস্থিতি এক না, সেটা বললেও পরবর্তীতে আফগানিস্তান এর উদাহরণ টেনে আনার যৌক্তিকতা বুঝতে পারছি না।
বাস্তবমুখী একটা সমস্যার কথা বলি, যেমন ইসলামে নারী পুরুষ একসাথে বসে বেপর্দায় সহশিক্ষা গ্রহণ করা হারাম। সে ক্ষেত্রে চরমোনাই ক্ষমতা পেলে সে কি পারবে আফগানিস্তান এর মত সাথে সাথে কোনো এক পক্ষের উচ্চশিক্ষা বন্ধ করে দিতে। এই ঘোষণা দিলে সরকার এক দিনও টিকবে না এটাই বাস্তবতা।
এখন আপনি এখানে ধাপে ধাপে বললে তো ইসলামের মূলনীতির বাইরে গিয়ে এটা চলার অনুমতি দিতে হবে। এই জটিল সমস্যা থেকে আপনি কীভাবে বের হবেন।
তার উপর সবচেয়ে বড় কথা চরমোনাই যদি আসলেই জামাত কে এত খারাপ মনে করত তাহলে জোট কেনো করলো আর আসন নিয়ে কেনো লাস্ট পর্যন্ত দেন দরবার চালিয়ে নিলো। কারণ জামাত তো শুরু থেকেই সেটা বলে আসছে।
জামাতের রোডম্যাপ নিয়ে আপনার আপত্তি থাকতেই পারে কিন্তু চরমোনাই দের তো কোনো রোডম্যাপ টাই দেখা যাচ্ছে না। কারণ তারা অর্থনৈতিক, কূটনৈতিক, ইসলাম নিষিদ্ধ দিবস পালন, বিধর্মীও সংস্কৃতি এগুলো কে কীভাবে হ্যান্ডেল করবে।
আপনি যে বলছেন মূলনীতি ঠিক রেখে সেগুলো apply করবে চরমোনাই তাইলে সেই রোডম্যাপ টা বা পরিকল্পনা অবশ্যই থাকবে আপনাদের যেটা মানুষ বুঝবে।
দরকার হলে ইনবক্স এ এই বিষয়ে আমরা আলোচনা করতে পারি।`,
      },
      {
        id: 'eco-t8',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: 'Clarifying Co-Ed Solution, Coalitions & Geopolitics',
        roleBn: 'সহশিক্ষা সমাধান, জোটের নেপথ্য ও ভৌগোলিক বাস্তবতা',
        timestampEn: '1d',
        timestampBn: '১ দিন আগে',
        messageEn: `Brother, you read my Afghanistan point from two different contexts as contradictory: economically our structure differs, yet ideologically they stay inside Shariah while organizing gradually, unlike those who compromise core rulings.

Unintentional entry of female journalists in India or stage incidents at Deoband were outside organizers' control—and they explicitly asked women not to come. By contrast, Jamaat doesn't even issue that prohibition; the top leadership openly attends un-veiled mixed events instead of warning against it. Likewise, a follower's private sin of selling cannabis is never endorsed by the party—personal sin of a follower is different from ideological compromise by top leadership.

The solution to co-education is straightforward: higher education for women is NOT haram in Islam—immodest free-mixing is. So without shutting down education, introducing separate shifts or separate campuses allows study to continue, Shariah to be honored, and governance to stay stable! Meanwhile, Afghanistan temporarily suspended higher education for security reasons—even Dr. Zakir Naik saw no fault in prioritizing security before resuming education.

Regarding seat negotiations: electoral seat discussions do not mean doctrinal unity. Neglect by Jamaat’s liaison committee and unilateral decision-making bypassing allies led Charmonai to stay out (see clip: https://www.facebook.com/reel/1150268914627848). Plus Abu Taher openly told US officials who asked about Islamists among their partners that they would "handle/remove" that issue. Still, I fully agree with your point that clear blueprints on economy, banking, and diplomacy should be presented plainly alongside manifestos.`,
        messageBn: `ভাই, আপনি আমার আগের কথাটার মূল জায়গাটা একটু ভিন্নভাবে নিয়েছেন। আমি দুটো আলাদা প্রেক্ষাপটে আফগানিস্তানের কথা বলেছিলাম—অর্থনৈতিক কাঠামোর দিক থেকে ওদের সাথে আমাদের তুলনা চলবে না, কিন্তু আদর্শিক জায়গা থেকে ওরা শরিয়াহর ভেতরে থেকেই ধাপে ধাপে সব সাজাচ্ছে। আর আমাদের এখানে অনেকে শরিয়াহর বাইরে গিয়ে, মৌলিক বিধানের সাথে আপস করে ধাপে ধাপে আগানোর কথা বলেন—দুটো এক হিসাব নয়।
ভারতে সংবাদ সম্মেলনে নারী সাংবাদিক ঢুকে পড়া বা দেওবন্দের ঘটনাগুলো অনিচ্ছাকৃত ও নিয়ন্ত্রণের বাইরের বিষয়; তাছাড়া তারা নিজেদের জায়গা থেকে নিষেধও করেছিলেন যেন নারীরা না আসেন। কিন্তু জামায়াত তো এই নিষেধটুকুও করে না, বরং আমির নিজেই প্রকাশ্যে বেপর্দা পরিবেশে অংশগ্রহণ করেন—অথচ তাঁর উচিত ছিল এ ব্যাপারে সবাইকে সতর্ক করা। আর আপনার এলাকার যে মুরিদ গাঁজা বেচে বাড়ি করেছে, তার দায় তো দল নেবে না; কারণ দল হারামকে সমর্থন করে না। কর্মীদের ব্যক্তিগত দোষ আর শীর্ষ নেতৃত্বের আদর্শিক আপস এক জিনিস নয়।
সহশিক্ষার সমাধানও খুব সহজ। ইসলামে নারীদের উচ্চশিক্ষা হারাম নয়, হারাম হলো বেপর্দা মেলামেশা। তাই শিক্ষা বন্ধ না করে ধাপে ধাপে আলাদা শিফট বা আলাদা ক্যাম্পাস করে দিলেই পড়াশোনাও চলবে, শরিয়াহও মানা হবে, সরকারও টিকবে। এটাই শরিয়াহর ভেতরে থেকে বাস্তব সমাধান। আর আফগানিস্তানের পরিস্থিতি মাথায় রেখেই তারা আপাতত নিরাপত্তার স্বার্থে নারীদের উচ্চশিক্ষা বন্ধ রেখেছে—ডা. জাকির নায়েকও এখানে কোনো ভুল দেখেননি। কারণ শিক্ষার চেয়ে নিরাপত্তা আগে; নিরাপত্তা নিশ্চিত করেই তারপর উচ্চশিক্ষা।
আর নির্বাচনের সময় আসন সমঝোতা বা জোটের আলোচনা মানেই আদর্শিক ঐক্য নয়। জামায়াত নেতাদের ও লিয়াজোঁ কমিটির অবহেলা, এবং শরিকদের বাদ দিয়ে একতরফাভাবে নিজেদের সব সিদ্ধান্ত নিয়ে নেওয়াসহ আরও অনেক বিষয় মিলিয়েই শেষ পর্যন্ত চরমোনাই সেই জোটে যায়নি। চাইলে এই ভিডিওটা দেখতে পারেন: https://www.facebook.com/reel/1150268914627848 । তাছাড়া জামায়াতের আবু তাহের সাহেবও তো প্রকাশ্যেই বলেছেন যে, আমেরিকা থেকে যখন জিজ্ঞেস করা হয়েছিল 'আপনাদের সাথে তো অনেক ইসলামপন্থী লোক আছে, তাদের কী করবেন?'—তখন তিনি উত্তর দিয়েছিলেন যে তারা সেটার ব্যবস্থা করবেন বা সরিয়ে দেবেন। এই ঘটনা ও ইতিহাসগুলো হয়তো আপনার চোখে পড়েনি; সবকিছু ভালোভাবে দেখে, পড়ে ও বুঝে নিরপেক্ষভাবে চিন্তা করলেই আসল চিত্রটা পরিষ্কার হয়ে যাবে।
তবে আপনার এই কথাটা একদম ঠিক যে—অর্থনীতি, ব্যাংকিং ও কূটনীতির রোডম্যাপটা ইশতেহারের পাশাপাশি সাধারণ মানুষের সামনে আরও স্পষ্টভাবে তুলে ধরা উচিত।`,
        referenceEn: 'Coalition Record: facebook.com/reel/1150268914627848 · Dr. Zakir Naik on Security & Education',
        referenceBn: 'জোটের নেপথ্য ক্লিপ ও ড. জাকির নায়েক · শরীয়াহসম্মত পৃথক ক্যাম্পাস/শিফট',
      },
      {
        id: 'eco-t9',
        side: 'question',
        speakerNameEn: 'Mohammad Foysal Rahman',
        speakerNameBn: 'Mohammad Foysal Rahman',
        roleEn: 'Follow-Up on Family Pardah, College Clip & US Visa',
        roleBn: 'পর্দা, কলেজ-ক্লিপ, ৮০ আসন ও মার্কিন ভিসা প্রসঙ্গ',
        timestampEn: '22h',
        timestampBn: '২২ ঘণ্টা আগে',
        messageEn: `If Jamaat Amir didn't value pardah, his own wife and daughters wouldn't observe full pardah—from what I know his family observes it, and they acknowledge forced non-Islamic pressures, though leaders certainly have negligence where more caution is needed. Meanwhile, creating separate educational shifts also takes time—during that transition you cannot pause girls' higher education on pretexts. Also, I heard a clip of late Charmonai Pir saying: "Whoever has a TV at home or whose daughter attends college, I am not his Pir" (https://www.facebook.com/share/v/1923Lo3cnu/)—please clarify Pir Saheb's stance on women's higher education!

Also, larger vote-banks naturally anchor alliances (like BNP); if Charmonai previously had 96% deposit loss, how could they claim 80 seats—and why talk seat-sharing at all with a party whose Maududi creed you later call anti-Sahabah? I saw Abu Taher's clip too where he called Jamaat a "moderate Islamic party" rejecting extremism—and if Charmonai were extremist, Pir Saheb wouldn't have gotten a US visa recently either. My sincere advice as a Muslim brother: publish a clear, accessible roadmap answering ordinary citizens' questions. Feel free to inbox anytime, thank you.`,
        messageBn: `Mohammad Jahid Hossen জামাতের আমির যদি বেপর্দা কে দাম নাই দিতো তাহলে তার ফ্যামিলির স্ত্রী, মেয়েদের তো পর্দা করতো না।
যতদূর জানি তার ফ্যামিলি পর্দা মেইনটেইন করে।
তারা অনেক নন ইসলামিক পরিস্থিতির স্বীকার এই কথা তারা তাদের আলোচনায় স্বীকার ও করে।
তবুও তাদের কিছু গাফিলতি আছে তাদের আরও বেশি সতর্ক থাকা উচিত। আমি অনেক জামাত এর ভাইদের চিনি যারা নিজেরা পর্দা মেইনটেইন করে, এবং অপরকেও বলে। যদিও তাদের কিছু নেতাদের গাফিলতি আছে। যেখানে তাদের সতর্ক হওয়া উচিত আরোও যেহেতু তারা ইসলামিক রাজনীতিতে বিশ্বাসী।
এখন আসি আপনি যেভাবে বলে দিচ্ছেন এর সমাধান খুব সহজ। এটা কাগজে কলমে সহজ মনে হলেও বাস্তবে তেমন না। এই যে আলাদা আলাদা শিফট যেটার সমাধান আপনি বল্লেন সেটাও সম্ভব হবে না সাথে সাথে সময় নিয়ে করতে হবে।
কিন্তু ততদিন কি করবেন নিরাপত্তার অজুহাতে আপনি মেয়েদের উচ্চশিক্ষা বন্ধ করতে পারবেন না।
চরমোনাই হুজুর এর বয়ানে শুনছি তার আব্বাজান নাকি বলত যার ঘরে টিভি থাকে, যার মেয়ে কলেজে পড়ে আমি তার পীর না, সে আমার মুরিদ না।
https://www.facebook.com/share/v/1923Lo3cnu/
তাইলে মেয়েদের উচ্চশিক্ষা ব্যাপারে পীর সাহেবের অবস্থান কি সেটা স্পষ্ট করুন।
আর এইটা স্বাভাবিক নয়কি যাদের ভোটব্যাঙ্ক বেশি থাকে তারাই মূলত জোটের প্রধান মুখ থাকে।
বিএনপির এর দিকে তাকান, বিএনপিতে শরীক দল থাকলেও সেখানে মুখ বিএনপি নিজেই।
চরমোনাই এর তো ওই লেভেল এর ভোট ব্যাংক নাই তাইলে তারা কীভাবে 80 আসন দাবি করে। যেখানে তার দেওয়া প্রার্থীর 96 শতাংশ লোকের জামানত নাকি বাজেয়াপ্ত হয়েছে। এইগুলো বাদ দিলেও আর্দশিক ঐক্য নেই বুঝলাম কিন্তু জোট ভাঙার পর দেখি জামাত এর আকিদা নাকি মওদুদীর আকিদা যিনি নাকি নবী সাহাবী বিদ্বেষী চরমোনাই এর দাবি মতে। তাইলে এমন নবী সাহাবী বিদ্বেষী দল এর সাথে নির্বাচনী সমঝোতার কথাই উঠে আসবে কেনো তাইলে।
আমি আবু তাহের এর ওই ক্লিপ দেখেছি সেখানে সে নিজদের মডারেট ইসলামিক দল হিসেবে পরিচয় ও দিয়েছে। তার কথা ছিল আমেরিকা নাকি বলেছিল আপনাদের মধ্যে তো উগ্রপন্থী লোক আছে সেই ব্যাপারে সে নাকি বলেছে তারা বিষয়টি দেখবে, কোনো উগ্রপন্থা তারা গ্রহণ করবে না। চরমোনাই যদি উগ্রপন্থী দল হয় তাহলে কিছুদিন আগে পীর সাহেব আমেরিকা ভ্রমণ করলেন কিভাবে। তাকে তো আমেরিকার ভিসা দেওয়ারই কথা না।
যাক ভাই মুসলিম ভাই হিসেবে পরামর্শ থাকবে আপনারা বিস্তারিত ও সহজবোধ্য একটা রোডম্যাপ দেখান যেখানে সাধারণ মানুষদের জিজ্ঞাসা গুলোর সমাধান পাওয়া যাবে।
এর পর যদি আপনার বিস্তারিত আলোচনা করতে চান তাইলে ইনবক্স এ knock দিয়েন।
ধন্যবাদ`,
        referenceEn: 'Video Clip Reference: facebook.com/share/v/1923Lo3cnu/',
        referenceBn: 'ভিডিও ক্লিপ রেফারেন্স: https://www.facebook.com/share/v/1923Lo3cnu/',
      },
      {
        id: 'eco-t10',
        side: 'response',
        speakerNameEn: 'Mohammad Jahid Hossen',
        speakerNameBn: 'Mohammad Jahid Hossen',
        roleEn: '4-Point Final Synthesis & Website Announcement',
        roleBn: 'চূড়ান্ত ৪-দফা সমন্বয় ও নতুন সংযোজিত ব্যাখ্যা',
        timestampEn: '24m',
        timestampBn: '২৪ মিনিট আগে',
        messageEn: `Mohammad Foysal Rahman:
1. Personal family pardah is praiseworthy, yet a top leader's private deeds differ from normalizing immodest public party environments under "removing discrimination"—that is our core objection.

2. Charmonai Pir Saheb’s position on girls' higher education is completely clear: Islam poses zero barrier to women’s education—the barrier is immodest co-education. Late Pir Saheb (rh.) spoke against the immodest, un-Islamic college climate of that era. Today hundreds of thousands of girls study highest religious and general curricula in full modesty across thousands of Qawmi female madrasas including Charmonai. Taking power never means closing education—it means enforcing modesty policies immediately while phasing in separate campuses or shifts.

3. Coalition vs. Aqeedah must be viewed separately: "doctrinal unity" and "issue-based electoral understanding" are distinct, with historical precedents. Yet when talks force sacrificing foundational ideals, stepping away is an obligation of Iman. As for vote banks: measuring current grassroots support by Awami League-era one-sided or night-time rigged polls is flawed; recent City Corporation polls and nationwide grassroots backing show Islami Andolan’s real strength. At that time Islami Andolan’s leaders and workers tried extensively to hold discussions with Jamaat, yet none of them responded. Where you are given no respect or value, why would you stay there??

4. On Abu Taher’s clip: as you yourself observed, Pir Saheb legally visited the US, proving Charmonai is peaceful and constitutional, never extremist. Branding fellow Islamic movements as "extremists" to satisfy foreigners is nothing but political hypocrisy.

Finally, your roadmap suggestion for ordinary citizens' questions is great. Hopefully policymakers present it even more clearly—and under my own personal initiative, an Islamic website (Ummah Thoughts) is launching very soon, InshaAllah, providing evidence-based answers to hundreds of such contemporary and Shariah questions.`,
        messageBn: `Mohammad Foysal Rahman
জামায়াতের আমিরের পরিবার ব্যক্তিগতভাবে পর্দা করেন—এটা অবশ্যই প্রশংসনীয়। কিন্তু একটি ইসলামি দলের শীর্ষ নেতার ব্যক্তিগত আমল আর জনসম্মুখে আদর্শিক অবস্থান এক বিষয় নয়। কোনো বিশেষ পরিস্থিতিতে বাধ্য হয়ে পড়া এক জিনিস, আর দলীয় প্রোগ্রামে প্রকাশ্যে বেপর্দা পরিবেশ তৈরি করে সেটিকে ‘বৈষম্য দূর করা’র নামে স্বাভাবিক করে ফেলা আরেক জিনিস। মূলত এই জায়গাটাতেই আমাদের আপত্তি।

দ্বিতীয়ত, মেয়েদের উচ্চশিক্ষার ব্যাপারে চরমোনাই পীর সাহেবের অবস্থান একদম পরিষ্কার—ইসলামে নারীদের শিক্ষার কোনো বাধা নেই, বাধা হলো বেপর্দা সহশিক্ষায়। মরহুম পীর সাহেব (রহ.) তখনকার প্রচলিত বেপর্দা ও অনৈসলামিক পরিবেশের বিরুদ্ধেই ওই কথা বলেছিলেন। আজও চরমোনাইসহ দেশের হাজার হাজার কওমি মহিলা মাদ্রাসায় লক্ষ লক্ষ মেয়ে পূর্ণ পর্দার সাথে সর্বোচ্চ দ্বীনি ও সাধারণ শিক্ষায় শিক্ষিত হচ্ছে। আর ক্ষমতায় গেলে শিক্ষা বন্ধ করার প্রশ্নই আসে না; বরং শুরুতেই শালীনতা ও পর্দার নীতিমালা চালু করে ধাপে ধাপে আলাদা ক্যাম্পাস বা শিফট তৈরি করাই হলো বাস্তবসম্মত সমাধান।

তৃতীয়ত, জোট আর আকিদার বিষয়টি একটু আলাদা করে দেখা দরকার। ইসলামি রাজনীতিতে ‘আকিদাগত ঐক্য’ আর ‘ইস্যুভিত্তিক নির্বাচনী সমঝোতা’ এক নয়—বৃহত্তর স্বার্থে ভিন্ন মতের দলের সাথেও নির্বাচনী সমঝোতা হতে পারে, যেমনটি ইসলামের ইতিহাসেও নজির আছে। কিন্তু সমঝোতার নামে যখন মৌলিক আদর্শকে জলাঞ্জলি দেওয়ার পরিস্থিতি তৈরি হয়, তখন সেখান থেকে সরে আসাই ঈমানি দায়িত্ব। আর ভোটব্যাংকের কথা যদি বলেন—আওয়ামী লীগের আমলের একতরফা বা রাতের ভোটের হিসাব দিয়ে এখনকার মাঠ মাপা ঠিক হবে না। সাম্প্রতিক সিটি করপোরেশন নির্বাচনগুলো এবং সারা দেশের মাঠপর্যায়ের জনসমর্থন দেখলেই বোঝা যায়, এককভাবে ইসলামী আন্দোলনের ভোটব্যাংক এখন কোন পর্যায়ে আছে। সে সময় ইসলামি আন্দোলন এর নেতা কর্মীরা জামায়েতের সাতে আলাপা-আলোচন করার অনেক চেষ্টা করেছেন তারা কেউ সারা দেয় নি। যেখানে আপনার দাম নেই সেখানে আপনি থাকবেন কেনো??

সবশেষে আবু তাহের সাহেবের ক্লিপের প্রসঙ্গ—আপনি নিজেই বললেন পীর সাহেব বৈধভাবে আমেরিকা সফর করে এসেছেন, যা প্রমাণ করে চরমোনাই কোনো উগ্রপন্থী দল নয়, বরং নিয়মতান্ত্রিক ও শান্তিপূর্ণ একটি আন্দোলন। কিন্তু বিদেশিদের খুশি করতে নিজ দেশের ইসলামি দলগুলোকে ‘উগ্রপন্থী’ তকমা দিয়ে সামলানোর আশ্বাস দেওয়াটা রাজনৈতিক দ্বিচারিতা ছাড়া কিছু নয়।

যাক ভাই, সাধারণ মানুষের জিজ্ঞাসাগুলোর সহজ সমাধান ও রোডম্যাপের পরামর্শটা দারুণ। আশা করি দলীয় নীতিনির্ধারকরাও বিষয়টি আরও স্পষ্টভাবে সামনে আনবেন। পাশাপাশি আমার ব্যক্তিগত উদ্যোগেও খুব শীঘ্রই ইনশাআল্লাহ একটি ইসলামিক ওয়েবসাইট চালু হতে যাচ্ছে, যেখানে সাধারণ মানুষের মনে ঘুরপাক খাওয়া এমন শত শত সমসাময়িক ও শরয়ি জিজ্ঞাসার দলিলভিত্তিক জবাব দেওয়া হবে।`,
        referenceEn: 'Surah An-Nur 24:30 · Qawmi Female Madrasas · Constitutional Diplomacy · Ummah Thoughts Vision',
        referenceBn: 'সূরা আন-নূর ২৪:৩০ · কওমি মহিলা মাদরাসা মডেল · সাংবিধানিক কূটনীতি · উম্মাহ থটস ভিশন',
      },
    ],
    boyans: [
      {
        id: 'eco-1',
        scholarNameEn: 'Mufti Taqi Usmani',
        scholarNameBn: 'মুফতি তাকি উসমানী',
        scholarTitleEn: 'President, Darul Uloom Karachi',
        scholarTitleBn: 'বিশিষ্ট ইসলামী অর্থনীতিবিদ ও ফকীহ',
        quoteEn:
          'Islamic economic governance replaces exploitative interest with transparent trade finance and asset-backed LCs.',
        quoteBn:
          'ইসলামী অর্থব্যবস্থা সুদি শোষণের বদলে স্বচ্ছ ব্যবসায়িক অর্থায়ন, হালাল এলসি এবং জনকল্যাণমূলক নীতি প্রতিষ্ঠা করে।',
        explanationEn: 'Foundational blueprint for interest-free international trade & banking transitions.',
        explanationBn: 'সুদমুক্ত আন্তর্জাতিক বাণিজ্য, এলসি এবং ব্যাংকিং রূপান্তরের বাস্তবসম্মত ফিকহি রূপরেখা।',
        duration: '১৬:৪০',
        verdictTagEn: 'Islamic Economics',
        verdictTagBn: 'সুদমুক্ত অর্থনীতি',
        accentClass: 'from-emerald-950 via-emerald-900 to-teal-900',
        youtubeSearchQuery: 'Mufti Taqi Usmani Islamic banking economics trade baytul mal',
      },
      {
        id: 'eco-2',
        scholarNameEn: 'Dr. Abdullah Jahangir (rh.)',
        scholarNameBn: 'ড. আব্দুল্লাহ জাহাঙ্গীর (রহ.)',
        scholarTitleEn: 'Former Professor, Islamic University Kushtia',
        scholarTitleBn: 'অধ্যাপক ও গবেষক আলেম',
        quoteEn:
          'Reforming society gradually according to prophetic wisdom requires patience, education, and protecting citizens from chaos.',
        quoteBn:
          'নবীসুলভ প্রজ্ঞায় সমাজ সংস্কারের জন্য তাড়াহুড়ো নয়—শিক্ষা, ধৈর্য ও বিশৃঙ্খলা থেকে জনগণকে বাঁচিয়ে ধাপে ধাপে অগ্রসর হওয়া জরুরি।',
        explanationEn: 'Why Tadarruj preserves both Shariah principles and social stability.',
        explanationBn: 'কেন ফিকহি তাদাররুজ শরিয়াহর মূলনীতি এবং রাষ্ট্রীয় স্থিতিশীলতা উভয়কেই সুরক্ষিত রাখে।',
        duration: '১২:৫৫',
        verdictTagEn: 'Tadarruj & Hikmah',
        verdictTagBn: 'তাদাররুজ ও প্রজ্ঞা',
        accentClass: 'from-amber-950 via-stone-900 to-emerald-950',
        youtubeSearchQuery: 'Dr Abdullah Jahangir islamic state gradual reform hikmah',
      },
      {
        id: 'eco-3',
        scholarNameEn: 'Mufti Abdul Malek',
        scholarNameBn: 'মুফতি আব্দুল মালেক',
        scholarTitleEn: 'Khatib, Baitul Mukarram',
        scholarTitleBn: 'খতীব, বায়তুল মোকাররম',
        quoteEn:
          'Women’s pursuit of sacred and beneficial knowledge in modest, segregated settings is deeply rooted in Islamic tradition.',
        quoteBn:
          'পূর্ণ পর্দা ও নিরাপদ পরিবেশে নারীদের দ্বীনি ও প্রয়োজনীয় উচ্চশিক্ষা অর্জন ইসলামী ঐতিহ্যেরই অবিচ্ছেদ্য অংশ।',
        explanationEn: 'Distinguishing the prohibition of free-mixing from the encouragement of female learning.',
        explanationBn: 'বেপর্দা সহশিক্ষার নিষেধাজ্ঞা এবং পর্দার ভেতর নারীদের উচ্চশিক্ষার উৎসাহের পার্থক্য।',
        duration: '১১:১০',
        verdictTagEn: 'Pardah & Education',
        verdictTagBn: 'পর্দা ও নারী শিক্ষা',
        accentClass: 'from-teal-950 via-emerald-900 to-slate-900',
        youtubeSearchQuery: 'Mufti Abdul Malek women education pardah islamic jurisprudence',
      },
      {
        id: 'eco-4',
        scholarNameEn: 'Mufti Arif Bin Habib',
        scholarNameBn: 'মুফতি আরিফ বিন হাবিব',
        scholarTitleEn: 'Scholar & Researcher',
        scholarTitleBn: 'গবেষক আলেম ও আলোচক',
        quoteEn:
          'Tactical political coordination cannot override doctrinal accountability or turn public compromise into a permanent norm.',
        quoteBn:
          'কৌশলগত নির্বাচনী সমঝোতা কখনোই আকিদার জবাবদিহিতা ও শরিয়াহর মূলনীতির চেয়ে বড় হতে পারে না।',
        explanationEn: 'Clarifying issue-based electoral coordination versus doctrinal compromise.',
        explanationBn: 'ইস্যুভিত্তিক নির্বাচনী সমঝোতা এবং আদর্শিক আপসের সুস্পষ্ট সীমারেখা বিশ্লেষণ।',
        duration: '১৪:২০',
        verdictTagEn: 'Alliance Limits',
        verdictTagBn: 'জোট ও আকিদার সীমা',
        accentClass: 'from-slate-900 via-emerald-950 to-amber-950',
        youtubeSearchQuery: 'Mufti Arif Bin Habib islamic politics aqeedah coalition limits',
      },
    ],
  },
];
