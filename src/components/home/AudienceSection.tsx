'use client';

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Check, X, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';

export const AudienceSection = () => {
  const { i18n } = useTranslation();
  const isBn = i18n.language === 'bn';

  const forAudience = [
    {
      en: 'Muslims tired of online arguments seeking calm, scholar-verified clarity',
      bn: 'সাধারণ মুসলিম যারা অনলাইন ঝগড়া-বিবাদ ছেড়ে বিশ্বস্ত আলেমদের যাচাইকৃত সমাধান চান',
    },
    {
      en: 'Seekers who want to know what is agreed upon vs. valid scholarly ikhtilaf',
      bn: 'যারা বুঝতে চান কোন বিষয়টি চূড়ান্ত ফরজ/হারাম আর কোনটি গ্রহণযোগ্য ফিকহী মতভেদ',
    },
    {
      en: 'Students & callers who want authentic references before sharing a ruling',
      bn: 'যারা কুরআন-হাদীসের প্রামাণিক রেফারেন্সসহ সঠিক সারমর্ম জানতে ও জানাতে আগ্রহী',
    },
  ];

  const notForAudience = [
    {
      en: 'Those looking to insult scholars, fuel sectarianism, or spread takfeer',
      bn: 'যারা আলেমদের অসম্মান, দলাদলি বা একে অপরকে তাকফীর/বিদ্বেষ ছড়াতে চান',
    },
    {
      en: 'Those searching for out-of-context viral clips to win social media debates',
      bn: 'যারা সোশ্যাল মিডিয়ায় তর্ক জেতার জন্য খণ্ডিত ভিডিও ক্লিপ বা আক্রমণ খোঁজেন',
    },
    {
      en: 'Those rejecting authentic evidence and mainstream consensus out of bias',
      bn: 'যারা দলীল ও জুমহুর আলেমদের মতামত উপেক্ষা করে অন্ধ গোঁড়ামি করতে চান',
    },
  ];

  return (
    <section className="relative overflow-hidden py-20 bg-muted/30 border-b border-border">
      <SectionBackdrop
        pattern="arch"
        patternOpacityClass="opacity-40"
        arabicWatermark="فَبَشِّرْ عِبَادِ"
      />

      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Users className="w-4 h-4" />
            {isBn ? 'এই প্ল্যাটফর্ম কার জন্য' : 'Who This Platform Is For'}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-3 mt-0">
            {isBn ? 'বিবাদ নয়, সমাধানের পথ খুঁজছেন?' : 'Seeking Clarity Over Conflict?'}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm">
            {isBn
              ? 'উম্মাহর ঐক্য ও সঠিক দ্বীনি বুঝের জন্য আমাদের লক্ষ্য একদম সুস্পষ্ট।'
              : 'Our standard is clear — evidence, scholar verification, and brotherhood.'}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-md border border-primary/25 p-7 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Check className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display text-base font-semibold text-foreground m-0">
                {isBn ? 'এই প্ল্যাটফর্ম আপনার জন্য যদি:' : 'This platform is for you if:'}
              </h3>
            </div>
            <ul className="space-y-4 list-none ml-0 mb-6 flex-1">
              {forAudience.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-muted-foreground text-sm leading-relaxed">
                    {isBn ? item.bn : item.en}
                  </span>
                </li>
              ))}
            </ul>
            <div className="pt-5 border-t border-border">
              <Link href="/archive">
                <Button size="sm" variant="outline" className="gap-2 w-full sm:w-auto">
                  {isBn ? 'যাচাইকৃত সমাধান দেখুন' : 'Explore Verified Rulings'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl shadow-md border border-destructive/20 p-7 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                <X className="w-5 h-5 text-destructive" />
              </div>
              <h3 className="font-display text-base font-semibold text-foreground m-0">
                {isBn ? 'এই প্ল্যাটফর্ম আপনার জন্য নয় যদি:' : 'This platform is NOT for you if:'}
              </h3>
            </div>
            <ul className="space-y-4 list-none ml-0 mb-6 flex-1">
              {notForAudience.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-destructive/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="w-3 h-3 text-destructive" />
                  </div>
                  <span className="text-muted-foreground text-sm leading-relaxed">
                    {isBn ? item.bn : item.en}
                  </span>
                </li>
              ))}
            </ul>
            <div className="pt-5 border-t border-border">
              <Link href="/methodology">
                <Button size="sm" variant="outline" className="gap-2 w-full sm:w-auto">
                  {isBn ? 'আমাদের যাচাই পদ্ধতি পড়ুন' : 'Read Our Methodology'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
