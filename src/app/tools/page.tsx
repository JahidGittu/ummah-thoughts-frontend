// app/tools/page.tsx
"use client";

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Search,
  Clock,
  Calculator,
  BookOpen,
  Calendar,
  Wallet,
  ArrowRight,
  Shield,
  Languages,
  CheckCircle2,
  Compass,
  type LucideIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { TooltipProvider } from '@/components/ui/tooltip';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';
import { ToolCredibilityLabel, ToolJustification } from '@/components/shared/ToolCredibilityLabel';
import dynamic from 'next/dynamic';

const HijriConverterTool = dynamic(() => import('@/components/tools/HijriConverterTool').then(mod => mod.HijriConverterTool), {
  ssr: false,
  loading: () => <div className="flex items-center justify-center min-h-screen">Loading...</div>
});

const ZakatCalculatorTool = dynamic(() => import('@/components/tools/ZakatCalculatorTool').then(mod => mod.ZakatCalculatorTool), {
  ssr: false,
  loading: () => <div className="flex items-center justify-center min-h-screen">Loading...</div>
});

const PrayerTimesTool = dynamic(() => import('@/components/tools/PrayerTimesTool').then(mod => mod.PrayerTimesTool), {
  ssr: false,
  loading: () => <div className="flex items-center justify-center min-h-screen">Loading...</div>
});

const QuranSearchTool = dynamic(() => import('@/components/tools/QuranSearchTool').then(mod => mod.QuranSearchTool), {
  ssr: false,
  loading: () => <div className="flex items-center justify-center min-h-screen">Loading...</div>
});

interface Tool {
  id: string;
  category: string;
  icon: LucideIcon;
  nameKey: string;
  descKey: string;
  credibility: 'verified' | 'scholarly-review' | 'under-research' | 'beta';
  justificationEn: string;
  justificationBn: string;
}

export default function ToolsPage() {
  const { t, i18n } = useTranslation();
  const isBengali = i18n.language === 'bn';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const categories = [
    { id: 'all', nameKey: 'tools.categories.all' },
    { id: 'worship', nameKey: 'tools.categories.worship' },
    { id: 'research', nameKey: 'tools.categories.research' },
  ];

  // Active, verified, interactive tools
  const activeTools: Tool[] = [
    {
      id: 'prayer-times',
      category: 'worship',
      icon: Clock,
      nameKey: 'tools.prayerTimes.name',
      descKey: 'tools.prayerTimes.desc',
      credibility: 'verified',
      justificationEn: 'Helps Muslims maintain their daily prayers with accurate location-based timings and Qibla direction.',
      justificationBn: 'সঠিক অবস্থান-ভিত্তিক সময়ের সাথে মুসলিমদের দৈনিক নামাজ ও কিবলা বজায় রাখতে সাহায্য করে।'
    },
    {
      id: 'hijri-converter',
      category: 'worship',
      icon: Calendar,
      nameKey: 'tools.hijriConverter.name',
      descKey: 'tools.hijriConverter.desc',
      credibility: 'verified',
      justificationEn: 'Essential for observing Islamic dates, Ramadan, Ashura, and Hijri-Gregorian conversion.',
      justificationBn: 'ইসলামী তারিখ, রোজার দিন ও ধর্মীয় অনুষ্ঠান পালনের জন্য নির্ভুল হিজরী-গ্রেগরিয়ান রূপান্তর।'
    },
    {
      id: 'quran-search',
      category: 'research',
      icon: BookOpen,
      nameKey: 'tools.quranSearch.name',
      descKey: 'tools.quranSearch.desc',
      credibility: 'verified',
      justificationEn: 'Facilitates direct Quran verse lookup and study across primary rulings.',
      justificationBn: 'কুরআনের আয়াত ও বিষয়ভিত্তিক অনুসন্ধান ও অধ্যয়ন সহজতর করে।'
    },
    {
      id: 'zakat-calculator',
      category: 'worship',
      icon: Wallet,
      nameKey: 'tools.zakatCalculator.name',
      descKey: 'tools.zakatCalculator.desc',
      credibility: 'scholarly-review',
      justificationEn: 'Calculates annual Zakat across gold, silver, savings, and business assets accurately.',
      justificationBn: 'স্বর্ণ-রুপা, সঞ্চয় ও ব্যবসার মালের উপর বাৎসরিক যাকাত সঠিকভাবে হিসাব করতে সাহায্য করে।'
    },
  ];

  const roadmapTools = [
    {
      icon: Shield,
      nameEn: 'Hadith Authenticity Checker',
      nameBn: 'হাদীস সত্যতা যাচাইকারী',
      noteEn: 'Verify weak/fabricated narrations with Takrij references.',
      noteBn: 'জাল ও দুর্বল হাদীস চেনার তাখরীজ নির্দেশিকা।',
    },
    {
      icon: Languages,
      nameEn: 'Fiqh Terminology Dictionary',
      nameBn: 'ইসলামী ফিকহ অভিধান',
      noteEn: 'Clear Arabic–Bengali–English scholarly definitions.',
      noteBn: 'আরবি-বাংলা-ইংরেজিতে ফিকহী পরিভাষার সহজ ব্যাখ্যা।',
    },
  ];

  const filteredTools = activeTools.filter(tool => {
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    const matchesSearch = t(tool.nameKey).toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t(tool.descKey).toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (activeTool) {
    switch (activeTool) {
      case 'hijri-converter':
        return <HijriConverterTool onClose={() => setActiveTool(null)} />;
      case 'zakat-calculator':
        return <ZakatCalculatorTool onClose={() => setActiveTool(null)} />;
      case 'prayer-times':
        return <PrayerTimesTool onClose={() => setActiveTool(null)} />;
      case 'quran-search':
        return <QuranSearchTool onClose={() => setActiveTool(null)} />;
      default:
        break;
    }
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <section className="page-hero relative overflow-hidden border-b border-border/50">
          <SectionBackdrop
            pattern="stars"
            patternOpacityClass="opacity-35"
            arabicWatermark="عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ"
          />
          <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <span className="badge-islamic mb-5 hover:border-primary/50 transition-all">
                <Calculator className="w-3.5 h-3.5" />
                {t('tools.badge')}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-3 text-balance mt-0">
                {t('tools.title')}
              </h1>
              <div className="w-16 h-0.5 rounded-full bg-secondary mb-4" />
              <p className="text-muted-foreground text-lg leading-relaxed mb-0">
                {t('tools.subtitle')}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="py-4 border-b border-border/50 bg-card/95 backdrop-blur sticky top-16 z-40 shadow-[var(--shadow-xs)]">
          <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="tools-search-input"
                  name="toolsSearch"
                  type="text"
                  placeholder={t('tools.searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-9 text-sm rounded-xl"
                />
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setSelectedCategory(category.id)}
                    className="flex-shrink-0 text-xs h-8 rounded-xl"
                  >
                    {t(category.nameKey)}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <main className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
          {/* Active Interactive Tools Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredTools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <motion.button
                  key={tool.id}
                  type="button"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setActiveTool(tool.id)}
                  className="group relative overflow-hidden flex flex-col items-start gap-3 p-6 rounded-2xl border bg-card border-border/80 hover:border-primary/50 hover:bg-primary/5 hover:shadow-lg text-left transition-all duration-300 cursor-pointer"
                >
                  <div className="w-full flex items-start justify-between">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground flex items-center justify-center flex-shrink-0 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <ToolCredibilityLabel status={tool.credibility} />
                  </div>
                  <div className="flex-1 min-w-0 w-full space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-base text-foreground group-hover:text-primary transition-colors truncate m-0">
                        {t(tool.nameKey)}
                      </h3>
                      <ArrowRight className="w-4 h-4 text-primary opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0" />
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 m-0">
                      {t(tool.descKey)}
                    </p>
                    <ToolJustification
                      justificationEn={tool.justificationEn}
                      justificationBn={tool.justificationBn}
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {filteredTools.length === 0 && (
            <div className="text-center py-12">
              <Compass className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
              <p className="text-muted-foreground">{t('tools.noResults')}</p>
            </div>
          )}

          {/* Compact Next-Phase Tools Roadmap (Non-cluttered) */}
          <section className="rounded-3xl border border-border bg-muted/25 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <h2 className="font-display text-lg font-bold text-foreground m-0">
                  {isBengali ? 'পরবর্তী ধাপের যাচাই টুলস (গবেষণা ও উন্নয়ন পর্যায়)' : 'Upcoming Research Utilities (In Development)'}
                </h2>
              </div>
              <Badge variant="outline">{isBengali ? 'শীঘ্রই আসছে' : 'Coming Soon'}</Badge>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {roadmapTools.map((rt) => (
                <div key={rt.nameEn} className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border/70">
                  <rt.icon className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-semibold text-sm text-foreground m-0">
                      {isBengali ? rt.nameBn : rt.nameEn}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 mb-0">
                      {isBengali ? rt.noteBn : rt.noteEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </TooltipProvider>
  );
}
