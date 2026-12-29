'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, ArrowRight, ShieldCheck, Users, Scale, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';

export const HeroSection = () => {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const isBn = i18n.language === 'bn';

  const typingPhrases = [
    t('searchTerms.leadership'),
    t('searchTerms.gradualism'),
    t('searchTerms.political'),
    t('searchTerms.shariah'),
    t('searchTerms.unity'),
  ];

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
    const typingSpeed = isDeleting ? 45 : 90;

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
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentPhrase, typingPhrases, query]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const target = query.trim() || typingPhrases[currentPhrase];
    router.push(`/search?q=${encodeURIComponent(target)}`);
  };

  const stats = [
    { icon: Scale, label: t('hero.stats.discussions'), value: '180+' },
    { icon: Users, label: t('hero.stats.scholars'), value: '15+' },
    { icon: ShieldCheck, label: t('hero.stats.topics'), value: '100%' },
  ];

  return (
    <section className="relative min-h-[calc(100vh-4.5rem)] flex items-center justify-center overflow-hidden pt-8 pb-12">
      <SectionBackdrop
        pattern="default"
        patternOpacityClass="opacity-40"
        arabicWatermark="أُمَّةً وَاحِدَةً"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-background/15 to-background pointer-events-none z-0" />

      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-4xl mx-auto text-center">
          {/* Arabic Basmala — spiritual opener */}
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-arabic text-base sm:text-lg text-muted-foreground mb-4 opacity-45"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </motion.p>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs sm:text-sm font-medium text-primary">
              {t('hero.badge')}
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold text-foreground leading-[1.18] mb-4 mt-0"
          >
            {isBn ? (
              <>
                {t('hero.title1')}
                <br />
                <span className="text-gradient-emerald">{t('hero.titleHighlight')}</span>{' '}
                {t('hero.title2')}
              </>
            ) : (
              <>
                {t('hero.title1')}{' '}
                <span className="text-gradient-emerald">{t('hero.titleHighlight')}</span>
                <br />
                {t('hero.title2')}
              </>
            )}
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-7 leading-relaxed"
          >
            {t('hero.subtitle')}
          </motion.p>

          {/* Search Bar — Live Interactive Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="max-w-2xl mx-auto mb-5"
          >
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/25 via-secondary/20 to-primary/25 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative flex items-center bg-card rounded-xl border border-border shadow-lg overflow-hidden">
                <Search className="w-5 h-5 text-muted-foreground ml-4 sm:ml-5 flex-shrink-0" />
                <input
                  id="hero-search-input"
                  name="q"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label={isBn ? 'বিতর্কিত মাসআলা খুঁজুন' : 'Search Islamic rulings'}
                  placeholder={`${t('hero.searchPlaceholder')} "${displayText}"...`}
                  className="flex-1 bg-transparent px-4 py-3.5 text-sm sm:text-base text-foreground placeholder:text-muted-foreground focus:outline-none min-w-0"
                />
                <Button type="submit" className="m-1.5 rounded-lg flex-shrink-0">
                  {t('common.search')}
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </div>
            </div>
          </motion.form>

          {/* Secondary CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-9"
          >
            <Link href="/archive">
              <Button variant="outline" size="sm" className="gap-2 rounded-full">
                <Scale className="w-4 h-4" />
                {t('common.exploreArchive')}
              </Button>
            </Link>
            <Link href="/scholars">
              <Button variant="outline" size="sm" className="gap-2 rounded-full">
                <Users className="w-4 h-4" />
                {isBn ? 'বিশ্বস্ত আলেম প্যানেল' : 'Verified Scholar Panel'}
              </Button>
            </Link>
            <Link href="/governance">
              <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground hover:text-primary rounded-full">
                {t('nav.governance', isBn ? 'ইসলামী শাসনব্যবস্থা' : 'Islamic Governance')}
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </motion.div>

          {/* Quick Stats — fits cleanly above the fold at 1440x900 */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="flex flex-wrap justify-center gap-6 lg:gap-12"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-xl sm:text-2xl font-display font-bold text-foreground leading-none mb-0">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 mb-0">{stat.label}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Scroll hint */}
          <div className="mt-8 flex flex-col items-center gap-1 text-muted-foreground/60">
            <span className="text-[10px] tracking-widest uppercase">
              {isBn ? 'নিচে দেখুন' : 'Scroll'}
            </span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none z-0" />
    </section>
  );
};
