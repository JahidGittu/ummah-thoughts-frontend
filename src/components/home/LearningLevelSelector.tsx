'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Brain, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';

export const LearningLevelSelector = () => {
  const { i18n } = useTranslation();
  const [selectedLevel, setSelectedLevel] = useState('beginner');
  const isBn = i18n.language === 'bn';

  const levels = [
    {
      id: 'beginner',
      icon: BookOpen,
      titleEn: 'Quick Final Summary',
      titleBn: 'সহজ চূড়ান্ত সারমর্ম',
      descEn: 'Just want the verified practical takeaway in plain language without heavy jargon.',
      descBn: 'সাধারণ পাঠক হিসেবে জটিল পরিভাষা ছাড়াই সরাসরি আলেমদের যাচাইকৃত সারমর্ম জানুন।',
      topicsEn: ['20 vs 8 Rakats Tarawih', 'Rizq, Dua & Tawakkul', 'Daily Ibadah Basics'],
      topicsBn: ['তারাবীহ ৮ না ২০ রাকাত', 'জামাতে আমীন ও রাফউল ইয়াদাইন', 'প্রাত্যহিক নামাজ ও ওযু'],
    },
    {
      id: 'intermediate',
      icon: GraduationCap,
      titleEn: 'Scholar Comparison',
      titleBn: 'তুলনামূলক আলেম মতামত',
      descEn: 'Compare what our trusted scholars said, their reasoning, and where they agree.',
      descBn: 'বিতর্কিত বিষয়ে ড. জাহাঙ্গীর, শায়খ আহমাদুল্লাহ ও মুফতি আবদুল মালেকের মতের সমন্বয় দেখুন।',
      topicsEn: ['Bank Interest vs Islamic Banking', 'Milad, Qiyam & Etiquette', 'Ikhtilaf vs Bid’ah'],
      topicsBn: ['ব্যাংক লভ্যাংশ ও সুদ', 'মিলাদ, কিয়াম ও প্রচলিত আমল', 'ইখতিলাফ বনাম বিদআত'],
    },
    {
      id: 'advanced',
      icon: Brain,
      titleEn: 'Deep Usul & References',
      titleBn: 'গভীর দলীল ও উসূল',
      descEn: 'Study full Hadith chains, Usul al-Fiqh principles, and classical Arabic citations.',
      descBn: 'গবেষক ও তালিবে ইলমদের জন্য পূর্ণ হাদীস সনদ, উসূলে ফিকহ ও কিতাবের রেফারেন্স।',
      topicsEn: ['Principles of Hadith Grading', 'Fiqh of Ikhtilaf (Adab)', 'Siyasah Shariyyah & Governance'],
      topicsBn: ['হাদীস যাচাইয়ের মূলনীতি', 'ইখতিলাফের ফিকহ ও আদব', 'সিয়াসাহ শরইয়্যাহ ও শাসননীতি'],
    },
  ];

  return (
    <section className="relative overflow-hidden py-20 bg-muted/20">
      <SectionBackdrop
        pattern="stars"
        patternOpacityClass="opacity-40"
        arabicWatermark="وَقُل رَّبِّ زِدْنِي عِلْمًا"
      />

      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="badge-islamic mb-4">
            <BookOpen className="w-4 h-4" />
            {isBn ? 'আপনার প্রয়োজন অনুযায়ী স্তর' : 'Choose Your Reading Depth'}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 mt-0">
            {isBn ? 'কোন স্তরের সমাধান খুঁজছেন?' : 'How Deep Do You Want To Explore?'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base">
            {isBn
              ? 'সাধারণ মুসলিমদের জন্য সহজ সারমর্ম থেকে শুরু করে গবেষকদের জন্য পূর্ণ দলীল — একই জায়গায়'
              : 'From plain-language final summaries to full scholarly references — tailored to your level'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {levels.map((level, index) => {
            const isSelected = selectedLevel === level.id;
            return (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                onClick={() => setSelectedLevel(level.id)}
                className={`card-islamic-glow relative overflow-hidden p-7 rounded-3xl border transition-all duration-300 cursor-pointer flex flex-col ${
                  isSelected
                    ? 'border-primary shadow-xl shadow-primary/10 ring-1 ring-primary/20'
                    : 'border-border/80 hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'
                    }`}
                  >
                    <level.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground m-0">
                    {isBn ? level.titleBn : level.titleEn}
                  </h3>
                </div>

                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {isBn ? level.descBn : level.descEn}
                </p>

                <div className="space-y-2 flex-1">
                  <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-2">
                    {isBn ? 'উদাহরণ বিষয়:' : 'Example Topics:'}
                  </p>
                  <ul className="space-y-1.5 list-none ml-0 mb-0">
                    {(isBn ? level.topicsBn : level.topicsEn).map((topic, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <Link href={`/topics?level=${level.id}`} onClick={(e) => e.stopPropagation()}>
                    <Button
                      variant={isSelected ? 'default' : 'outline'}
                      className="w-full gap-2 rounded-xl"
                    >
                      {isBn ? 'এই স্তরে দেখুন' : 'Explore Level'}
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
