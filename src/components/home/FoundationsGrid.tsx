'use client';

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { BookOpen, Users, Scale, ShieldCheck } from 'lucide-react';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export const FoundationsGrid = () => {
  const { i18n } = useTranslation();
  const isBn = i18n.language === 'bn';

  const foundations = [
    {
      icon: BookOpen,
      titleBn: 'কুরআন ও সহীহ সুন্নাহর অগ্রাধিকার',
      titleEn: 'Primacy of Quran & Sahih Sunnah',
      descBn: 'প্রতিটি মাসআলার ভিত্তি কুরআন ও সহীহ হাদীস। জাল বা ভিত্তিহীন বর্ণনা এবং মনগড়া ব্যাখ্যা থেকে দ্বীনকে মুক্ত রাখা।',
      descEn: 'Every ruling rests on the Quran and authentic Sunnah, separating verified evidence from fabricated or weak claims.',
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
    },
    {
      icon: Users,
      titleBn: 'ইজমা ও মূলধারার ঐকমত্য',
      titleEn: 'Ijma & Mainstream Consensus',
      descBn: 'যেসব বিষয়ে পূর্বসূরি ও বর্তমান মূলধারার আলেমগণ একমত, সেগুলোকে চূড়ান্ত সমাধান হিসেবে স্পষ্টভাবে চিহ্নিত করা।',
      descEn: 'Issues agreed upon by classical and contemporary mainstream scholars are clearly marked as settled consensus.',
      iconBg: 'bg-secondary/10',
      iconColor: 'text-secondary',
    },
    {
      icon: Scale,
      titleBn: 'বৈধ ফিকহী ইখতিলাফে সম্মান',
      titleEn: 'Respecting Valid Fiqh Differences',
      descBn: 'দলীলভিত্তিক যেসব মতভেদ সাহাবা ও চার ইমামের যুগ থেকেই স্বীকৃত, তা নিয়ে তর্ক-ঝগড়া না করে পরস্পরকে সম্মান করা।',
      descEn: 'Evidence-based differences recognized since the early generations are respected without hostility or division.',
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
    },
    {
      icon: ShieldCheck,
      titleBn: 'তাকফীর ও দলাদলি পরিহার',
      titleEn: 'Zero Takfeer & Sectarianism',
      descBn: 'ভিন্ন মতের কারণে কাউকে কাফির, ফাসিক বা গোমরাহ আখ্যা না দিয়ে প্রজ্ঞা, আদব ও ভ্রাতৃত্ববোধ বজায় রাখা।',
      descEn: 'We strictly reject personal attacks, labeling, and takfeer over valid scholarly differences.',
      iconBg: 'bg-secondary/10',
      iconColor: 'text-secondary',
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <SectionBackdrop arabicWatermark="إِنِ الْحُكْمُ إِلَّا لِلَّهِ" />

      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="badge-islamic mb-4">
            {isBn ? 'আমাদের মূলনীতি' : 'Core Resolution Pillars'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 mt-0">
            {isBn ? 'বিবাদ নিরসনের ৪ ভিত্তি' : '4 Pillars of Resolving Disputes'}
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            {isBn
              ? 'সাধারণ মুসলিমদের মধ্যে মতবিরোধ দূর করে ঐক্য গড়ার শরীয়াহসম্মত মানদণ্ড'
              : 'The scholarly framework we use to turn confusion into clarity and unity'}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {foundations.map((f) => (
            <motion.div
              key={f.titleEn}
              variants={item}
              className="group relative rounded-3xl p-8 bg-card border border-border/80 hover:border-primary/50 transition-all duration-300 hover:shadow-xl shadow-md"
            >
              <div className={`w-14 h-14 rounded-xl ${f.iconBg} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform`}>
                <f.icon className={`w-7 h-7 ${f.iconColor}`} />
              </div>

              <h3 className="font-display text-xl font-bold text-foreground mb-2.5 mt-0 group-hover:text-primary transition-colors">
                {isBn ? f.titleBn : f.titleEn}
              </h3>

              <p className="text-muted-foreground leading-relaxed text-sm mb-0">
                {isBn ? f.descBn : f.descEn}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
