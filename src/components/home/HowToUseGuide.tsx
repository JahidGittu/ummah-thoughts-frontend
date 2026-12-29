'use client';

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Compass, MessageCircleQuestion, BookCheck, ShieldCheck } from 'lucide-react';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';

export const HowToUseGuide = () => {
  const { i18n } = useTranslation();
  const isBn = i18n.language === 'bn';

  const steps = [
    {
      number: '01',
      icon: MessageCircleQuestion,
      titleEn: 'Collect the Real Dispute',
      titleBn: 'প্রচলিত বিবাদ ও প্রশ্ন চিহ্নিত করা',
      descEn: 'We identify everyday fiqh, aqidah, and social issues causing confusion and conflict among Muslims.',
      descBn: 'মুসলিম সমাজে যেসব আমল, আকীদা ও সামাজিক বিষয় নিয়ে সাধারণ মানুষের মধ্যে ঝগড়া-বিবাদ চলছে তা সংগ্রহ করা হয়।',
    },
    {
      number: '02',
      icon: BookCheck,
      titleEn: 'Cross-Check Trusted Scholars & Dalil',
      titleBn: 'কুরআন-হাদীস ও বিশ্বস্ত আলেমদের মত যাচাই',
      descEn: 'Every issue is cross-verified across Quran, Sahih Hadith, and the published works of our trusted scholar panel.',
      descBn: 'কুরআন, সহীহ হাদীস এবং ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর, শায়খ আহমাদুল্লাহ, মাওলানা আবদুল মালেকসহ মূলধারার আলেমদের মতামত মিলিয়ে দেখা হয়।',
    },
    {
      number: '03',
      icon: ShieldCheck,
      titleEn: 'Publish the Final Verified Summary',
      titleBn: 'সহজ ভাষায় চূড়ান্ত সারমর্ম প্রকাশ',
      descEn: 'We present a clear, non-sectarian summary showing what is agreed upon and where respectful ikhtilaf exists.',
      descBn: 'তর্ক-বিতর্ক না বাড়িয়ে সাধারণ মানুষের বোঝার উপযোগী চূড়ান্ত সমাধান ও কোথায় বৈধ ইখতিলাফ রয়েছে তা স্পষ্ট তুলে ধরা হয়।',
    },
  ];

  return (
    <section className="relative overflow-hidden py-20 bg-gradient-to-b from-background to-muted/30">
      <SectionBackdrop
        pattern="arch"
        patternOpacityClass="opacity-40"
        arabicWatermark="ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ"
      />

      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="badge-islamic mb-4">
            <Compass className="w-4 h-4" />
            {isBn ? 'আমাদের যাচাইকরণ প্রক্রিয়া' : 'How Verification Works'}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 mt-0">
            {isBn ? 'কীভাবে আমরা একটি বিবাদের সমাধান তৈরি করি' : 'How We Resolve Disputed Issues'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base">
            {isBn
              ? '৩ ধাপের স্বচ্ছ যাচাই প্রক্রিয়া — আবেগ নয়, প্রামাণিক দলীল ও আলেমদের সমন্বিত সারমর্ম'
              : 'A transparent 3-step verification pipeline built on evidence and scholar consensus'}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Connection Line stops cleanly at last icon center */}
            <div className="hidden md:block absolute left-7 top-7 bottom-7 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary/30" />

            <div className="space-y-6">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  className="flex items-start gap-6"
                >
                  <div className="relative flex-shrink-0 z-10">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg">
                      <step.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-secondary text-secondary-foreground text-xs font-bold flex items-center justify-center">
                      {step.number}
                    </span>
                  </div>
                  <div className="card-islamic-glow p-6 rounded-2xl border border-border/80 flex-1">
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1.5 mt-0">
                      {isBn ? step.titleBn : step.titleEn}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm mb-0">
                      {isBn ? step.descBn : step.descEn}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <p className="text-sm text-muted-foreground italic max-w-lg mx-auto mb-0">
              {isBn
                ? '"দলীল জানুন, আলেমদের সম্মান করুন — অযথা বিবাদ ও বিভক্তি থেকে বাঁচুন।"'
                : '"Respect authentic evidence, honor trusted scholars — avoid needless division."'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
