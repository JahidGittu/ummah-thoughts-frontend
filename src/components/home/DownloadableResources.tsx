'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FileText, Share2, Eye, BookOpen, Scale, Landmark, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';
import { BriefModalViewer } from '@/components/shared/BriefModalViewer';
import { shareBriefItem, type BriefDetailItem } from '@/lib/shareBrief';

const itemVariant = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

interface ResourceCard extends BriefDetailItem {
  icon: typeof BookOpen;
  metaEn: string;
  metaBn: string;
}

export const DownloadableResources = () => {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const [modalItem, setModalItem] = useState<BriefDetailItem | null>(null);

  const resources: ResourceCard[] = [
    {
      id: 'prayer-ikhtilaf-summary',
      icon: BookOpen,
      type: 'Summary',
      titleEn: 'Prayer Ikhtilaf: Verified Summary',
      titleBn: 'নামাজের ইখতিলাফ: যাচাইকৃত সারমর্ম',
      descEn: 'Clear verdict on Tarawih, Raf-ul-Yadain, and Ameen without conflict.',
      descBn: 'তারাবীহ, রাফউল ইয়াদাইন ও আমীন নিয়ে বিবাদ নিরসনের সংক্ষিপ্ত দলীল।',
      verdictEn: 'Valid Ikhtilaf · Unity First',
      verdictBn: 'গ্রহণযোগ্য ইখতিলাফ · বিবাদ নিষিদ্ধ',
      metaEn: 'Verified Brief · Summary',
      metaBn: 'যাচাইকৃত সারমর্ম · স্টাডি নোট',
      pointsEn: [
        'Both 8 and 20 Rakats Tarawih have authentic precedent; mosque unity comes first.',
        'Raf-ul-Yadain and silent/audible Ameen are recognized Sunnah differences.',
        'Accusing fellow worshippers of Bid’ah over valid Fiqh differences is prohibited.',
      ],
      pointsBn: [
        'তারাবীহ ৮ ও ২০ রাকাত উভয়ের পক্ষেই সালাফের প্রামাণিক ভিত্তি রয়েছে; মসজিদের ঐক্য অগ্রগণ্য।',
        'রাফউল ইয়াদাইন ও আস্তে/জোরে আমীন উভয়ই স্বীকৃত সুন্নাহর অন্তর্ভুক্ত—নামাজের কোনো ক্ষতি হয় না।',
        'দলীলভিত্তিক ফিকহী মতভেদ নিয়ে মুসল্লিদের কটাক্ষ বা বিদআতি আখ্যা দেওয়া সম্পূর্ণ নিষিদ্ধ।',
      ],
      refsEn: [
        'Dr. Khandaker Abdullah Jahangir (rh.) — Ihya-us-Sunan',
        'Mufti Abdul Malek — Al-Kawsar Fiqh Notes',
        'Shaykh Ahmadullah — As-Sunnah Q&A Archives',
      ],
      refsBn: [
        'ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.) — এহইয়াউস সুনান / সুন্নাহ ও বিদআত',
        'মাওলানা মুফতি আবদুল মালেক — মাসিক আল-কাউসার ফিকহী পর্যালোচনা',
        'শায়খ আহমাদুল্লাহ — আস-সুন্নাহ প্রশ্নোত্তর আর্কাইভ',
      ],
    },
    {
      id: 'aqidah-misconceptions-guide',
      icon: FileText,
      type: 'Guide',
      titleEn: 'Aqidah & Common Misconceptions',
      titleBn: 'আকীদা ও প্রচলিত ভুল ধারণা নিরসন',
      descEn: 'Separating authentic Tawheed from weak stories and social myths.',
      descBn: 'জাল হাদীস ও প্রচলিত কুসংস্কার বনাম সহীহ আকীদার প্রামাণিক নির্দেশিকা।',
      verdictEn: 'Consensus · Evidence-Based',
      verdictBn: 'সর্বসম্মত · সহীহ সনদভিত্তিক',
      metaEn: 'Verified Guide · Referenced',
      metaBn: 'যাচাইকৃত গাইড · রেফারেন্সসহ',
      pointsEn: [
        'Always verify Hadith authenticity before preaching or building religious practices.',
        'Distinguish lawful supplication/Tawassul from impermissible customs.',
        'Avoid hasty Takfeer (declaring Muslims outside Islam) over unclear expressions.',
      ],
      pointsBn: [
        'দ্বীনি আমল ও বয়ানের পূর্বে হাদীসের সনদ ও প্রামাণিকতা যাচাই করা অপরিহার্য।',
        'কুরআন-সুন্নাহ সম্মত উসিলা ও দুআর সাথে প্রচলিত ভিত্তিহীন প্রথার পার্থক্য স্পষ্ট রাখা।',
        'অস্পষ্ট বিষয়ে কোনো মুসলিমকে হুট করে তাকফীর করা থেকে বিরত থাকা।',
      ],
      refsEn: [
        'Dr. Khandaker Abdullah Jahangir (rh.) — Hadiser Name Jaliati',
        'Dr. Enayetullah Abbasi — Ahlus Sunnah Comparative Notes',
      ],
      refsBn: [
        'ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.) — হাদীসের নামে জালিয়াতি ও ইসলামী আকীদা',
        'ড. এনায়েত উল্লাহ আব্বাসী — আহলুস সুন্নাহ তুলনামূলক আলোচনা',
      ],
    },
    {
      id: 'halal-banking-checklist',
      icon: Scale,
      type: 'Checklist',
      titleEn: 'Riba, Banking & Halal Finance',
      titleBn: 'সুদ, ব্যাংকিং ও হালাল উপার্জন',
      descEn: 'Practical ruling on bank interest, salary accounts, and Islamic finance.',
      descBn: 'ব্যাংকের লভ্যাংশ, স্যালারি অ্যাকাউন্ট ও হালাল উপার্জনের চূড়ান্ত নির্দেশনা।',
      verdictEn: 'Scholarly Consensus · Riba Haram',
      verdictBn: 'সর্বসম্মত সিদ্ধান্ত · সুদ হারাম',
      metaEn: 'Verified Checklist · Fiqh',
      metaBn: 'যাচাইকৃত চেকলিস্ট · ফিকহ',
      pointsEn: [
        'Conventional interest (Riba) is unanimously forbidden in Quran and Sunnah.',
        'Unavoidable interest credited to salary accounts must be given away without reward intent.',
        'Verify actual Shariah audit compliance of banking contracts, not merely labels.',
      ],
      pointsBn: [
        'প্রচলিত ব্যাংকের নির্ধারিত সুদ সর্বসম্মতভাবে "রিবা" এবং তা ব্যবহার করা হারাম।',
        'বাধ্যতামূলক স্যালারি অ্যাকাউন্টে সুদ যোগ হলে নিজের কাজে না লাগিয়ে সওয়াবের নিয়ত ছাড়া জনকল্যাণে দান করতে হবে।',
        'ব্যাংক বা বিনিয়োগের নামে লেবেল নয়, বরং প্রকৃত শরীয়াহ চুক্তি ও মুদারাবা নীতি যাচাই জরুরি।',
      ],
      refsEn: [
        'Mufti Abdul Malek — Contemporary Financial Rulings',
        'Shaykh Ahmadullah — Halal Earning Series',
      ],
      refsBn: [
        'মাওলানা মুফতি আবদুল মালেক — সমসাময়িক অর্থনৈতিক ফতোয়া',
        'শায়খ আহমাদুল্লাহ — হালাল উপার্জন ও ব্যাংকিং প্রশ্নোত্তর',
      ],
    },
    {
      id: 'adab-ikhtilaf-siyasah',
      icon: Landmark,
      type: 'Reference',
      titleEn: 'Adab of Ikhtilaf & Governance',
      titleBn: 'ইখতিলাফের আদব ও শাসনব্যবস্থা',
      descEn: 'Classical rules of scholarly disagreement and balanced Siyasah Shariyyah.',
      descBn: 'মতভেদের আদব ও ইসলামী শাসনব্যবস্থার মৌলিক ভারসাম্যমূলক রূপরেখা।',
      verdictEn: 'Balanced Methodology',
      verdictBn: 'ভারসাম্যপূর্ণ উসূল',
      metaEn: 'Reference Brief · Usul',
      metaBn: 'যাচাইকৃত রেফারেন্স নোট',
      pointsEn: [
        'Distinguish Ijma, Jumhur, valid Ikhtilaf, and Shadh opinions clearly.',
        'Speak truth with wisdom while preventing social fitnah and chaos.',
        'Understand Shura, public trust (Amanah), and gradual reform (Tadrij).',
      ],
      pointsBn: [
        'ইজমা, জুমহুর, গ্রহণযোগ্য ইখতিলাফ ও শায মতের মধ্যকার সূক্ষ্ম পার্থক্য চেনা।',
        'সমাজে ফিতনা ও বিভেদ না ছড়িয়ে আদব ও প্রজ্ঞার সাথে সত্য তুলে ধরা।',
        'রাষ্ট্রীয় আমানত, শূরা এবং তাদরীজ (ধাপে ধাপে সংস্কার) মূলনীতি অনুধাবন।',
      ],
      refsEn: [
        'Mufti Mustakunnobi Qasemi — Islami Adab & Tazkiyah',
        'Al-Siyasah al-Shariyyah (Ibn Taymiyyah)',
      ],
      refsBn: [
        'মুফতি মুস্তাকুন্নবী কাসেমী — ইসলামী আদব ও তাজকিয়াহ',
        'ইমাম ইবনে তাইমিয়া (রহ.) — আস-সিয়াসাতুশ শরইয়্যাহ',
      ],
    },
  ];

  return (
    <section className="relative overflow-hidden py-20 bg-muted/30">
      <SectionBackdrop
        pattern="arch"
        patternOpacityClass="opacity-35"
        arabicWatermark="ن وَالْقَلَمِ وَمَا يَسْطُرُونَ"
      />

      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            {isBn ? 'সংক্ষিপ্ত সারমর্ম নোট' : 'Verified Study Briefs'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 mt-0">
            {isBn ? 'এক নজরে যাচাইকৃত সারমর্ম' : 'Scholar-Verified Quick Briefs'}
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            {isBn
              ? 'ক্লিন মডালে মূল সারমর্ম ও দলীল দেখুন এবং এক ক্লিকে ফেসবুকসহ যেকোনো জায়গায় শেয়ার করুন'
              : 'Open any concise brief in a clean modal view or share it directly with its headline'}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {resources.map((res) => (
            <motion.div
              key={res.id}
              variants={itemVariant}
              className="group bg-card rounded-2xl border border-border/80 p-6 hover:border-primary/50 hover:shadow-xl transition-all duration-300 shadow-sm flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center">
                  <res.icon className="w-5 h-5 text-primary" />
                </div>
                <Badge variant="outline" className="text-xs">
                  {res.type}
                </Badge>
              </div>

              <h3 className="font-display text-base font-semibold text-foreground mb-2 mt-0 group-hover:text-primary transition-colors">
                {isBn ? res.titleBn : res.titleEn}
              </h3>

              <p className="text-muted-foreground text-sm mb-4 flex-1">
                {isBn ? res.descBn : res.descEn}
              </p>

              <div className="text-xs text-muted-foreground mb-4">
                {isBn ? res.metaBn : res.metaEn}
              </div>

              <div className="grid grid-cols-2 gap-2 mt-auto">
                <Button
                  variant="default"
                  size="sm"
                  className="gap-1.5"
                  onClick={() => setModalItem(res)}
                >
                  <Eye className="w-3.5 h-3.5" />
                  {isBn ? 'দেখুন' : 'View'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={() => shareBriefItem(res, isBn)}
                >
                  <Share2 className="w-3.5 h-3.5" />
                  {isBn ? 'শেয়ার' : 'Share'}
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-10">
          <Link href="/archive">
            <Button variant="ghost" className="gap-2">
              {t('resources.viewAll')}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      <BriefModalViewer item={modalItem} isBn={isBn} onClose={() => setModalItem(null)} />
    </section>
  );
};
