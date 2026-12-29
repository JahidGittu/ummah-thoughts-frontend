'use client';

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Sparkles,
  BookOpen,
  HeartHandshake,
  Coins,
  Scale,
  Landmark,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export const FeaturedCategories = () => {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';

  const categories = [
    {
      icon: Sparkles,
      titleBn: 'আকীদা ও তাওহীদ',
      titleEn: 'Aqidah & Creed Clarity',
      descBn: 'তাওহীদ, শিরক, বিদআত, উসিলা ও আকীদার স্পর্শকাতর বিষয়ে বিভ্রান্তি নিরসন।',
      descEn: 'Clarifying Creed, Tawheed, Bid’ah, and common misconceptions with authentic evidence.',
      count: 42,
      color: 'primary',
      href: '/topics',
    },
    {
      icon: BookOpen,
      titleBn: 'নামাজ, রোজা ও ইবাদত',
      titleEn: 'Prayer, Fasting & Worship',
      descBn: 'তারাবীহ, রাফউল ইয়াদাইন, আমীন, কুনূত ও ইবাদতের ফিকহী মতভেদের সহজ সমাধান।',
      descEn: 'Practical consensus and respectful Ikhtilaf on Tarawih, prayer details, and fasting.',
      count: 68,
      color: 'secondary',
      href: '/topics',
    },
    {
      icon: HeartHandshake,
      titleBn: 'পারিবারিক ও সামাজিক মাসআলা',
      titleEn: 'Family & Social Issues',
      descBn: 'বিয়ে, তালাক, পর্দা, মীরাছ, সামাজিক আচার-অনুষ্ঠান ও মিলাদ-কিয়াম প্রসঙ্গ।',
      descEn: 'Guidance on marriage, inheritance, social customs, and avoiding harmful innovations.',
      count: 54,
      color: 'primary',
      href: '/topics',
    },
    {
      icon: Coins,
      titleBn: 'হালাল-হারাম ও অর্থনীতি',
      titleEn: 'Halal-Haram & Finance',
      descBn: 'ব্যাংকিং, সুদ, ব্যবসা, অনলাইন আয় ও যাকাতের সমসাময়িক ফতোয়া ও সারমর্ম।',
      descEn: 'Verified guidance on banking, interest, modern trade, digital income, and Zakat.',
      count: 39,
      color: 'secondary',
      href: '/tools',
    },
    {
      icon: Scale,
      titleBn: 'ইখতিলাফের আদব ও উসূল',
      titleEn: 'Ethics of Disagreement',
      descBn: 'মাযহাব বনাম লা-মাযহাব বিতর্ক, হাদীস যাচাই এবং মতভেদে ভ্রাতৃত্ব রক্ষার নীতি।',
      descEn: 'How classical schools interact, Hadith grading basics, and preserving Muslim unity.',
      count: 31,
      color: 'primary',
      href: '/methodology',
    },
    {
      icon: Landmark,
      titleBn: 'ইসলামী শাসনব্যবস্থা (সিয়াসাহ)',
      titleEn: 'Islamic Governance (Dedicated)',
      descBn: 'শূরা, ন্যায়বিচার, তাদরীজ ও ইসলামী রাষ্ট্রচিন্তার ওপর আমাদের স্বতন্ত্র বিভাগ।',
      descEn: 'Visit our dedicated Islamic Governance hub for Shura, justice, and political fiqh.',
      count: 48,
      color: 'secondary',
      href: '/governance',
    },
  ];

  return (
    <section className="relative overflow-hidden py-20 bg-muted/20">
      <SectionBackdrop
        pattern="default"
        patternOpacityClass="opacity-35"
        arabicWatermark="وَتَعَاوَنُوا عَلَى الْبِرِّ"
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            {isBn ? 'বিষয়ভিত্তিক সমাধান' : 'Explore By Subject'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 mt-0">
            {isBn ? 'যেসব বিষয়ে বিভ্রান্তি দূর করা হয়' : 'Key Areas of Clarified Rulings'}
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            {isBn
              ? 'আকীদা ও ইবাদত থেকে শুরু করে অর্থনীতি ও ইসলামী শাসনব্যবস্থা — প্রতিটি বিষয়ের যাচাইকৃত সারমর্ম'
              : 'From daily worship and family rulings to finance and our dedicated Islamic Governance hub'}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {categories.map((cat) => (
            <motion.div key={cat.titleEn} variants={item}>
              <Link href={cat.href} className="group block category-card h-full">
                <div className="h-full flex flex-col">
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                        cat.color === 'primary'
                          ? 'bg-primary/10 text-primary'
                          : 'bg-secondary/10 text-secondary'
                      }`}
                    >
                      <cat.icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        cat.color === 'primary'
                          ? 'bg-primary/10 text-primary'
                          : 'bg-secondary/10 text-secondary'
                      }`}
                    >
                      {cat.count}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-foreground mb-2 mt-0 group-hover:text-primary transition-colors">
                    {isBn ? cat.titleBn : cat.titleEn}
                  </h3>

                  <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-0">
                    {isBn ? cat.descBn : cat.descEn}
                  </p>

                  <div className="mt-4 flex items-center gap-1 text-xs font-medium text-muted-foreground group-hover:text-primary transition-colors">
                    <span>
                      {cat.href === '/governance'
                        ? isBn
                          ? 'স্বতন্ত্র বিভাগ দেখুন'
                          : 'Open Governance Hub'
                        : t('common.discussions')}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
