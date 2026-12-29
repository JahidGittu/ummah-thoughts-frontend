'use client';

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Clock, TrendingUp, UserCheck, MessageSquare, BookOpen, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const LiveStatusBar = () => {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';

  const recentDiscussions = [
    {
      titleEn: 'Tarawih: 8 vs 20 Rakats — Final Summary',
      titleBn: 'তারাবীহ: ৮ না ২০ রাকাত — চূড়ান্ত সারমর্ম',
      timeEn: 'Verified',
      timeBn: 'যাচাইকৃত',
    },
    {
      titleEn: 'Raf-ul-Yadain & Audible Ameen in Prayer',
      titleBn: 'রাফউল ইয়াদাইন ও জামাতে আমীন প্রসঙ্গ',
      timeEn: 'Verified',
      timeBn: 'যাচাইকৃত',
    },
    {
      titleEn: 'Conventional Bank Interest vs Halal Profit',
      titleBn: 'ব্যাংকের সুদ বনাম শরীয়াহসম্মত লভ্যাংশ',
      timeEn: 'Verified',
      timeBn: 'যাচাইকৃত',
    },
  ];

  const trendingTopics = [
    { nameEn: 'Prayer Ikhtilaf & Unity', nameBn: 'নামাজের ইখতিলাফ ও মসজিদের ঐক্য', views: 2450 },
    { nameEn: 'Islamic Banking & Riba', nameBn: 'সুদ, ব্যাংকিং ও হালাল উপার্জন', views: 1890 },
    { nameEn: 'Adab of Disagreeing', nameBn: 'মতভেদের আদব ও তাকফীর পরিহার', views: 1540 },
  ];

  const verifiedScholars = [
    { nameEn: 'Dr. Khandaker Abdullah Jahangir (rh.)', nameBn: 'ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.)' },
    { nameEn: 'Shaykh Ahmadullah & Mufti Abdul Malek', nameBn: 'শায়খ আহমাদুল্লাহ ও মুফতি আবদুল মালেক' },
  ];

  const columnVariants = {
    hidden: { opacity: 0, y: 16 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08 },
    }),
  };

  return (
    <section className="py-16 border-y border-border">
      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <h2 className="font-display text-lg font-semibold text-foreground m-0">
              {isBn ? 'সাম্প্রতিক যাচাইকৃত সারমর্ম' : 'Latest Verified Activity'}
            </h2>
          </div>
          <Link href="/archive" className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
            {isBn ? 'সব দেখুন' : 'View all'}
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div custom={0} variants={columnVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                <Clock className="w-3.5 h-3.5 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground text-sm m-0">
                {t('statusBar.recentlyAdded')}
              </h3>
            </div>

            <div className="space-y-2">
              {recentDiscussions.map((discussion, index) => (
                <Link
                  key={index}
                  href="/archive"
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/40 hover:bg-card border border-transparent hover:border-border transition-all group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <MessageSquare className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                    <span className="text-sm text-foreground group-hover:text-primary transition-colors line-clamp-1">
                      {isBn ? discussion.titleBn : discussion.titleEn}
                    </span>
                  </div>
                  <span className="text-xs text-primary font-medium whitespace-nowrap ml-2 flex-shrink-0">
                    {isBn ? discussion.timeBn : discussion.timeEn}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div custom={1} variants={columnVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-secondary/10 flex items-center justify-center">
                <TrendingUp className="w-3.5 h-3.5 text-secondary" />
              </div>
              <h3 className="font-display font-semibold text-foreground text-sm m-0">
                {t('statusBar.mostRead')}
              </h3>
            </div>

            <div className="space-y-2">
              {trendingTopics.map((topic, index) => (
                <Link
                  key={index}
                  href="/archive"
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/40 hover:bg-card border border-transparent hover:border-border transition-all group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-5 h-5 rounded-full bg-secondary/15 text-secondary text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-sm text-foreground group-hover:text-secondary transition-colors line-clamp-1">
                      {isBn ? topic.nameBn : topic.nameEn}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                    {topic.views.toLocaleString()}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div custom={2} variants={columnVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                <UserCheck className="w-3.5 h-3.5 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground text-sm m-0">
                {t('statusBar.newScholars')}
              </h3>
            </div>

            <div className="space-y-2">
              {verifiedScholars.map((scholar, index) => (
                <Link
                  key={index}
                  href="/scholars"
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted/40 hover:bg-card border border-transparent hover:border-border transition-all group"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-semibold text-xs">
                      {(isBn ? scholar.nameBn : scholar.nameEn).charAt(0)}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors leading-tight mb-0 line-clamp-1">
                      {isBn ? scholar.nameBn : scholar.nameEn}
                    </p>
                    <p className="text-xs text-muted-foreground mb-0">{t('statusBar.justJoined')}</p>
                  </div>
                </Link>
              ))}

              <Link
                href="/scholars"
                className="flex items-center gap-2 p-3 rounded-lg bg-muted/30 border border-dashed border-border hover:border-primary/30 hover:bg-muted/50 transition-all group"
              >
                <BookOpen className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors flex-1">
                  {t('statusBar.viewAllScholars')}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
