'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, ArrowRight, BookOpen, Users, Landmark, Scale, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';

export function GovernanceHero() {
  const { i18n } = useTranslation();
  const router = useRouter();
  const isBn = i18n.language === 'bn';

  const typingPhrases = isBn
    ? ['ইসলামে নেতৃত্ব', 'ক্রমবিকাশ (তাদরীজ)', 'শূরা বনাম গণতন্ত্র', 'শরীয়াহ ও অর্থনীতি', 'সিয়াসাহ শরইয়্যাহ']
    : ['Leadership in Islam', 'Gradualism (Tadrij)', 'Shura Governance', 'Siyasah Shariyyah', 'Economic Roadmap'];

  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setDisplayText('');
    setCurrentPhrase(0);
    setIsDeleting(false);
  }, [i18n.language]);

  useEffect(() => {
    if (query.trim().length > 0) return;
    const phrase = typingPhrases[currentPhrase];
    const speed = isDeleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < phrase.length) {
          setDisplayText(phrase.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else if (displayText.length > 0) {
        setDisplayText(displayText.slice(0, -1));
      } else {
        setIsDeleting(false);
        setCurrentPhrase((prev) => (prev + 1) % typingPhrases.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentPhrase, typingPhrases, query]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const target = query.trim() || typingPhrases[currentPhrase];
    router.push(`/search?q=${encodeURIComponent(target)}`);
  };

  const pillars = [
    {
      num: '01',
      titleBn: 'তাওহীদ ও হাকিমিয়্যাহ',
      titleEn: 'Sovereignty of Allah & Sacred Trust',
      descBn: 'শাসক মালিক নন; কুরআন-সুন্নাহর অধীনে জনগণের আমানতদার।',
      descEn: 'Rulers are accountable trustees, never above Shariah law.',
      href: '/archive?id=10',
    },
    {
      num: '02',
      titleBn: 'শূরা ও ইনসাফভিত্তিক জবাবদিহিতা',
      titleEn: 'Binding Consultation (Shura) & Justice',
      descBn: 'পরিবারতন্ত্র নয়—যোগ্য আলেম ও বিশেষজ্ঞদের পরামর্শে রাষ্ট্র পরিচালনা।',
      descEn: 'Institutional accountability over personal whim or dynasty.',
      href: '/archive?id=8',
    },
    {
      num: '03',
      titleBn: 'শরিয়াহর ভেতরে তাদরীজ (ধাপে ধাপে সংস্কার)',
      titleEn: 'Authentic Gradualism Within Shariah',
      descBn: 'মূলনীতিতে অটল থেকে অর্থনীতি ও রাষ্ট্রব্যবস্থার বাস্তবসম্মত রূপান্তর।',
      descEn: 'Principled phased reform without compromising core rulings.',
      href: '/archive?id=13',
    },
    {
      num: '04',
      titleBn: 'কৌশল ও আদর্শিক সীমারেখা',
      titleEn: 'Boundaries of Political Strategy (Hikmah)',
      descBn: 'কুয়াশায় ধীরে চলা যায়, কিন্তু স্টিয়ারিং উল্টো দিকে ঘোরানো যায় না।',
      descEn: 'Strategy accelerates arrival—it never alters the destination.',
      href: '/archive?id=11',
    },
  ];

  return (
    <section className="relative overflow-hidden pt-28 pb-14 border-b border-border/70">
      <SectionBackdrop
        pattern="default"
        patternOpacityClass="opacity-40"
        arabicWatermark="وَأَمْرُهُمْ شُورَىٰ بَيْنَهُمْ"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/10 to-background/85 pointer-events-none z-0" />

      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Editorial Masthead & Search */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/25">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs font-semibold text-primary">
                  {isBn
                    ? 'সিয়াসাহ শরইয়্যাহ · ইসলামী রাষ্ট্রচিন্তা'
                    : 'Siyasah Shariyyah · Governance Hub'}
                </span>
              </div>
              <span className="font-arabic text-sm text-muted-foreground">
                وَأَمْرُهُمْ شُورَىٰ بَيْنَهُمْ
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-[1.18] mt-0 mb-0">
              {isBn ? (
                <>
                  ক্ষমতা নয়,{' '}
                  <span className="text-gradient-emerald">আমানত ও ন্যায়বিচার</span>{' '}
                  — ইসলামী শাসনের শাশ্বত ভিত্তি
                </>
              ) : (
                <>
                  Power as <span className="text-gradient-emerald">Sacred Trust</span>{' '}
                  — Grounded in Shura &amp; Justice
                </>
              )}
            </h1>

            <p className="text-muted-foreground text-base leading-relaxed max-w-2xl mb-0">
              {isBn
                ? 'অগণিত এলোমেলো কার্ড নয়—এখানে সরাসরি পাবেন কুরআন-সুন্নাহ ও ক্লাসিক্যাল ফিকহের আলোকে ইসলামী রাজনীতি, অর্থনৈতিক রোডম্যাপ, তাদরীজ ও জবাবদিহিতার সুসংগঠিত পাঠ।'
                : 'A focused editorial hub examining Shura, Islamic statecraft, economic gradualism (Tadrij), minority rights, and real-world debates with primary sources.'}
            </p>

            {/* Compact Search */}
            <form onSubmit={handleSubmit} className="max-w-xl">
              <div className="relative flex items-center bg-card rounded-xl border border-border shadow-md overflow-hidden">
                <Search className="w-4 h-4 text-muted-foreground ml-4 shrink-0" />
                <input
                  id="governance-search-input"
                  name="q"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label={isBn ? 'ইসলামী শাসনব্যবস্থা অনুসন্ধান' : 'Search governance'}
                  placeholder={
                    isBn
                      ? `খুঁজুন "${displayText}"...`
                      : `Search "${displayText}"...`
                  }
                  className="flex-1 bg-transparent px-3.5 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <Button type="submit" size="sm" className="m-1.5 rounded-lg shrink-0 gap-1.5">
                  {isBn ? 'খুঁজুন' : 'Search'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </form>

            {/* Quick Axis Jump Links + Slim Metrics */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Link
                href="/archive?id=13"
                className="text-xs font-semibold px-3 py-1.5 rounded-full bg-secondary/15 text-secondary border border-secondary/30 hover:bg-secondary/25 transition-colors"
              >
                {isBn ? 'নতুন: শরীয়াহ ও অর্থনৈতিক রোডম্যাপ →' : 'New: Shariah Economic Roadmap →'}
              </Link>
              <Link
                href="/archive?category=shura"
                className="text-xs font-medium px-3 py-1.5 rounded-full bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
              >
                {isBn ? 'শূরা ও শাসন' : 'Shura & State'}
              </Link>
              <Link
                href="/archive?category=gradualism"
                className="text-xs font-medium px-3 py-1.5 rounded-full bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
              >
                {isBn ? 'তাদরীজ (ধাপে ধাপে)' : 'Gradualism'}
              </Link>
              <Link
                href="/methodology"
                className="text-xs font-medium px-3 py-1.5 rounded-full bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
              >
                {isBn ? 'গবেষণা পদ্ধতি' : 'Methodology'}
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Editorial Pillars Index Panel */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-5 bg-card rounded-2xl border border-border shadow-lg overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-border/80 flex items-center justify-between bg-muted/35">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                  {isBn ? '৪টি মূল রাষ্ট্রনৈতিক স্তম্ভ' : 'Core Siyasah Pillars'}
                </span>
              </div>
              <span className="text-[11px] font-medium text-muted-foreground">
                {isBn ? 'সরাসরি পড়ুন' : 'Direct Index'}
              </span>
            </div>

            <div className="divide-y divide-border/70">
              {pillars.map((pillar) => (
                <Link
                  key={pillar.num}
                  href={pillar.href}
                  className="group flex items-start gap-3.5 px-5 py-3.5 hover:bg-muted/30 transition-colors"
                >
                  <span className="text-xs font-mono font-bold text-primary pt-0.5 shrink-0">
                    {pillar.num}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h2 className="font-display text-sm font-bold text-foreground group-hover:text-primary transition-colors m-0">
                      {isBn ? pillar.titleBn : pillar.titleEn}
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5 mb-0 line-clamp-1">
                      {isBn ? pillar.descBn : pillar.descEn}
                    </p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                </Link>
              ))}
            </div>

            <div className="px-5 py-3 bg-muted/25 border-t border-border/70 grid grid-cols-3 gap-2 text-center">
              <div className="flex items-center justify-center gap-1.5 text-xs">
                <Landmark className="w-3.5 h-3.5 text-primary" />
                <strong className="text-foreground">120+</strong>
                <span className="text-muted-foreground hidden sm:inline">
                  {isBn ? 'অধ্যয়ন' : 'Studies'}
                </span>
              </div>
              <div className="flex items-center justify-center gap-1.5 text-xs">
                <Users className="w-3.5 h-3.5 text-secondary" />
                <strong className="text-foreground">35+</strong>
                <span className="text-muted-foreground hidden sm:inline">
                  {isBn ? 'ফকীহ' : 'Scholars'}
                </span>
              </div>
              <div className="flex items-center justify-center gap-1.5 text-xs">
                <Scale className="w-3.5 h-3.5 text-primary" />
                <strong className="text-foreground">24+</strong>
                <span className="text-muted-foreground hidden sm:inline">
                  {isBn ? 'মূলনীতি' : 'Frameworks'}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
