'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, Scale, ArrowRight, BookOpen, ShieldCheck, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';

const VERIFIED_TOPICS = [
  {
    id: 'tarawih',
    tabBn: 'তারাবীহ: ৮ না ২০ রাকাত?',
    tabEn: 'Tarawih: 8 or 20 Rakats?',
    categoryBn: 'ইবাদত ও সুন্নাহ',
    categoryEn: 'Prayer & Sunnah',
    verdictType: 'ikhtilaf',
    verdictBadgeBn: 'গ্রহণযোগ্য ইখতিলাফ · বিবাদ নিষিদ্ধ',
    verdictBadgeEn: 'Valid Ikhtilaf · No Conflict Allowed',
    titleBn: 'তারাবীহ নামাজ ৮ রাকাত নাকি ২০ রাকাত — চূড়ান্ত সমাধান কী?',
    titleEn: 'Tarawih Prayer: 8 vs 20 Rakats — Verified Scholarly Summary',
    summaryBn:
      'তারাবীহ নামাজের রাকাত সংখ্যা নিয়ে সমাজে ঝগড়া ও একে অপরকে বিদআতি বলা সম্পূর্ণ অজ্ঞতা। ৮ রাকাত ও ২০ রাকাত—উভয় আমলের পক্ষেই সালাফ ও প্রামাণিক হাদীসের ভিত্তি রয়েছে। চূড়ান্ত সারমর্ম হলো: আপনি খুশু-খুজুসহ ৮ রাকাত বা ২০ রাকাত যেকোনোটি আদায় করতে পারেন; মসজিদে জামাতে ২০ রাকাত হলে ইমামের সাথে শেষ পর্যন্ত থাকাই অধিক উত্তম।',
    summaryEn:
      'Fighting or accusing fellow Muslims over 8 vs 20 Rakats of Tarawih contradicts scholarly consensus. Both practices carry authentic precedent from the early generations. The verified takeaway: pray either 8 or 20 with devotion and without hostility—and stay with the imam in congregation.',
    evidences: 14,
    scholarsCount: 5,
    positions: [
      {
        nameBn: 'ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.)',
        nameEn: 'Dr. Abdullah Jahangir (rh.)',
        stanceBn: 'উভয়ই সুন্নাহ ও সালাফের আমল দ্বারা প্রমাণিত; রাকাত নিয়ে বিবাদ ফিতনা।',
        stanceEn: 'Both are backed by Sunnah & Salaf practice; quarreling over count is harmful.',
      },
      {
        nameBn: 'শায়খ আহমাদুল্লাহ',
        nameEn: 'Shaykh Ahmadullah',
        stanceBn: '২০ বা ৮ রাকাত নিয়ে দ্বন্দ্ব নয়—সুন্নাহ হলো কিয়ামুল লাইলে আন্তরিকতা।',
        stanceEn: 'Avoid conflict over 8 or 20; focus on sincerity and praying behind the imam.',
      },
      {
        nameBn: 'মাওলানা মুফতি আবদুল মালেক',
        nameEn: 'Mufti Abdul Malek',
        stanceBn: 'সাহাবায়ে কেরাম ও চার মাযহাবের জুমহুর আমল হিসেবে ২০ রাকাত মুতাওয়াতির সুন্নাহ।',
        stanceEn: '20 Rakats is established through widespread practice of the Sahabah and four madhhabs.',
      },
      {
        nameBn: 'মুফতি মুস্তাকুন্নবী ও ড. এনায়েত উল্লাহ আব্বাসী',
        nameEn: 'Mufti Mustakunnobi & Dr. Enayetullah Abbasi',
        stanceBn: 'সালাফের ঐতিহ্যে ২০ রাকাত সুপ্রতিষ্ঠিত; তবে পরস্পরের প্রতি শ্রদ্ধা আবশ্যক।',
        stanceEn: '20 Rakats is firmly established in classical tradition, while upholding mutual respect.',
      },
    ],
  },
  {
    id: 'raf-ul-yadain',
    tabBn: 'রাফউল ইয়াদাইন ও আমীন',
    tabEn: 'Raf-ul-Yadain & Ameen',
    categoryBn: 'নামাজের মাসআলা',
    categoryEn: 'Prayer Etiquette',
    verdictType: 'ikhtilaf',
    verdictBadgeBn: 'গ্রহণযোগ্য ইখতিলাফ · উভয়ই সুন্নাহ',
    verdictBadgeEn: 'Valid Ikhtilaf · Both Authentic',
    titleBn: 'জোরে/আস্তে আমীন ও রাফউল ইয়াদাইন নিয়ে মসজিদে বিবাদ',
    titleEn: 'Raising Hands (Raf-ul-Yadain) & Saying Ameen Aloud or Silently',
    summaryBn:
      'রাফউল ইয়াদাইন করা এবং না করা, কিংবা ইমামের পেছনে আমীন জোরে বা আস্তে বলা—কোনোটাই নামাজ ভঙ্গের কারণ নয়। উভয় পক্ষেই সহীহ হাদীস রয়েছে এবং চার মাযহাবের ইমামগণ বিষয়টিকে বৈধ ইখতিলাফ হিসেবে গ্রহণ করেছেন। এ নিয়ে মসজিদে বিভেদ সৃষ্টি করা বড় গুনাহ।',
    summaryEn:
      'Whether a Muslim performs Raf-ul-Yadain or refrains, or says Ameen aloud or softly, the prayer remains completely valid. Both are backed by authentic narrations; dividing mosques over these issues is forbidden.',
    evidences: 18,
    scholarsCount: 5,
    positions: [
      {
        nameBn: 'ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.)',
        nameEn: 'Dr. Abdullah Jahangir (rh.)',
        stanceBn: 'উভয় আমলই সহীহ সুন্নাহর অন্তর্ভুক্ত—মসজিদে এ নিয়ে দ্বন্দ্ব করা সম্পূর্ণ হারাম।',
        stanceEn: 'Both practices fall within authentic Sunnah; causing mosque disputes is impermissible.',
      },
      {
        nameBn: 'মাওলানা মুফতি আবদুল মালেক',
        nameEn: 'Mufti Abdul Malek',
        stanceBn: 'হানাফী মাযহাবে তর্কে না জড়িয়ে দলীলভিত্তিক নিজ আমলে অটল থেকে অন্যকে সম্মান করা।',
        stanceEn: 'Follow your evidence-based school with humility and respect differing authentic views.',
      },
      {
        nameBn: 'শায়খ আহমাদুল্লাহ',
        nameEn: 'Shaykh Ahmadullah',
        stanceBn: 'সহীহ হাদীস থাকলে অন্য মুসল্লিকে কটাক্ষ বা বাধা দেওয়া যাবে না।',
        stanceEn: 'Never mock or obstruct fellow worshippers over documented Sunnah differences.',
      },
    ],
  },
  {
    id: 'banking-riba',
    tabBn: 'ব্যাংকিং সুদ ও লভ্যাংশ',
    tabEn: 'Bank Interest & Riba',
    categoryBn: 'অর্থনীতি ও হালাল-হারাম',
    categoryEn: 'Finance & Halal-Haram',
    verdictType: 'consensus',
    verdictBadgeBn: 'সর্বসম্মত সিদ্ধান্ত · সুদ হারাম',
    verdictBadgeEn: 'Scholarly Consensus · Riba Prohibited',
    titleBn: 'প্রচলিত ব্যাংকের সুদ বনাম শরীয়াহভিত্তিক মুনাফা — চূড়ান্ত বিধান',
    titleEn: 'Conventional Bank Interest vs Shariah-Compliant Profit — Final Verdict',
    summaryBn:
      'প্রচলিত সুদি ব্যাংকের ফিক্সড ডিপোজিট বা সেভিংস একাউন্টের সুদ সর্বসম্মতিক্রমে "রিবা" (সুদ) ও হারাম—এ বিষয়ে নির্ভরযোগ্য আলেমদের কোনো দ্বিমত নেই। নিরুপায় অবস্থায় স্যালারি একাউন্ট থাকলে সুদের অংশ নিজে ভোগ না করে সওয়াবের নিয়ত ছাড়া জনকল্যাণে দান করে দিতে হবে।',
    summaryEn:
      'Interest from conventional fixed deposits or savings accounts is unanimously ruled as Riba (haram). If forced to use a salary account, the interest portion must be separated and given away to charity without expecting reward.',
    evidences: 22,
    scholarsCount: 5,
    positions: [
      {
        nameBn: 'মাওলানা মুফতি আবদুল মালেক',
        nameEn: 'Mufti Abdul Malek',
        stanceBn: 'ব্যাংকের নির্ধারিত সুদ নিঃসন্দেহে রিবা; এটি ব্যক্তিগত কাজে ব্যবহার জায়েজ নয়।',
        stanceEn: 'Conventional bank interest is unquestionably Riba and cannot be used personally.',
      },
      {
        nameBn: 'শায়খ আহমাদুল্লাহ',
        nameEn: 'Shaykh Ahmadullah',
        stanceBn: 'সুদি লেনদেন ত্যাগ করে প্রকৃত শরীয়াহ নীতিমালার বিকল্পে যাওয়া জরুরি।',
        stanceEn: 'Leave interest-bearing contracts and ensure strict Shariah compliance.',
      },
      {
        nameBn: 'ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.)',
        nameEn: 'Dr. Abdullah Jahangir (rh.)',
        stanceBn: 'হারাম উপার্জন ও সুদের ব্যাপারে কুরআন-হাদীসের স্পষ্ট নিষেধাজ্ঞা মানা ফরজ।',
        stanceEn: 'Strict adherence to Quranic and Hadith prohibitions against Riba is obligatory.',
      },
    ],
  },
];

export const FeaturedTopic = () => {
  const { i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const [activeIdx, setActiveIdx] = useState(0);
  const topic = VERIFIED_TOPICS[activeIdx];

  return (
    <section className="relative overflow-hidden py-20">
      <SectionBackdrop
        pattern="arabesque"
        patternOpacityClass="opacity-35"
        arabicWatermark="يُؤْتِي الْحِكْمَةَ مَن يَشَاءُ"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 pointer-events-none z-0" />

      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Section Header + Topic Switcher */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2">
                <ShieldCheck className="w-4 h-4" />
                {isBn ? 'লাইভ যাচাইকৃত সারমর্ম নমুনা' : 'Sample Scholar-Verified Resolution'}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground m-0">
                {isBn ? 'বিতর্কিত মাসআলায় আমাদের চূড়ান্ত সারমর্ম' : 'How a Disputed Issue Looks Resolved'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {VERIFIED_TOPICS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                    idx === activeIdx
                      ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                      : 'bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground'
                  }`}
                >
                  {isBn ? item.tabBn : item.tabEn}
                </button>
              ))}
            </div>
          </div>

          {/* Main Verdict + Scholar Positions */}
          <div className="grid lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 bg-card rounded-2xl border border-border p-7 sm:p-8 shadow-lg flex flex-col">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <Badge variant="secondary">{isBn ? topic.categoryBn : topic.categoryEn}</Badge>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                    topic.verdictType === 'consensus'
                      ? 'bg-primary/10 text-primary border-primary/25'
                      : 'bg-secondary/10 text-secondary border-secondary/30'
                  }`}
                >
                  {topic.verdictType === 'consensus' ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <Scale className="w-3.5 h-3.5" />
                  )}
                  {isBn ? topic.verdictBadgeBn : topic.verdictBadgeEn}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-4 mt-0 leading-snug">
                {isBn ? topic.titleBn : topic.titleEn}
              </h3>

              <div className="p-4 sm:p-5 rounded-xl bg-muted/40 border border-border/70 mb-6 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                  {isBn ? 'চূড়ান্ত যাচাইকৃত সারমর্ম' : 'Final Verified Summary'}
                </p>
                <p className="text-foreground/90 text-sm sm:text-base leading-relaxed mb-0">
                  {isBn ? topic.summaryBn : topic.summaryEn}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-5 text-xs sm:text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-primary" />
                    <strong className="text-foreground">{topic.evidences}</strong>{' '}
                    {isBn ? 'দলীল ও রেফারেন্স' : 'Primary Evidences'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-primary" />
                    <strong className="text-foreground">{topic.scholarsCount}</strong>{' '}
                    {isBn ? 'আলেম যাচাইকৃত' : 'Scholars Verified'}
                  </span>
                </div>

                <Link href={`/search?q=${encodeURIComponent(isBn ? topic.tabBn : topic.tabEn)}`}>
                  <Button className="gap-2">
                    {isBn ? 'পূর্ণ দলীল ও আলোচনা দেখুন' : 'Read Full Evidence'}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Verified Scholar Stances Sidebar */}
            <div className="lg:col-span-2 bg-card rounded-2xl border border-border p-6 shadow-md flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <Quote className="w-5 h-5 text-secondary" />
                <h4 className="font-display font-semibold text-foreground m-0">
                  {isBn ? 'বিশ্বস্ত আলেমদের অবস্থান' : 'Verified Scholar Positions'}
                </h4>
              </div>

              <div className="space-y-3 flex-1">
                {topic.positions.map((pos) => (
                  <div
                    key={pos.nameEn}
                    className="p-3.5 rounded-xl bg-muted/40 border border-border/60"
                  >
                    <p className="font-semibold text-foreground text-sm mb-1">
                      {isBn ? pos.nameBn : pos.nameEn}
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-0">
                      {isBn ? pos.stanceBn : pos.stanceEn}
                    </p>
                  </div>
                ))}
              </div>

              <Link href="/scholars" className="mt-5">
                <Button variant="outline" className="w-full gap-2">
                  {isBn ? 'সকল আলেম ও প্রোফাইল দেখুন' : 'View All Verified Scholars'}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
