'use client';

import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck, CheckCircle2, Scale, AlertTriangle, ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';
import { ScholarProfileCard } from '@/components/scholars/ScholarProfileCard';
import { TRUSTED_SCHOLARS_FALLBACK } from '@/data/archiveData';

export function ScholarPanelSection() {
  const { i18n } = useTranslation();
  const router = useRouter();
  const isBn = i18n.language === 'bn';

  const verdictTiers = [
    {
      icon: CheckCircle2,
      color: 'text-primary bg-primary/10 border-primary/25',
      titleBn: 'সর্বসম্মত / জুমহুর (চূড়ান্ত)',
      titleEn: 'Consensus / Jumhur (Final)',
      descBn: 'যেসব বিষয়ে কুরআন-সুন্নাহ ও মূলধারার সকল আলেম একমত — সেখানে দ্বিধার সুযোগ নেই।',
      descEn: 'Clear rulings agreed upon by Quran, Sunnah, and mainstream scholarship.',
    },
    {
      icon: Scale,
      color: 'text-secondary bg-secondary/10 border-secondary/25',
      titleBn: 'গ্রহণযোগ্য ইখতিলাফ (তর্ক পরিহার্য)',
      titleEn: 'Valid Ikhtilaf (No Quarrel)',
      descBn: 'দলীলভিত্তিক বৈধ মতভেদ — উভয় মতই গ্রহণযোগ্য; এগুলো নিয়ে ঝগড়া-বিবাদ বা তাকফীর নিষিদ্ধ।',
      descEn: 'Legitimate scholarly differences backed by evidence — mutual respect is mandatory.',
    },
    {
      icon: AlertTriangle,
      color: 'text-destructive bg-destructive/10 border-destructive/25',
      titleBn: 'প্রমাণহীন / বিচ্যুত মত',
      titleEn: 'Unverified / Deviant Claim',
      descBn: 'জাল হাদীস, অপব্যাখ্যা বা সামাজিক বিভ্রান্তি — নির্ভরযোগ্য আলেমদের রেফারেন্সসহ খণ্ডন।',
      descEn: 'Weak/fabricated claims or distortions clarified with authentic primary sources.',
    },
  ];

  return (
    <section className="relative overflow-hidden py-16 bg-muted/25 border-y border-border">
      <SectionBackdrop
        pattern="sm"
        patternOpacityClass="opacity-35"
        arabicWatermark="وَلْتَكُن مِّنكُمْ أُمَّةٌ"
      />

      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-medium mb-3">
            <ShieldCheck className="w-4 h-4" />
            {isBn ? 'বিশ্বস্ত আলেম যাচাইকরণ মানদণ্ড' : 'Trusted Scholar Verification Panel'}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 mt-0">
            {isBn
              ? 'যাদের রচনা, ফতোয়া ও বক্তব্য থেকে যাচাইকৃত সারমর্ম'
              : 'Whose Verified Scholarship Grounds Our Summaries'}
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-sm sm:text-base">
            {isBn
              ? 'ফেসবুক-ইউটিউবের খণ্ডিত ক্লিপ নয় — দেশের সর্বজনশ্রদ্ধেয় মূলধারার আহলুস সুন্নাহ আলেমগণের কিতাব, ফতোয়া ও প্রমাণিত অবস্থানের সমন্বয়ে প্রতিটি বিবাদের চূড়ান্ত সারমর্ম তুলে ধরা হয়।'
              : 'Instead of viral clips and online arguments, every disputed topic is cross-checked against books, fatwas, and verified positions of respected mainstream scholars.'}
          </p>
        </div>

        {/* Full-Width 2-Column Symmetrical Scholar Profile Grid (2 per row) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {TRUSTED_SCHOLARS_FALLBACK.map((scholar, idx) => {
            const queryTerm = isBn ? scholar.name.split(' ').slice(-2)[0] || scholar.name : scholar.nameEn;
            return (
              <ScholarProfileCard
                key={scholar.id}
                name={isBn ? scholar.name : scholar.nameEn}
                initials={isBn ? scholar.initialsBn : scholar.initialsEn}
                photoUrl={scholar.photoUrl}
                institution={isBn ? scholar.institutionBn : scholar.institutionEn}
                specialization={isBn ? scholar.specializationBn : scholar.specialization}
                bio={isBn ? scholar.bioBn : scholar.bioEn}
                tags={isBn ? scholar.tagsBn : scholar.tagsEn}
                notableWorks={isBn ? scholar.notableWorksBn : scholar.notableWorksEn}
                worksCount={scholar.worksCount}
                bannerGradient={scholar.bannerGradient}
                isBn={isBn}
                actionLabel={isBn ? 'মাসআলা ও বয়ান দেখুন' : 'View Rulings'}
                delay={idx * 0.05}
                onClick={() => router.push(`/archive?q=${encodeURIComponent(queryTerm)}`)}
              />
            );
          })}
        </div>

        {/* 3-Tier Verdict Classification Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {verdictTiers.map((tier) => (
            <div
              key={tier.titleEn}
              className="bg-card rounded-2xl border border-border/80 p-5 flex items-start gap-3.5 shadow-sm"
            >
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${tier.color}`}>
                <tier.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-foreground mb-1 mt-0">
                  {isBn ? tier.titleBn : tier.titleEn}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-0">
                  {isBn ? tier.descBn : tier.descEn}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center flex flex-wrap items-center justify-center gap-3">
          <Link href="/scholars">
            <Button variant="outline" size="sm" className="gap-2 rounded-full">
              <BookOpen className="w-4 h-4" />
              {isBn
                ? 'এই ধারার সকল আলেম ও কিতাব দেখুন'
                : 'Explore All Verified Scholars'}
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
