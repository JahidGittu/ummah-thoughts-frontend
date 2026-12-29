'use client';

import { useState, useEffect, FormEvent } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Search,
  BookOpen,
  Users,
  ArrowRight,
  Tag,
  ShieldCheck,
  Landmark,
  Compass,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';
import {
  ARCHIVE_CATEGORIES,
  ARCHIVE_DISCUSSIONS,
  TRUSTED_SCHOLARS_FALLBACK,
} from '@/data/archiveData';

type SearchTab = 'all' | 'rulings' | 'scholars' | 'categories';

export default function SearchPage() {
  const { i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<SearchTab>('all');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get('q');
    if (qParam) setQuery(qParam);
  }, []);

  const q = query.trim().toLowerCase();

  const matchingRulings = ARCHIVE_DISCUSSIONS.filter((item) => {
    if (!q) return true;
    return (
      item.titleEn.toLowerCase().includes(q) ||
      item.titleBn.toLowerCase().includes(q) ||
      item.excerptEn.toLowerCase().includes(q) ||
      item.excerptBn.toLowerCase().includes(q) ||
      item.contentEn.toLowerCase().includes(q) ||
      item.contentBn.toLowerCase().includes(q) ||
      item.scholar.toLowerCase().includes(q) ||
      item.scholarBn.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.categoryBn.toLowerCase().includes(q) ||
      (item.debateThread?.some(
        (turn) =>
          turn.messageBn.toLowerCase().includes(q) ||
          turn.messageEn.toLowerCase().includes(q) ||
          turn.speakerNameBn.toLowerCase().includes(q)
      ) ??
        false) ||
      (item.sourceNotes?.some(
        (note) =>
          note.titleBn.toLowerCase().includes(q) ||
          note.bodyBn.toLowerCase().includes(q) ||
          note.titleEn.toLowerCase().includes(q) ||
          note.bodyEn.toLowerCase().includes(q)
      ) ??
        false)
    );
  });

  const matchingScholars = TRUSTED_SCHOLARS_FALLBACK.filter((sch) => {
    if (!q) return true;
    return (
      sch.name.toLowerCase().includes(q) ||
      sch.nameEn.toLowerCase().includes(q) ||
      sch.specialization.toLowerCase().includes(q) ||
      sch.specializationBn.toLowerCase().includes(q) ||
      sch.bioBn.toLowerCase().includes(q) ||
      sch.bioEn.toLowerCase().includes(q)
    );
  });

  const matchingCategories = ARCHIVE_CATEGORIES.filter((cat) => {
    if (!q) return true;
    return (
      cat.nameEn.toLowerCase().includes(q) ||
      cat.nameBn.toLowerCase().includes(q)
    );
  });

  const totalCount =
    matchingRulings.length + matchingScholars.length + matchingCategories.length;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      const nextUrl = query.trim()
        ? `/search?q=${encodeURIComponent(query.trim())}`
        : '/search';
      window.history.replaceState(null, '', nextUrl);
    }
  };

  const quickQueries = isBn
    ? ['তারাবীহ', 'সুদ', 'রাফউল ইয়াদাইন', 'তাকদীর', 'ঈসালে সওয়াব', 'শূরা']
    : ['Tarawih', 'Riba', 'Ameen', 'Taqdir', 'Shura', 'Elections'];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="page-hero relative overflow-hidden border-b border-border/50">
        <SectionBackdrop
          pattern="stars"
          patternOpacityClass="opacity-35"
          arabicWatermark="فَاسْأَلُوا أَهْلَ الذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ"
        />
        <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="badge-islamic mb-4">
              <Search className="w-3.5 h-3.5" />
              {isBn ? 'যাচাইকৃত অনুসন্ধান' : 'Verified Knowledge Search'}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-foreground mb-4 mt-0 leading-tight">
              {isBn
                ? 'খুঁজে নিন দলীলভিত্তিক উত্তর, আলেমের বয়ান ও চূড়ান্ত সমাধান।'
                : 'Search Verified Rulings, Scholar Briefs & Clear Solutions.'}
            </h1>
            <div className="w-16 h-0.5 rounded-full bg-secondary mx-auto mb-5" />

            <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto mt-6">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/70" />
              <input
                id="global-search-input"
                name="q"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isBn
                    ? 'মাসআলা, আলেমের নাম বা বিষয় লিখুন (যেমন: তারাবীহ, সুদ, তাকদীর)...'
                    : 'Type a ruling, scholar, or topic (e.g. Tarawih, Riba, Shura)...'
                }
                className="w-full pl-14 pr-28 py-4 rounded-2xl border border-border bg-card shadow-lg focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-foreground text-base"
              />
              <Button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl px-5 h-10"
              >
                {isBn ? 'খুঁজুন' : 'Search'}
              </Button>
            </form>

            {/* Quick Suggestion Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
              <span className="text-xs text-muted-foreground mr-1">
                {isBn ? 'জনপ্রিয় খোঁজ:' : 'Popular:'}
              </span>
              {quickQueries.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setQuery(chip)}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-card border border-border hover:border-primary/50 hover:text-primary transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Results Area */}
      <section className="py-12">
        <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Tabs & Count */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', labelBn: 'সব ফলাফল', labelEn: 'All', count: totalCount },
                  {
                    id: 'rulings',
                    labelBn: 'মাসআলা ও আর্কাইভ',
                    labelEn: 'Verified Rulings',
                    count: matchingRulings.length,
                  },
                  {
                    id: 'scholars',
                    labelBn: 'আলেম প্যানেল',
                    labelEn: 'Scholars',
                    count: matchingScholars.length,
                  },
                  {
                    id: 'categories',
                    labelBn: 'বিষয়সমূহ',
                    labelEn: 'Categories',
                    count: matchingCategories.length,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all cursor-pointer flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                      : 'bg-card text-muted-foreground border-border hover:text-foreground'
                  }`}
                >
                  <span>{isBn ? tab.labelBn : tab.labelEn}</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-md ${
                      activeTab === tab.id ? 'bg-primary-foreground/20' : 'bg-muted'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            <Link href="/governance">
              <Button variant="outline" size="sm" className="gap-2 rounded-xl">
                <Landmark className="w-4 h-4 text-primary" />
                {isBn ? 'ইসলামী শাসনব্যবস্থা দেখুন' : 'Explore Islamic Governance'}
              </Button>
            </Link>
          </div>

          {totalCount === 0 ? (
            <div className="text-center py-20 bg-card rounded-3xl border border-dashed border-border">
              <Compass className="w-12 h-12 mx-auto text-muted-foreground/40 mb-4" />
              <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                {isBn ? 'কোনো ফলাফল পাওয়া যায়নি' : 'No results found'}
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                {isBn
                  ? 'অন্য কোনো শব্দ দিয়ে খুঁজুন অথবা সব ফলাফল দেখতে সার্চ পরিষ্কার করুন।'
                  : 'Try another keyword or clear search to browse all verified topics.'}
              </p>
              <Button variant="outline" onClick={() => setQuery('')}>
                {isBn ? 'সব দেখুন' : 'Clear Search'}
              </Button>
            </div>
          ) : (
            <div className="space-y-10">
              {/* Rulings */}
              {(activeTab === 'all' || activeTab === 'rulings') &&
                matchingRulings.length > 0 && (
                  <div className="space-y-4">
                    <h2 className="font-display text-xl font-bold text-foreground flex items-center gap-2 m-0">
                      <BookOpen className="w-5 h-5 text-primary" />
                      {isBn ? 'যাচাইকৃত মাসআলা ও সমাধান' : 'Verified Rulings & Summaries'}
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                      {matchingRulings.map((item) => (
                        <Link
                          key={item.id}
                          href={`/archive?id=${item.id}`}
                          className="group premium-card p-6 flex flex-col justify-between transition-all hover:border-primary/40"
                        >
                          <div className="space-y-3">
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge variant="secondary">
                                {isBn ? item.categoryBn : item.category}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {item.boyans.length}{' '}
                                {isBn ? 'জন আলেমের বয়ান' : 'Scholar Briefs'}
                              </Badge>
                            </div>
                            <h3 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors m-0">
                              {isBn ? item.titleBn : item.titleEn}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-2 m-0">
                              {isBn ? item.excerptBn : item.excerptEn}
                            </p>
                          </div>
                          <div className="mt-5 pt-4 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                            <span>{isBn ? item.scholarBn : item.scholar}</span>
                            <span className="inline-flex items-center gap-1 text-primary font-bold">
                              {isBn ? 'আর্কাইভে পড়ুন' : 'Read in Archive'}
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

              {/* Scholars */}
              {(activeTab === 'all' || activeTab === 'scholars') &&
                matchingScholars.length > 0 && (
                  <div className="space-y-4">
                    <h2 className="font-display text-xl font-bold text-foreground flex items-center gap-2 m-0">
                      <Users className="w-5 h-5 text-primary" />
                      {isBn ? 'বিশ্বস্ত আলেম প্যানেল' : 'Trusted Scholar Panel'}
                    </h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {matchingScholars.map((sch) => (
                        <Link
                          key={sch.id}
                          href="/scholars"
                          className="group bg-card border border-border rounded-2xl p-5 hover:border-primary/40 transition-all shadow-sm"
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-display font-bold text-lg">
                              {sch.name.charAt(0)}
                            </div>
                            <div className="min-w-0">
                              <h3 className="font-display font-bold text-base text-foreground group-hover:text-primary transition-colors truncate m-0">
                                {isBn ? sch.name : sch.nameEn}
                              </h3>
                              <p className="text-xs text-primary flex items-center gap-1 m-0">
                                <ShieldCheck className="w-3 h-3 shrink-0" />
                                <span className="truncate">
                                  {isBn ? sch.specializationBn : sch.specialization}
                                </span>
                              </p>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground line-clamp-2 m-0">
                            {isBn ? sch.bioBn : sch.bioEn}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

              {/* Categories */}
              {(activeTab === 'all' || activeTab === 'categories') &&
                matchingCategories.length > 0 && (
                  <div className="space-y-4">
                    <h2 className="font-display text-xl font-bold text-foreground flex items-center gap-2 m-0">
                      <Tag className="w-5 h-5 text-primary" />
                      {isBn ? 'বিষয়ভিত্তিক বিভাগ' : 'Topics & Categories'}
                    </h2>
                    <div className="flex flex-wrap gap-3">
                      {matchingCategories.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/archive?category=${cat.id}`}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card border border-border hover:border-primary/50 hover:text-primary transition-all text-sm font-semibold"
                        >
                          <span>{isBn ? cat.nameBn : cat.nameEn}</span>
                          <Badge variant="outline" className="text-[10px]">
                            {cat.count}
                          </Badge>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
