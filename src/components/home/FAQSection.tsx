'use client';

import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HelpCircle, ArrowRight } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';

export const FAQSection = () => {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';

  const faqs = [
    {
      questionEn: 'When scholars differ on an everyday Mas’ala (like 8 vs 20 Tarawih), what should a lay Muslim do?',
      questionBn: 'তারাবীহ ৮ না ২০ রাকাত বা রাফউল ইয়াদাইনের মতো বিষয়ে সাধারণ মানুষ কোনটি মানবে?',
      answerEn: 'Both have valid scholarly roots. Follow the authentic position taught by your trusted scholars without mocking or fighting others, and avoid creating division in the masjid.',
      answerBn: 'উভয় আমলেরই দলীল ও সালাফের নজির রয়েছে। বিশ্বস্ত আলেমদের নির্দেশনায় যেকোনো একটি সহীহ আমল করুন, তবে ভিন্ন আমলকারী ভাইকে কটাক্ষ বা মসজিদে বিবাদ করা যাবে না।',
    },
    {
      questionEn: 'How do I know if a disagreement is valid Ikhtilaf or an unacceptable innovation (Bid’ah)?',
      questionBn: 'কোনটি গ্রহণযোগ্য ইখতিলাফ আর কোনটি বিদআত বা ভুল — তা চিনব কীভাবে?',
      answerEn: 'Valid Ikhtilaf happens when both sides rely on recognized Quran/Sunnah evidences and classical Usul. Bid’ah or deviation occurs when a practice has no basis in authentic sources or contradicts established consensus.',
      answerBn: 'যখন কোনো মতভেদে উভয় পক্ষেই কুরআন-সহীহ সুন্নাহর দলীল ও মুজতাহিদ ইমামদের সমর্থন থাকে তা গ্রহণযোগ্য ইখতিলাফ। আর যার কোনো সহীহ ভিত্তি নেই বা জাল বর্ণনা থেকে তৈরি, সেটি বর্জনীয়।',
    },
    {
      questionEn: 'Why does Ummah Thoughts verify rulings across multiple trusted scholars?',
      questionBn: 'একজন ব্যক্তির বদলে একাধিক বিশ্বস্ত আলেমের মতামত যাচাই করা হয় কেন?',
      answerEn: 'Cross-checking across scholars like Dr. Abdullah Jahangir (rh.), Shaykh Ahmadullah, Mufti Abdul Malek, Mufti Mustakunnobi, and Dr. Enayetullah Abbasi prevents individual bias and brings balanced consensus to the public.',
      answerBn: 'ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.), শায়খ আহমাদুল্লাহ, মাওলানা আবদুল মালেক, মুফতি মুস্তাকুন্নবী ও ড. এনায়েত উল্লাহ আব্বাসীসহ মূলধারার আলেমদের অবস্থান মিলিয়ে দেখলে একপেশে বিভ্রান্তি দূর হয় ও ভারসাম্যপূর্ণ সারমর্ম পাওয়া যায়।',
    },
    {
      questionEn: 'Can I pray behind an Imam who follows a different Fiqh school (Madhhab)?',
      questionBn: 'ভিন্ন মাযহাব বা ভিন্ন ফিকহী মতের ইমামের পেছনে কি নামাজ পড়া জায়েজ?',
      answerEn: 'Yes, by near-unanimous consensus of Ahlus Sunnah scholars across centuries. Imam Ahmad, Imam Abu Hanifah, Imam Malik, and Imam al-Shafi’i’s followers always prayed behind one another.',
      answerBn: 'হ্যাঁ, আহলুস সুন্নাহ ওয়াল জামাআহর সকল মূলধারার আলেমের ঐকমত্যে তা সম্পূর্ণ জায়েজ ও প্রশংসনীয়। সালাফগণ সবসময় একে অপরের পেছনে নামাজ আদায় করেছেন।',
    },
    {
      questionEn: 'Does Ummah Thoughts also cover Islamic governance and political jurisprudence?',
      questionBn: 'ইসলামী শাসনব্যবস্থা ও রাজনৈতিক ফিকহ নিয়েও কি এখানে আলোচনা আছে?',
      answerEn: 'Yes. Siyasah Shariyyah is an important branch of Islamic jurisprudence, so we maintain a dedicated Governance Hub accessible directly from the main navigation.',
      answerBn: 'হ্যাঁ। সিয়াসাহ শরইয়্যাহ ইসলামী ফিকহের একটি গুরুত্বপূর্ণ অধ্যায়, তাই এর জন্য মূল মেনুতেই "ইসলামী শাসনব্যবস্থা" নামে সম্পূর্ণ আলাদা একটি বিভাগ রাখা হয়েছে।',
    },
  ];

  return (
    <section className="relative overflow-hidden py-20">
      <SectionBackdrop
        pattern="stars"
        patternOpacityClass="opacity-35"
        arabicWatermark="فَاسْأَلُوا أَهْلَ الذِّكْرِ"
      />

      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <HelpCircle className="w-4 h-4" />
              {isBn ? 'সচরাচর জিজ্ঞাসিত প্রশ্ন' : t('faq.badge')}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3 mt-0">
              {isBn ? 'বিবাদপূর্ণ বিষয়ে সাধারণ প্রশ্নোত্তর' : 'Frequently Asked Questions'}
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg">
              {isBn
                ? 'প্রচলিত বিভ্রান্তি ও মতবিরোধ নিয়ে সাধারণ মুসলিমদের সবচেয়ে জরুরি প্রশ্নগুলোর সহজ জবাব'
                : 'Clear answers to the most common confusions and disputes among everyday Muslims'}
            </p>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-xl border border-border px-6 data-[state=open]:border-primary/30 transition-colors shadow-sm"
              >
                <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:no-underline py-5">
                  {isBn ? faq.questionBn : faq.questionEn}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  <p className="mb-3">{isBn ? faq.answerBn : faq.answerEn}</p>
                  <Link href="/archive" className="inline-flex items-center gap-1 text-primary text-sm font-medium hover:underline">
                    {t('faq.readMore')}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center mt-10">
            <Link href="/archive">
              <Button variant="outline" className="gap-2">
                {t('faq.viewAll')}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
