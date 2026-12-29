'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import {
  Scale,
  BookOpen,
  GraduationCap,
  Brain,
  Check,
  X,
  ArrowRight,
  Compass,
  Crown,
  Landmark,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';
import { cn } from '@/lib/utils';

type WorkbenchTab = 'matrix' | 'syllabus' | 'methodology';

/**
 * Unified Tabbed Siyasah Workbench: replaces 4 separate repetitive card-grid sections
 * (Foundations, Audience, Learning Path, How-To-Use) with one calm editorial workspace.
 */
export function GovernanceWorkbench() {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('matrix');
  const [selectedLevel, setSelectedLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');

  const tabs: { id: WorkbenchTab; labelBn: string; labelEn: string }[] = [
    { id: 'matrix', labelBn: '১. মূলনীতি ও তুলনামূলক ছক', labelEn: '1. Foundations & Matrix' },
    { id: 'syllabus', labelBn: '২. স্তরভিত্তিক পাঠ্যক্রম', labelEn: '2. Study Syllabus' },
    { id: 'methodology', labelBn: '৩. পাঠক নির্দেশিকা ও পদ্ধতি', labelEn: '3. Reader & Method' },
  ];

  const foundations = [
    {
      num: '01',
      icon: Crown,
      titleKey: 'foundations.tawheed.title',
      descriptionKey: 'foundations.tawheed.description',
    },
    {
      num: '02',
      icon: BookOpen,
      titleKey: 'foundations.prophetic.title',
      descriptionKey: 'foundations.prophetic.description',
    },
    {
      num: '03',
      icon: Landmark,
      titleKey: 'foundations.khilafah.title',
      descriptionKey: 'foundations.khilafah.description',
    },
    {
      num: '04',
      icon: Scale,
      titleKey: 'foundations.shariah.title',
      descriptionKey: 'foundations.shariah.description',
    },
  ];

  const comparisons = [
    {
      axisBn: 'সার্বভৌমত্ব ও আইনের উৎস',
      axisEn: 'Source of Law',
      islamicBn: 'আল্লাহর বিধান (কুরআন-সুন্নাহ) চূড়ান্ত; মানুষ খলিফা/প্রতিনিধি।',
      islamicEn: 'Divine Shariah is supreme; human leadership acts as a trust.',
      secularBn: 'সংসদীয় সংখ্যাগরিষ্ঠতাই বৈধ-অবৈধ নির্ধারণ করে।',
      secularEn: 'Parliamentary majority alone defines supreme legality.',
    },
    {
      axisBn: 'নেতৃত্বের মানদণ্ড',
      axisEn: 'Leadership Criteria',
      islamicBn: 'ব্যক্তিগত তাকওয়া, পর্দা, আমানতদারিতা ও জনসম্মুখে আদর্শিক দৃঢ়তা।',
      islamicEn: 'Personal Taqwa, moral integrity, and public role-model fidelity.',
      secularBn: 'ব্যক্তিগত নৈতিকতা গৌণ; কেবল জনপ্রিয়তা বা কৌশল মুখ্য।',
      secularEn: 'Personal morality secondary to electoral popularity.',
    },
    {
      axisBn: 'সংস্কারের গতি (তাদরীজ)',
      axisEn: 'Reform Method (Tadrij)',
      islamicBn: 'শরিয়াহর ভেতরে থেকে বাস্তবসম্মত ও ধাপে ধাপে রাষ্ট্রীয় রূপান্তর।',
      islamicEn: 'Gradual structural reform strictly inside Shariah boundaries.',
      secularBn: '‘সময়ের অপেক্ষা’-র নামে মৌলিক আদর্শই স্থগিত বা বদলে ফেলা।',
      secularEn: 'Postponing or diluting core ethics under tactical pragmatism.',
    },
    {
      axisBn: 'সংখ্যালঘু ও অর্থনৈতিক নিরাপত্তা',
      axisEn: 'Minorities & Trade',
      islamicBn: 'সকল নাগরিকের জান-মালের ইনসাফপূর্ণ সুরক্ষা ও সুদমুক্ত স্বচ্ছ অর্থনীতি।',
      islamicEn: 'Full civic protection and ethical interest-free commerce.',
      secularBn: 'দলীয় তুষ্টি বা বৈদেশিক শর্তসাপেক্ষ অর্থনৈতিক নির্ভরতা।',
      secularEn: 'Dependence on debt-backed capital and partisan patronage.',
    },
  ];

  const levels = [
    {
      id: 'beginner' as const,
      icon: BookOpen,
      titleEn: 'Beginner · Foundations',
      titleBn: 'প্রাথমিক · মৌলিক ধারণা',
      descEn: 'For newcomers: build clarity on Khilafah, Shura, and Prophetic Seerah in statecraft.',
      descBn: 'যারা নতুন শুরু করছেন: খিলাফত, শূরা এবং মদিনা রাষ্ট্রের মৌলিক কাঠামো বুঝুন।',
      topics: [
        { bn: 'আদর্শ, দল ও ব্যক্তি: কুরআন-সুন্নাহর মানদণ্ড কী?', en: 'Ideal vs Party & Leadership Metrics', href: '/archive?id=10' },
        { bn: 'খেলাফত, শূরা ও পরিবারতন্ত্রের পার্থক্য', en: 'Shura vs Political Dynasty', href: '/archive?id=10' },
        { bn: 'ইসলামী রাজনীতির মৌলিক প্রশ্নোত্তর', en: 'Foundational Political Q&A', href: '/archive?id=6' },
      ],
    },
    {
      id: 'intermediate' as const,
      icon: GraduationCap,
      titleEn: 'Intermediate · Strategy & Economy',
      titleBn: 'মধ্যবর্তী · কৌশল ও অর্থনীতি',
      descEn: 'Understand realistic economic roadmaps, Tadarruj, and political alliance limits.',
      descBn: 'ধাপে ধাপে বাস্তবায়ন (তাদরীজ), গার্মেন্টস/রেমিট্যান্স অর্থনীতি ও জোটের সীমানা জানুন।',
      topics: [
        { bn: 'শরিয়াহ আইন, গার্মেন্টস ও অর্থনৈতিক রোডম্যাপ', en: 'Shariah, Trade Sanctions & Economic Roadmap', href: '/archive?id=13' },
        { bn: 'কৌশলের নামে ভণ্ডামি বনাম প্রকৃত হিকমাহ', en: 'Boundaries of Strategy vs Hypocrisy', href: '/archive?id=11' },
        { bn: 'আকিদাগত ঐক্য বনাম নির্বাচনী সমঝোতা', en: 'Coalition Geopolitics & Creed', href: '/archive?id=11' },
      ],
    },
    {
      id: 'advanced' as const,
      icon: Brain,
      titleEn: 'Advanced · Creed Audit & Fiqh',
      titleBn: 'উন্নত · আকিদা অডিট ও গভীর ফিকহ',
      descEn: 'Engage deeply with Maqasid, sectarian creedal distinctions, and primary text verification.',
      descBn: 'মাকাসিদ আশ-শরীয়াহ, আকিদাগত তাহকীক এবং মূল কিতাবভিত্তিক অডিট অধ্যয়ন।',
      topics: [
        { bn: 'কওমি আলেমদের দৃষ্টিতে আদর্শিক বিচ্যুতি ও ১৪ দফা অডিট', en: 'Primary Urdu Text Verification & Creed Audit', href: '/archive?id=12' },
        { bn: 'মাইনরিটি বা অমুসলিমদের নাগরিক অধিকার ও শরিয়াহ', en: 'Non-Muslim Civic Rights in Islamic Governance', href: '/archive?id=8' },
        { bn: 'প্রাতিষ্ঠানিক ফিকহ ও হানাফি তাদরীজ নীতি', en: 'Hanafi Tadarruj & Classical Jurists', href: '/archive?id=13' },
      ],
    },
  ];

  const activeLevelObj = levels.find((l) => l.id === selectedLevel) ?? levels[0];

  const forAudience = [
    { bn: 'যারা দলীলভিত্তিক ইসলামী রাজনৈতিক ও রাষ্ট্রীয় জ্ঞান খুঁজছেন', en: 'Readers seeking Quran & Sunnah based political clarity' },
    { bn: 'যারা ফিকহী পদ্ধতি, সূক্ষ্মতা এবং ঐতিহাসিক প্রেক্ষাপট বুঝতে চান', en: 'Learners interested in methodology, nuance, and history' },
    { bn: 'যারা সিয়াসাহ শরইয়্যাহ ও শূরা মূলনীতি নিয়ে পড়াশোনা করছেন', en: 'Students studying Siyasah Shariyyah & Shura accountability' },
  ];

  const notForAudience = [
    { bn: 'যারা স্লোগান, আবেগপূর্ণ বিতর্ক বা রাজনৈতিক উসকানি খুঁজছেন', en: 'Those looking for slogans or partisan agitation' },
    { bn: 'যারা অধ্যয়ন ছাড়াই একতরফা দলীয় সমর্থন প্রত্যাশা করেন', en: 'Those wanting blind validation without primary proof' },
    { bn: 'যারা চরমপন্থা, তাকফীর বা সাম্প্রদায়িক বিভাজন প্রচার করেন', en: 'Those promoting takfeer or sectarian hostility' },
  ];

  const methodSteps = [
    {
      num: '০১',
      enNum: '01',
      titleBn: 'মূলনীতি যাচাই',
      titleEn: 'Verify Core Principle',
      descBn: 'আবেগি দাবি নয়—কুরআন, সুন্নাহ ও উসূলুল ফিকহের মূল দলীল আগে পড়ুন।',
      descEn: 'Start with primary Quran, Sunnah, and classical Usul proofs.',
    },
    {
      num: '০২',
      enNum: '02',
      titleBn: 'আলেমদের মত তুলনা',
      titleEn: 'Compare Jurisprudence',
      descBn: 'মাকাসিদ ও মাসলাহাত সামনে রেখে নির্ভরযোগ্য ফকীহগণ কীভাবে ভারসাম্য রেখেছেন তা দেখুন।',
      descEn: 'See how trusted jurists weigh public welfare against harm.',
    },
    {
      num: '০৩',
      enNum: '03',
      titleBn: 'বাস্তবতা ও তাদরীজ প্রয়োগ',
      titleEn: 'Apply With Wisdom',
      descBn: 'ফিকহুল ওয়াকি বা সমকালীন অর্থনৈতিক-সামাজিক বাস্তবতা বুঝে ধাপে ধাপে সংস্কার বুঝুন।',
      descEn: 'Apply Fiqh al-Waqi and phased reform without diluting creed.',
    },
  ];

  return (
    <section className="relative overflow-hidden py-14 bg-muted/25 border-b border-border/70">
      <SectionBackdrop pattern="stars" patternOpacityClass="opacity-35" arabicWatermark="وَقُل رَّبِّ زِدْنِي عِلْمًا" />

      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Workbench Header & Single-Row Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-2">
              <Compass className="w-3.5 h-3.5" />
              {isBn ? 'ইসলামী রাষ্ট্রচিন্তার ওয়ার্কবেঞ্চ' : 'Governance Study Workbench'}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground m-0">
              {isBn ? 'মূলনীতি, পাঠ্যক্রম ও তুলনামূলক বিশ্লেষণ' : 'Principles, Curriculum & Comparative Framework'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={isBn ? 'গভর্নেন্স বিভাগ ট্যাব' : 'Governance study tabs'}
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-card border border-border shadow-sm"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer',
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
                )}
              >
                {isBn ? tab.labelBn : tab.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Foundations & Comparison Matrix */}
        {activeTab === 'matrix' && (
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Clean 4-item hairline editorial list */}
            <div className="lg:col-span-5 bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
              <div className="px-5 py-3.5 bg-muted/35 border-b border-border/80 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                  {t('foundations.title')}
                </span>
              </div>
              <div className="divide-y divide-border/70">
                {foundations.map((f) => (
                  <div key={f.titleKey} className="p-5 flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <f.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono text-secondary font-bold">{f.num}</span>
                        <h3 className="font-display text-base font-bold text-foreground m-0">
                          {t(f.titleKey)}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-1 mb-0">
                        {t(f.descriptionKey)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean Editorial Comparative Matrix */}
            <div className="lg:col-span-7 bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
              <div className="px-5 py-3.5 bg-muted/35 border-b border-border/80 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                  {isBn ? 'সিয়াসাহ শরইয়্যাহ বনাম প্রচলিত ব্যবস্থাপনা' : 'Siyasah Shariyyah vs Conventional Politics'}
                </span>
                <span className="text-[11px] text-primary font-semibold">
                  {isBn ? '৪টি মূল পার্থক্য' : '4 Key Distinctions'}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border/80 bg-muted/20 text-[11px] uppercase tracking-wider text-muted-foreground">
                      <th className="py-3 px-4 font-bold">{isBn ? 'বিচার্য বিষয়' : 'Criterion'}</th>
                      <th className="py-3 px-4 font-bold text-primary">{isBn ? 'ইসলামী মূলনীতি (শরীয়াহ)' : 'Islamic Principle'}</th>
                      <th className="py-3 px-4 font-bold">{isBn ? 'সুবিধাবাদী / প্রচলিত ধারা' : 'Pragmatic / Secular'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70 text-xs sm:text-sm">
                    {comparisons.map((row) => (
                      <tr key={row.axisEn} className="hover:bg-muted/20 transition-colors">
                        <td className="py-3.5 px-4 font-display font-semibold text-foreground align-top w-1/4">
                          {isBn ? row.axisBn : row.axisEn}
                        </td>
                        <td className="py-3.5 px-4 text-foreground/95 bg-primary/[0.04] align-top">
                          {isBn ? row.islamicBn : row.islamicEn}
                        </td>
                        <td className="py-3.5 px-4 text-muted-foreground align-top">
                          {isBn ? row.secularBn : row.secularEn}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Compact Interactive Syllabus Selector */}
        {activeTab === 'syllabus' && (
          <div className="grid lg:grid-cols-12 gap-6 bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-border/80 divide-y divide-border/70 bg-muted/20">
              {levels.map((lvl) => {
                const isSelected = selectedLevel === lvl.id;
                return (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setSelectedLevel(lvl.id)}
                    className={cn(
                      'w-full text-left p-5 flex items-start gap-3.5 transition-colors cursor-pointer',
                      isSelected ? 'bg-primary/10 border-l-4 border-l-primary' : 'hover:bg-muted/40'
                    )}
                  >
                    <div
                      className={cn(
                        'w-10 h-10 rounded-xl flex items-center justify-center shrink-0',
                        isSelected ? 'bg-primary text-primary-foreground' : 'bg-card border border-border text-primary'
                      )}
                    >
                      <lvl.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-foreground m-0">
                        {isBn ? lvl.titleBn : lvl.titleEn}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1 mb-0 leading-relaxed">
                        {isBn ? lvl.descBn : lvl.descEn}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-border/70">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      {isBn ? 'নির্বাচিত পাঠ্যক্রম' : 'Selected Syllabus'}
                    </span>
                    <h3 className="font-display text-xl font-bold text-foreground mt-1 mb-0">
                      {isBn ? activeLevelObj.titleBn : activeLevelObj.titleEn}
                    </h3>
                  </div>
                  <Link href="/archive?category=shura">
                    <Button size="sm" variant="outline" className="gap-1.5 rounded-xl">
                      {isBn ? 'সব আলোচনা' : 'All Archive'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>

                <div className="divide-y divide-border/70 mt-2">
                  {activeLevelObj.topics.map((topic, idx) => (
                    <Link
                      key={topic.href + idx}
                      href={topic.href}
                      className="group py-4 flex items-center justify-between gap-4 hover:px-2 rounded-lg hover:bg-muted/25 transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xs font-mono font-bold text-secondary shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="text-sm sm:text-base font-medium text-foreground group-hover:text-primary transition-colors">
                          {isBn ? topic.bn : topic.en}
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Audience Filter & 3-Step Horizontal Method */}
        {activeTab === 'methodology' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-0 bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
              <div className="p-6 border-b md:border-b-0 md:border-r border-border/80">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <h3 className="font-display text-base font-bold text-foreground m-0">
                    {isBn ? 'এই বিভাগ আপনার জন্য যদি:' : 'This section is for you if:'}
                  </h3>
                </div>
                <ul className="space-y-3 list-none ml-0 mb-0">
                  {forAudience.map((item) => (
                    <li key={item.en} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{isBn ? item.bn : item.en}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-8 h-8 rounded-full bg-destructive/15 flex items-center justify-center">
                    <X className="w-4 h-4 text-destructive" />
                  </div>
                  <h3 className="font-display text-base font-bold text-foreground m-0">
                    {isBn ? 'এই বিভাগ আপনার জন্য নয় যদি:' : 'This section is NOT for you if:'}
                  </h3>
                </div>
                <ul className="space-y-3 list-none ml-0 mb-0">
                  {notForAudience.map((item) => (
                    <li key={item.en} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <X className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                      <span>{isBn ? item.bn : item.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-0 bg-card rounded-2xl border border-border divide-y md:divide-y-0 md:divide-x divide-border/80 overflow-hidden shadow-sm">
              {methodSteps.map((step) => (
                <div key={step.enNum} className="p-6 space-y-2">
                  <span className="text-xs font-mono font-bold text-primary">
                    {isBn ? `ধাপ ${step.num}` : `STEP ${step.enNum}`}
                  </span>
                  <h4 className="font-display text-base font-bold text-foreground m-0">
                    {isBn ? step.titleBn : step.titleEn}
                  </h4>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-0">
                    {isBn ? step.descBn : step.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
