'use client';

import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  RefreshCw,
  Copy,
  Check,
  BookOpen,
  MessageCircle,
  Compass,
  Quote,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';

type WisdomType = 'quran' | 'hadith' | 'scholar';
type MaximCategory = 'all' | 'faith' | 'leadership' | 'strategy' | 'awakening';

interface WisdomEntry {
  arabic: string;
  translationEn: string;
  translationBn: string;
  source: string;
  sourceBn: string;
  type: WisdomType;
}

interface VerbatimMaxim {
  id: string;
  category: Exclude<MaximCategory, 'all'>;
  tagBn: string;
  tagEn: string;
  textBn: string;
  textEn: string;
  sourceBn: string;
  sourceEn: string;
}

const wisdomItems: WisdomEntry[] = [
  {
    arabic: 'وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا',
    translationEn: 'And hold firmly to the rope of Allah all together and do not become divided.',
    translationBn: 'আর তোমরা সকলে মিলে আল্লাহর রজ্জু দৃঢ়ভাবে ধারণ করো এবং পরস্পর বিচ্ছিন্ন হয়ো না।',
    source: 'Surah Ali Imran, 3:103',
    sourceBn: 'সূরা আলে ইমরান, ৩:১০৩',
    type: 'quran',
  },
  {
    arabic: 'الْجَمَاعَةُ مَا وَافَقَ الْحَقَّ وَإِنْ كُنْتَ وَحْدَكَ',
    translationEn: 'Even if you are all alone upon the truth, you alone are an entire party.',
    translationBn: 'সত্যের উপর যদি তুমি একজনও হও, তবে তুমি একাই একটি দল।',
    source: 'Imam Ahmad (rh.) · Abdullah ibn Mas’ud (RA)',
    sourceBn: 'ইমাম আহমদ রহ. (হযরত ইবনে মাসউদ রা.)',
    type: 'scholar',
  },
  {
    arabic: 'مَنِ الْتَمَسَ رِضَا اللَّهِ بِسَخَطِ النَّاسِ كَفَاهُ اللَّهُ مُؤْنَةَ النَّاسِ',
    translationEn:
      'Whoever seeks Allah’s pleasure even if people are displeased, Allah suffices him against people’s harm; whoever displeases Allah to please people, Allah leaves him to the people.',
    translationBn:
      'যে ব্যক্তি মানুষকে অসন্তুষ্ট করে আল্লাহর সন্তুষ্টি খোঁজে, আল্লাহ তার জন্য মানুষের কষ্টের বিপরীতে যথেষ্ট হয়ে যান। আর যে ব্যক্তি আল্লাহকে অসন্তুষ্ট করে মানুষের সন্তুষ্টি খোঁজে, আল্লাহ তাকে মানুষের হাতেই সোপর্দ করে দেন।',
    source: 'Jami at-Tirmidhi, 2414',
    sourceBn: 'তিরমিজি: ২৪১৪',
    type: 'hadith',
  },
  {
    arabic: 'الْكِبْرُ بَطَرُ الْحَقِّ وَغَمْطُ النَّاسِ',
    translationEn:
      'Refusing to accept the truth despite knowing it is stubbornness and arrogance—a manifestation of inner blindness and moral inferiority.',
    translationBn:
      'সত্য জানা সত্ত্বেও তা মেনে না নেওয়া হলো একগুঁয়েমি ও অহংকার, যা মূলত অন্তরের অন্ধত্ব ও চারিত্রিক হীনম্মন্যতার বহিঃপ্রকাশ।',
    source: 'Sahih Muslim, 91 · Moral Principle',
    sourceBn: 'সহীহ মুসলিম, ৯১ · নীতিবাক্য',
    type: 'hadith',
  },
  {
    arabic: 'وَلَئِنْ أَذَقْنَاهُ نَعْمَاءَ بَعْدَ ضَرَّاءَ مَسَّتْهُ لَيَقُولَنَّ ذَهَبَ السَّيِّئَاتُ عَنِّي إِنَّهُ لَفَرِحٌ فَخُورٌ',
    translationEn: 'Once hardship passes away, man becomes exultant and boastful.',
    translationBn: 'বিপদ কেটে গেলে মানুষ উৎফুল্ল ও অহংকারী হয়ে যায়।',
    source: 'Surah Hud, Verse: 10',
    sourceBn: 'সূরা হুদ, আয়াত : ১০',
    type: 'quran',
  },
  {
    arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا لِمَ تَقُولُونَ مَا لَا تَفْعَلُونَ',
    translationEn: 'O you who believe, why do you say that which you do not do?',
    translationBn: 'হে মুমিনগণ! তোমরা যা করো না, তা কেন বলো?',
    source: 'Surah As-Saff, 61:2',
    sourceBn: 'সূরা আস-সাফ: ২',
    type: 'quran',
  },
  {
    arabic: 'إِنَّمَا بُعِثْتُ لِأُتَمِّمَ صَالِحَ الْأَخْلَاقِ',
    translationEn: 'I was only sent to perfect good character.',
    translationBn: 'আমাকে কেবল উত্তম চরিত্রের পূর্ণতা দানের জন্য প্রেরণ করা হয়েছে।',
    source: 'Musnad Ahmad',
    sourceBn: 'মুসনাদে আহমাদ',
    type: 'hadith',
  },
  {
    arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    translationEn: 'The best among you are those who learn the Quran and teach it.',
    translationBn: 'তোমাদের মধ্যে সর্বোত্তম সে যে কুরআন শিখে এবং শেখায়।',
    source: 'Sahih al-Bukhari',
    sourceBn: 'সহীহ আল-বুখারী',
    type: 'hadith',
  },
];

export const VERBATIM_MAXIMS_COLLECTION: VerbatimMaxim[] = [
  {
    id: 'm-1',
    category: 'faith',
    tagBn: 'সত্যের ওপর অবিচলতা',
    tagEn: 'Standing on Truth',
    textBn: '"সত্যের উপর যদি তুমি একজনও হও, তবে তুমি একাই একটি দল।" — ইমাম আহমদ রহ.',
    textEn: '"Even if you are all alone upon the truth, you alone are an entire party." — Imam Ahmad (rh.)',
    sourceBn: 'সালাফের বাণী',
    sourceEn: 'Salaf Maxim',
  },
  {
    id: 'm-2',
    category: 'faith',
    tagBn: 'অহংকার ও সত্য গ্রহণ',
    tagEn: 'Accepting Truth',
    textBn:
      'সত্য জানা সত্ত্বেও তা মেনে না নেওয়া হলো একগুঁয়েমি ও অহংকার, যা মূলত অন্তরের অন্ধত্ব ও চারিত্রিক হীনম্মন্যতার বহিঃপ্রকাশ।',
    textEn:
      'Refusing to accept the truth despite knowing it is stubbornness and arrogance—a manifestation of inner blindness and moral inferiority.',
    sourceBn: 'নীতিবাক্য · Mohammad Jahid Hossen',
    sourceEn: 'Moral Maxim · Mohammad Jahid Hossen',
  },
  {
    id: 'm-3',
    category: 'leadership',
    tagBn: 'নেতৃত্বের শর্ত',
    tagEn: 'Conditional Loyalty',
    textBn: 'যখন দেখবো আমার নেতা আর ইসলামের আদর্শের উপর নেই, তখন আমিও আর নেতার সাথে নেই।',
    textEn:
      'The moment I see my leader is no longer standing upon the ideals of Islam, I am no longer with that leader either.',
    sourceBn: 'আদর্শিক অঙ্গীকার · Mohammad Jahid Hossen',
    sourceEn: 'Principle Pledge · Mohammad Jahid Hossen',
  },
  {
    id: 'm-4',
    category: 'awakening',
    tagBn: 'আখিরাতের সতর্কবার্তা',
    tagEn: 'Hereafter Reminder',
    textBn:
      'ডিজে গান বাজিয়ে আপনি যে মাটি কাঁপাচ্ছেন। অপেক্ষা করেন সময়ের ব্যবধানে একদিন সে মাটিও আপনাকে কাঁপাবে।',
    textEn:
      'The earth you are shaking today blasting DJ music—wait a while; in due time that very earth will shake you too.',
    sourceBn: 'আত্মসমালোচনা ও রিমাইন্ডার',
    sourceEn: 'Accountability Reminder',
  },
  {
    id: 'm-5',
    category: 'awakening',
    tagBn: 'কথা ও কাজের মিল',
    tagEn: 'Words vs Deeds',
    textBn:
      'ইসরাঈলের বিরুদ্ধে আন্দোলনও করলেন, ক্লান্ত হয়ে আবার কোকাকোলাও কিনলেন। ।। আহারে মুসলমান ।।',
    textEn:
      'You marched in protest against Israel, then got tired and bought Coca-Cola right after! Alas, O Muslim!',
    sourceBn: 'বয়কট ও আমল সচেতনতা',
    sourceEn: 'Ethical Consistency Note',
  },
  {
    id: 'm-6',
    category: 'awakening',
    tagBn: 'কুরআনিক সতর্কতা',
    tagEn: 'Quranic Warning',
    textBn: 'বিপদ কেটে গেলে মানুষ উৎফুল্ল ও অহংকারী হয়ে যায় — (সূরা হুদ, আয়াত : ১০)',
    textEn: 'Once hardship passes away, man becomes exultant and boastful — (Surah Hud, Verse: 10)',
    sourceBn: 'আল-কুরআন (১১:১০)',
    sourceEn: 'Al-Quran (11:10)',
  },
  {
    id: 'm-7',
    category: 'awakening',
    tagBn: 'পরকালের প্রস্তুতি',
    tagEn: 'Day of Reckoning',
    textBn: 'দুনিয়া কারো নয়, হিসাব দিতে হবে এক দিন। প্রস্তুত থাকো সেই দিনের জন্য।।',
    textEn: 'This world belongs to no one; everyone must give account one day. Stay prepared for that Day.',
    sourceBn: 'আখিরাত ভাবনা',
    sourceEn: 'Akhirah Reflection',
  },
  {
    id: 'm-8',
    category: 'faith',
    tagBn: 'স্রষ্টা বনাম সৃষ্টি',
    tagEn: 'Creator Over Crowd',
    textBn:
      'মানুষের মন জুগিয়ে চলার নাম ইসলাম নয়। আমি কি মানুষের প্রশংসার জন্য নিজের আদর্শ বিসর্জন দেব, নাকি আল্লাহর বিধান মেনে চলব—তা বেছে নেওয়ার সময় এখনই। সমাজ আমাকে "চরমপন্থী" বলল নাকি "সুবিধাবাদী" বলল, তাতে কিছু যায় আসে না, যদি আমার আল্লাহ আমার ওপর সন্তুষ্ট থাকেন। দিনশেষে আমাদের জবাবদিহিতা সৃষ্টির কাছে নয়, স্রষ্টার কাছে।',
    textEn:
      'Pleasing people’s whims is not Islam. Whether society labels me "extremist" or "opportunist" matters nothing if my Allah is pleased with me. At day’s end, our accountability is not to creation, but to the Creator.',
    sourceBn: 'তিরমিজি: ২৪১৪-এর আলোকে · Mohammad Jahid Hossen',
    sourceEn: 'Reflection on Tirmidhi 2414 · Mohammad Jahid Hossen',
  },
  {
    id: 'm-9',
    category: 'faith',
    tagBn: 'দোয়া বনাম লোকদেখানো প্রথা',
    tagEn: 'Sunnah Over Ritualism',
    textBn:
      'স্মৃতিস্তম্ভে ফুল দিয়ে নয়, বরং ভাষা শহীদদের জন্য দোয়া ও ইসালে সওয়াবের মাধ্যমে প্রকৃত সম্মান প্রদর্শন করা সম্ভব। আদর্শ বিসর্জন দিয়ে কোনো জয়ই প্রকৃত জয় নয়।',
    textEn:
      'True honor for the language martyrs lies not in placing flowers on monuments, but in Dua and Isale Sawab. No victory won by sacrificing principle is ever a true victory.',
    sourceBn: 'আদর্শিক রাজনীতি নোট',
    sourceEn: 'Principled Culture Note',
  },
  {
    id: 'm-10',
    category: 'leadership',
    tagBn: 'ইসলামী দলের পরিচয়',
    tagEn: 'Identity of Islamic Politics',
    textBn:
      'যারা ইসলামী আইন গুলো সমস্বরে বলতে ভয় পায়, বা সংকোচ বোধ করে। আর যাই হোক, তারা মোটেও ইসলামী দল নয়।',
    textEn:
      'Those who fear or feel shy to proclaim Islamic laws aloud in unison—whatever else they may be, they are not an Islamic party at all.',
    sourceBn: 'স্পষ্ট অবস্থান · Mohammad Jahid Hossen',
    sourceEn: 'Clear Stance · Mohammad Jahid Hossen',
  },
  {
    id: 'm-11',
    category: 'strategy',
    tagBn: 'ড্রাইভার ও স্টিয়ারিং উপমা',
    tagEn: 'Driver & Steering Analogy',
    textBn:
      'আমি বলছি না আজই সব আইন জারি করে দেন। আমি বলছি, যে মানুষটি নেতৃত্ব দেবেন, তার বক্তব্য, ব্যক্তিগত আমল এবং রাজনৈতিক এজেন্ডা যেন সবসময় শরীয়াহর দিকেই নির্দেশ করে। ড্রাইভার গাড়ি এখনই হাইস্পিডে না চালাক, কিন্তু স্টিয়ারিং যেন সঠিক দিকেই ঘোরানো থাকে।',
    textEn:
      'I am not demanding every law be enacted today. I am saying that whoever leads must keep his speech, personal practice, and political agenda pointed toward Shariah. Even if the driver cannot drive at high speed yet, the steering wheel must stay turned toward the right destination.',
    sourceBn: 'তাদরীজ ও কৌশল নীতি · Mohammad Jahid Hossen',
    sourceEn: 'Gradualism Principle · Mohammad Jahid Hossen',
  },
  {
    id: 'm-12',
    category: 'strategy',
    tagBn: 'ম্যাপ ও উল্টো পথের উপমা',
    tagEn: 'Map & Wrong-Way Analogy',
    textBn:
      'ধাপে ধাপে শরীয়াহ বাস্তবায়ন করতে হবে আমিও মানি, কিন্তু যে ড্রাইভার গাড়ি চালাবে, সে যদি নিজেই ম্যাপ না বোঝে অথবা উল্টো পথে গাড়ি চালাতে পছন্দ করে, তবে "আস্তে চালালে" কোনো লাভ নেই। আমরা খাদেই পড়ব। তাই নেতাকে হতে হবে এমন, যিনি অন্তত ব্যক্তিগত জীবনে এবং নীতিগতভাবে শরীয়াহর পক্ষে আপোষহীন, যাতে জনগণ তাকে দেখে সঠিক পথের দিশা পায়।',
    textEn:
      'I too agree Shariah must be implemented step by step—yet if the driver himself doesn’t understand the map or prefers driving in reverse, "driving slowly" brings zero benefit; we will plunge into the ditch! The leader must remain uncompromising for Shariah in personal life and principle.',
    sourceBn: 'কৌশলের সীমারেখা · Mohammad Jahid Hossen',
    sourceEn: 'Strategic Boundary · Mohammad Jahid Hossen',
  },
  {
    id: 'm-13',
    category: 'leadership',
    tagBn: 'আমির = রোল মডেল',
    tagEn: 'Amir as Role Model',
    textBn:
      'ধাপে ধাপে শরীয়াহ বাস্তবায়ন করতে হবে আমিও মানি, কিন্তু আমির যদি শুরু থেকেই বেপর্দা ও শরিয়াহবিরোধী বিষয়কে সাপোর্ট করে, তাহলে সে উম্মাহকে শরিয়াহর দিকে নয়—আরও দূরে নিয়ে যায়। কারণ আমির শুধু প্রশাসক না, সে রোল মডেল। মানুষ বিভ্রান্ত হবে → “যদি আমিরই গুরুত্ব না দেয়, আমরা কেন দেব?”',
    textEn:
      'If from the very outset an Amir endorses immodesty and un-Islamic acts, he leads the Ummah further away from Shariah—because an Amir is not merely an administrator, he is a role model. People will think: “If the Amir himself doesn’t care, why should we?”',
    sourceBn: 'নেতৃত্বের নৈতিক দায় · Mohammad Jahid Hossen',
    sourceEn: 'Leadership Ethics · Mohammad Jahid Hossen',
  },
  {
    id: 'm-14',
    category: 'strategy',
    tagBn: 'আপসের দীর্ঘমেয়াদি ক্ষতি',
    tagEn: 'Cost of Compromise',
    textBn:
      'নেতা যখন আপস করেন, তখন সাধারণ কর্মীরা দ্বিধায় পড়ে যায়। তারা মনে করে, "হয়তো এটাই আধুনিক ইসলাম"। ফলে দীর্ঘ সময় পর যখন রাষ্ট্র ক্ষমতা আসবে, তখন আপনি দেখবেন আপনার পেছনে কোনো আদর্শিক সমাজ নেই, বরং একদল সুবিধাবাদী মানুষ তৈরি হয়েছে যারা শরীয়াহর নাম শুনলে নিজেরাই ভয় পাবে।',
    textEn:
      'When a leader compromises, ordinary workers grow confused thinking "perhaps this is modern Islam." Years later, even if state power arrives, you will find no ideological society behind you—only opportunists who themselves fear the word Shariah!',
    sourceBn: 'সমাজ মনস্তত্ত্ব · Mohammad Jahid Hossen',
    sourceEn: 'Movement Psychology · Mohammad Jahid Hossen',
  },
  {
    id: 'm-15',
    category: 'strategy',
    tagBn: 'সমাজ সংস্কার বনাম নরমালাইজেশন',
    tagEn: 'Reform vs Normalization',
    textBn:
      'দেশ চালানোর জন্য সময় অবশ্যই লাগে, কিন্তু সেই সময়টা ব্যয় হতে হবে সমাজ সংস্কারে। যদি নেতা নিজেই শরীয়াহবিরোধী কাজকে সমর্থন দেন, তবে তিনি সময়কে "ইসলামের পক্ষে" কাজে লাগাচ্ছেন না, বরং তিনি ইসলামবিরোধী পরিবেশকে আরও "স্বাভাবিক" (Normalize) করে তুলছেন।',
    textEn:
      'Running a country takes preparation time—but that time must be spent on social reformation. If a leader endorses un-Islamic acts, he is not using time for Islam; he is normalizing an anti-Islamic climate.',
    sourceBn: 'সমাজ সংস্কার নীতি · Mohammad Jahid Hossen',
    sourceEn: 'Social Reform Rule · Mohammad Jahid Hossen',
  },
  {
    id: 'm-16',
    category: 'leadership',
    tagBn: 'তাকওয়াই নেতার পরিচয়',
    tagEn: 'Taqwa Defines Leadership',
    textBn:
      'সিস্টেম যদি গণতান্ত্রিকও হয়, তবুও নেতা বা আমীরকে কেন বেপর্দা বা শরীয়াহবিরোধী কাজকে সাপোর্ট করতে হবে? নেতার ব্যক্তিগত তাকওয়া এবং শরীয়াহর প্রতি তার স্পষ্ট অবস্থানই তো তাকে অন্য দশটা সাধারণ নেতার চেয়ে আলাদা করবে। যদি সিস্টেম হারামের দোহাই দিয়ে নেতাও শরীয়াহর সীমা লঙ্ঘন করেন, তবে তো ইসলামের নামে রাজনীতি করার নৈতিক ভিত্তিই থাকে না।',
    textEn:
      'Even within a democratic system, why should an Amir endorse immodesty or anti-Shariah acts? Personal Taqwa and unambiguous fidelity to Shariah are what set him apart from ten ordinary politicians.',
    sourceBn: 'নেতৃত্বের মানদণ্ড · Mohammad Jahid Hossen',
    sourceEn: 'Leadership Yardstick · Mohammad Jahid Hossen',
  },
  {
    id: 'm-17',
    category: 'leadership',
    tagBn: 'স্বপ্ন ও বাস্তবসম্মত সমর্থন',
    tagEn: 'Goal & Interim Choice',
    textBn:
      'মুসলিম হিসেবে আমাদের স্বপ্ন হলো খিলাফাহ, ইসলামী শরীয়াহ। যেহেতু তার এখনও সুযোগ তৈরি হয় নি আপাতত ক্ষমতা যাতে খারাপ লোকের হাতে না যায় সে জন্য আমাদের উচিত যে রাজনৈতিক দল ইসলামের সবচেয়ে কাছা-কাছি আছে সেটাকে সাপোর্ট করা। এমন নেতাকে আমীর বানানো যার ইসলামের জ্ঞান বেশি। তবে আমাদের স্বপ্ন, লক্ষ্য - উদ্দেশ্য হওয়া উচিত ইসলামী শরিয়াহ।',
    textEn:
      'As Muslims our dream and ultimate goal is Khilafah and Islamic Shariah. Where full opportunity has not yet matured, to prevent power falling to corrupt hands we should back the party closest to Islam and choose leaders deepest in Islamic knowledge—keeping Shariah as our unwavering aim.',
    sourceBn: 'লক্ষ্য ও কর্মনীতি · Mohammad Jahid Hossen',
    sourceEn: 'Vision & Civic Duty · Mohammad Jahid Hossen',
  },
  {
    id: 'm-18',
    category: 'strategy',
    tagBn: 'শত বছরের নিঃস্বার্থ মেহনত',
    tagEn: '100-Year Selfless Effort',
    textBn:
      'আমরা পথ তৈরীর চেষ্টা করবো এমপি মন্ত্রীগীরির জন্য না শত বছরেও ক্ষমতা না পেলেও আমরা চেষ্টা চালিয়ে যাবো সফলতা আল্লাহর হাতে ইনশাআল্লাহ।',
    textEn:
      'We will strive to build the path—not for MP or ministerial chairs! Even if we do not gain power in a hundred years, we will keep striving; success rests in Allah’s hands, InshaAllah.',
    sourceBn: 'নিঃস্বার্থ দাওয়াত প্রত্যয় · Mahdi H.',
    sourceEn: 'Selfless Perseverance Pledge',
  },
  {
    id: 'm-19',
    category: 'faith',
    tagBn: 'আল্লাহর শক্তির ওপর ভরসা',
    tagEn: 'Reliance on Allah',
    textBn:
      'তারা তাদের শক্তির উপর গর্ব করে, আর আমরা আল্লাহর শক্তির মাধ্যমে তাদের উপর বিজয়ের প্রার্থনা করি। বিজয় আমাদেরই হবে, ইনশা আল্লাহ।',
    textEn:
      'They boast of their worldly might, while we pray for victory through the power of Allah. Victory will belong to truth, Insha Allah.',
    sourceBn: 'ঈমানী তাওয়াক্কুল · Mohammad Jahid Hossen',
    sourceEn: 'Tawakkul Note · Mohammad Jahid Hossen',
  },
  {
    id: 'm-20',
    category: 'faith',
    tagBn: 'আত্মমর্যাদা ও আজাদী',
    tagEn: 'Dignity & Freedom',
    textBn:
      'আমরা তাদের দাস হবো না, হয় শহীদ হবো, না হয় স্বাধীনতা ছিনিয়ে নিয়ে আসব, ইনশা আল্লাহ।',
    textEn:
      'We shall never be subservient slaves to unjust powers—we stand for dignity, sacrifice, and true sovereignty, Insha Allah.',
    sourceBn: 'আত্মমর্যাদার শপথ · Mohammad Jahid Hossen',
    sourceEn: 'Sovereignty Reflection · Mohammad Jahid Hossen',
  },
  {
    id: 'm-21',
    category: 'faith',
    tagBn: 'হকের কাফেলা',
    tagEn: 'Caravan of Truth',
    textBn:
      'কেয়ামত পর্যন্ত একটা দল হকের উপর থাকবে, তারা আল্লাহর দ্বীন কায়েমের জন্য লড়াই চালিয়ে যাবে—তাদের সংগে কাফেলাবদ্ধ হতে তুমিও প্রস্তুত হও, ইনশাআল্লাহ।',
    textEn:
      'Until the Day of Judgment a group will remain steadfast upon the truth, striving to uphold Allah’s Deen—prepare yourself to stand in that caravan of truth, InshaAllah.',
    sourceBn: 'সহীহ হাদীসের প্রেরণা',
    sourceEn: 'Inspired by Authentic Hadith',
  },
  {
    id: 'm-22',
    category: 'awakening',
    tagBn: 'মুসলিম পরিচয় ও আত্মসম্মান',
    tagEn: 'Muslim Identity & Self-Respect',
    textBn:
      'একটা মুসলিম প্রধান দেশ হয়েও নিজ দেশে নিজেরাই কালো পতাকাকে ভয় পাই। আর এটা যদি হয় আন্তর্জাতিক ঘোষণা তাহলে আমরা মুসলিম জাতি কি তাদের গোলাম হয়ে গেলাম না??',
    textEn:
      'Being a Muslim-majority land yet fearing Islamic symbols inside our own home out of foreign pressure—does bowing to external dictates leave our sovereignty intact?',
    sourceBn: 'আত্মজিজ্ঞাসা · Mohammad Jahid Hossen',
    sourceEn: 'Self-Respect Inquiry · Mohammad Jahid Hossen',
  },
  {
    id: 'm-23',
    category: 'leadership',
    tagBn: 'ভোটের অগ্রাধিকার সূত্র',
    tagEn: 'Priority in Choosing Leaders',
    textBn:
      'তুলনামূলক বিচারে মুসলিমদের মাঝে যে ঈমান, ইলম ও চরিত্রে সবচেয়ে ভালো—সেই উত্তম এবং "ভোট পাওয়ার যোগ্য"।',
    textEn:
      'Among candidates, whoever is best among Muslims in faith, knowledge, and upright character is the worthiest to receive your vote.',
    sourceBn: 'ভোটাধিকার নীতি · (মূল নোট লাইন ১১১০–১১১২)',
    sourceEn: 'Electoral Priority Note',
  },
  {
    id: 'm-24',
    category: 'strategy',
    tagBn: 'ব্যক্তি → পরিবার → সমাজ',
    tagEn: 'Self → Family → Society',
    textBn:
      'পথ তৈরির ভিত্তি শুরু হয় ব্যক্তিগত সংশোধন ও নিজের পরিবার থেকে—আল্লাহর হুকুম: "তোমরা নিজেদের এবং পরিবারকে জাহান্নামের আগুন থেকে বাঁচাও"। আগে ব্যক্তিজীবন ঠিক করা, পরিবার ঠিক করা, তারপর প্রতিবেশী, সমাজ ও অঞ্চলকে দীনের পথে ডাকা—এটাই রসুলুল্লাহ (ﷺ)-এর দেখানো দাওয়াতের পদ্ধতি।',
    textEn:
      'Building the path begins with personal rectification and saving one’s family ("Save yourselves and your families from the Fire" — 66:6), then guiding neighbors, society, and nation—that is the Prophetic method of Dawah.',
    sourceBn: 'সূরা তাহরিম ৬৬:৬ · Mohammad Jahid Hossen',
    sourceEn: 'Surah at-Tahrim 66:6 · Mohammad Jahid Hossen',
  },
];

const TYPE_STYLES: Record<WisdomType, string> = {
  quran: 'bg-primary text-primary-foreground',
  hadith: 'bg-secondary text-secondary-foreground',
  scholar: 'bg-emerald-700 text-white dark:bg-emerald-600',
};

const CATEGORY_TABS: { id: MaximCategory; bn: string; en: string }[] = [
  { id: 'all', bn: 'সব নীতিবাক্য (২৪)', en: 'All Maxims (24)' },
  { id: 'faith', bn: 'ঈমান ও সত্যনিষ্ঠা', en: 'Faith & Truth' },
  { id: 'leadership', bn: 'নেতৃত্ব ও আদর্শ', en: 'Leadership & Ideals' },
  { id: 'strategy', bn: 'কৌশল ও স্টিয়ারিং উপমা', en: 'Strategy & Analogies' },
  { id: 'awakening', bn: 'আখিরাত ও আত্মসমালোচনা', en: 'Hereafter & Awakening' },
];

export const DailyWisdom = () => {
  const { t, i18n } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [activeCategory, setActiveCategory] = useState<MaximCategory>('all');
  const [copiedMaximId, setCopiedMaximId] = useState<string | null>(null);

  const wisdom = wisdomItems[currentIndex];
  const isBn = i18n.language === 'bn';
  const translation = isBn ? wisdom.translationBn : wisdom.translationEn;
  const source = isBn ? wisdom.sourceBn : wisdom.source;

  const filteredMaxims =
    activeCategory === 'all'
      ? VERBATIM_MAXIMS_COLLECTION
      : VERBATIM_MAXIMS_COLLECTION.filter((m) => m.category === activeCategory);

  const handleRefresh = () => {
    setCurrentIndex((prev) => (prev + 1) % wisdomItems.length);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(`${wisdom.arabic}\n\n${translation}\n— ${source}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyMaxim = async (m: VerbatimMaxim) => {
    const txt = isBn ? `${m.textBn}\n— ${m.sourceBn}` : `${m.textEn}\n— ${m.sourceEn}`;
    try {
      await navigator.clipboard.writeText(txt);
      setCopiedMaximId(m.id);
      setTimeout(() => setCopiedMaximId(null), 1800);
    } catch {
      // ignore
    }
  };

  const badgeLabel =
    wisdom.type === 'quran'
      ? t('wisdom.quran')
      : wisdom.type === 'hadith'
      ? t('wisdom.hadith')
      : isBn
      ? 'সালাফের প্রজ্ঞা ও নীতি'
      : 'Scholarly Wisdom';

  return (
    <section className="py-20 relative overflow-hidden">
      <SectionBackdrop
        pattern="arabesque"
        patternOpacityClass="opacity-35"
        arabicWatermark="قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-background/70 to-primary/5 pointer-events-none z-0" />

      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Top Spotlight Slider */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-3">
              <Sparkles className="w-4 h-4" />
              {t('wisdom.badge')}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground m-0">
              {t('wisdom.title')}
            </h2>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="relative"
            >
              <div className="wisdom-block relative">
                <div className="absolute -top-3 left-6">
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${TYPE_STYLES[wisdom.type]}`}
                  >
                    {wisdom.type === 'quran' ? (
                      <BookOpen className="w-3 h-3" />
                    ) : wisdom.type === 'hadith' ? (
                      <MessageCircle className="w-3 h-3" />
                    ) : (
                      <Compass className="w-3 h-3" />
                    )}
                    {badgeLabel}
                  </span>
                </div>

                <div className="absolute -top-3 right-6 flex items-center gap-1.5 bg-card px-2 py-1 rounded-full border border-border">
                  {wisdomItems.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Show wisdom quote ${i + 1}`}
                      onClick={() => setCurrentIndex(i)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        i === currentIndex ? 'bg-secondary w-5' : 'bg-muted-foreground/30 w-2'
                      }`}
                    />
                  ))}
                </div>

                <div className="pt-8">
                  <p className="font-arabic text-2xl sm:text-4xl text-foreground text-center leading-loose mb-5 pt-2">
                    {wisdom.arabic}
                  </p>
                  <div className="w-12 h-0.5 bg-secondary/40 mx-auto mb-5" />
                  <p className="font-display text-lg sm:text-xl text-foreground/85 text-center italic mb-3 leading-relaxed">
                    {translation}
                  </p>
                  <p className="text-center text-muted-foreground text-sm mb-0">— {source}</p>
                </div>

                <div className="flex items-center justify-between mt-7 pt-4 border-t border-border/50">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopy}
                    className="gap-2 text-muted-foreground hover:text-foreground"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-primary" />
                        {t('common.copied')}
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        {t('common.copy')}
                      </>
                    )}
                  </Button>

                  <Button variant="outline" size="sm" onClick={handleRefresh} className="gap-2">
                    <RefreshCw className="w-3.5 h-3.5" />
                    {t('common.newQuote')}
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Complete 24 Verbatim Maxims, Analogies & Awakening Quotes Grid */}
        <div className="space-y-8 pt-6 border-t border-border/60">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2.5">
                <Quote className="w-3.5 h-3.5" />
                {isBn
                  ? 'সম্পূর্ণ নীতিবাক্য ও উপমা সংকলন (হুবহু ২৪টি বাণী)'
                  : 'Complete Maxims, Analogies & Reflections (All 24 Quotes)'}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground m-0">
                {isBn
                  ? 'ঈমানী নীতিবাক্য, নেতৃত্বের মাপকাঠি ও আত্মসমালোচনার পূর্ণ ভাণ্ডার'
                  : 'Unabridged Maxims on Faith, Principled Leadership & Self-Accountability'}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORY_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    activeCategory === tab.id
                      ? 'bg-primary text-primary-foreground border-primary shadow-xs'
                      : 'bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/40'
                  }`}
                >
                  {isBn ? tab.bn : tab.en}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredMaxims.map((item, idx) => (
              <div
                key={item.id}
                className="bg-card rounded-2xl border border-border/90 p-5 shadow-xs hover:border-primary/40 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant="outline"
                      className="text-[11px] bg-primary/5 text-primary border-primary/20"
                    >
                      {isBn ? item.tagBn : item.tagEn}
                    </Badge>
                    <span className="text-[11px] font-semibold text-muted-foreground">
                      #{idx + 1}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] text-foreground/95 leading-relaxed whitespace-pre-line m-0">
                    {isBn ? item.textBn : item.textEn}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/50">
                  <span className="text-[11px] font-medium text-muted-foreground truncate">
                    — {isBn ? item.sourceBn : item.sourceEn}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleCopyMaxim(item)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedMaximId === item.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-primary" />
                        <span>{isBn ? 'কপি হয়েছে' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{isBn ? 'কপি' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
