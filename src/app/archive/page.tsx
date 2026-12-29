'use client';

import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Search,
  Filter,
  Grid,
  List,
  Clock,
  Brain,
  ChevronDown,
  BookOpen,
  Users,
  ArrowRight,
  Calendar,
  X,
  Save,
  AlertCircle,
  Check,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { BiasTransparencyBadge } from '@/components/shared/BiasTransparencyBadge';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';
import { ArchiveDetailInline } from '@/components/archive/ArchiveDetailInline';
import {
  ARCHIVE_CATEGORIES,
  ARCHIVE_DISCUSSIONS,
  getArchiveBanner,
  type ArchiveItemData,
} from '@/data/archiveData';
import { toast } from 'sonner';

type ViewType = 'grid' | 'list';

const viewIcons: Record<ViewType, typeof Grid> = {
  grid: Grid,
  list: List,
};

const Archive = () => {
  const { t, i18n } = useTranslation();
  const isBengali = i18n.language === 'bn';
  const [view, setView] = useState<ViewType>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [timeframe, setTimeframe] = useState('all');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [selectedArchive, setSelectedArchive] = useState<ArchiveItemData | null>(null);
  const contentAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id');
    const qParam = params.get('q');
    const catParam = params.get('category');

    if (qParam) setSearchQuery(qParam);
    if (catParam) {
      const matched = ARCHIVE_CATEGORIES.find(
        (c) =>
          c.id === catParam ||
          c.nameEn.toLowerCase() === catParam.toLowerCase() ||
          c.nameBn === catParam
      );
      if (matched) setSelectedFilters([matched.nameEn]);
    }
    if (idParam) {
      const found = ARCHIVE_DISCUSSIONS.find((d) => String(d.id) === idParam);
      if (found) setSelectedArchive(found);
    }
  }, []);

  const clearFilters = () => {
    setSelectedFilters([]);
    setSearchQuery('');
    setTimeframe('all');
  };

  const toggleFilter = (filter: string) => {
    setSelectedArchive(null);
    setSelectedFilters((prev) =>
      prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]
    );
  };

  const filteredDiscussions = ARCHIVE_DISCUSSIONS
    .filter((discussion) => {
      const matchesFilter =
        selectedFilters.length === 0 ||
        selectedFilters.includes(discussion.category) ||
        selectedFilters.includes(discussion.categoryBn);
      const matchesTime = timeframe === 'all' || discussion.timeframe === timeframe;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        discussion.titleEn.toLowerCase().includes(q) ||
        discussion.titleBn.toLowerCase().includes(q) ||
        discussion.excerptEn.toLowerCase().includes(q) ||
        discussion.excerptBn.toLowerCase().includes(q) ||
        discussion.contentEn.toLowerCase().includes(q) ||
        discussion.contentBn.toLowerCase().includes(q) ||
        discussion.scholar.toLowerCase().includes(q) ||
        discussion.scholarBn.toLowerCase().includes(q) ||
        (discussion.debateThread?.some(
          (tItem) =>
            tItem.messageBn.toLowerCase().includes(q) ||
            tItem.messageEn.toLowerCase().includes(q) ||
            tItem.speakerNameBn.toLowerCase().includes(q) ||
            tItem.speakerNameEn.toLowerCase().includes(q)
        ) ??
          false) ||
        (discussion.sourceNotes?.some(
          (nItem) =>
            nItem.titleBn.toLowerCase().includes(q) ||
            nItem.titleEn.toLowerCase().includes(q) ||
            nItem.bodyBn.toLowerCase().includes(q) ||
            nItem.bodyEn.toLowerCase().includes(q)
        ) ??
          false);
      return matchesFilter && matchesTime && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'popular') return b.views - a.views;
      if (sortBy === 'references') return b.references - a.references;
      if (sortBy === 'oldest') return b.id - a.id;
      return a.id - b.id;
    });

  const handleSelectDiscussion = (discussion: ArchiveItemData) => {
    setSelectedArchive(discussion);
    setTimeout(() => {
      contentAreaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background relative overflow-x-clip">
        <SectionBackdrop
          pattern="default"
          patternOpacityClass="opacity-35"
          arabicWatermark="وَفَوْقَ كُلِّ ذِي عِلْمٍ عَلِيمٌ"
        />

        {/* Header */}
        <section className="page-hero border-b border-border/50 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-30 pointer-events-none" />
          <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              <Badge
                variant="outline"
                className="mb-5 px-4 py-1 border-primary/20 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-[0.2em]"
              >
                {isBengali ? 'যাচাইকৃত জ্ঞান ও বিষয় ভাণ্ডার' : 'Verified Mas\'ala & Topic Archive'}
              </Badge>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-5 leading-[1.15] tracking-tight mt-0">
                {t('archive.title')}
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
                {t('archive.subtitle')}
              </p>
            </motion.div>

            {/* Search Bar */}
            <div className="mt-10 max-w-2xl relative group">
              <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/60 group-focus-within:text-primary transition-colors" />
                <input
                  id="archive-search-input"
                  name="archiveSearch"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (selectedArchive) setSelectedArchive(null);
                  }}
                  placeholder={t('archive.searchPlaceholder')}
                  className="w-full pl-14 pr-6 py-4 rounded-2xl border border-border bg-card/90 backdrop-blur-md focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all text-foreground text-base shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-10 relative z-10">
          <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-start gap-8">
              {/* Fixed Left Sidebar Filters */}
              <motion.aside
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="lg:w-80 xl:w-[340px] shrink-0 lg:sticky lg:top-24"
              >
                <div className="lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto space-y-6 bg-card/95 backdrop-blur-md p-6 rounded-3xl border border-border shadow-xl shadow-primary/5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                        <Filter className="w-5 h-5 text-primary" />
                      </div>
                      <h2 className="font-display font-bold text-xl text-foreground m-0">
                        {t('archive.filters')}
                      </h2>
                    </div>
                    {(selectedFilters.length > 0 || searchQuery || timeframe !== 'all') && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearFilters}
                        className="text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary/5"
                      >
                        {t('archive.clearAll')}
                      </Button>
                    )}
                  </div>

                  {selectedFilters.length > 0 && (
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full gap-3 border-dashed border-primary/30 hover:border-primary hover:bg-primary/5 text-xs font-bold uppercase tracking-widest transition-all"
                      onClick={() =>
                        toast.success(isBengali ? 'ফিল্টার সংরক্ষিত!' : 'Filter saved!')
                      }
                    >
                      <Save className="w-4 h-4 text-primary" />
                      {isBengali ? 'এই ফিল্টার সংরক্ষণ করুন' : 'Save this filter'}
                      <Badge className="ml-auto text-[9px] bg-secondary text-secondary-foreground font-black">
                        PRO
                      </Badge>
                    </Button>
                  )}

                  {selectedFilters.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {selectedFilters.map((filter) => {
                        const matchedCat = ARCHIVE_CATEGORIES.find((c) => c.nameEn === filter);
                        const label = isBengali
                          ? matchedCat?.nameBn || filter
                          : matchedCat?.nameEn || filter;
                        return (
                          <Badge
                            key={filter}
                            variant="secondary"
                            className="gap-2 px-3 py-1.5 bg-primary/10 text-primary border-primary/20 cursor-pointer"
                            onClick={() => toggleFilter(filter)}
                          >
                            {label}
                            <X className="w-3 h-3" />
                          </Badge>
                        );
                      })}
                    </div>
                  )}

                  <Separator />

                  <Collapsible defaultOpen>
                    <CollapsibleTrigger className="flex items-center justify-between w-full py-2 group">
                      <span className="font-bold text-xs uppercase tracking-[0.2em] text-muted-foreground group-hover:text-primary transition-colors">
                        {t('archive.categories')}
                      </span>
                      <ChevronDown className="w-4 h-4 text-muted-foreground transition-transform duration-300 group-data-[state=open]:rotate-180" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="space-y-1.5 mt-3">
                      {ARCHIVE_CATEGORIES.map((category) => (
                        <label
                          key={category.id}
                          htmlFor={`archive-cat-${category.id}`}
                          className={cn(
                            'flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-200 border border-transparent',
                            selectedFilters.includes(category.nameEn)
                              ? 'bg-primary/10 border-primary/20 text-primary shadow-sm'
                              : 'hover:bg-muted/60 text-muted-foreground hover:text-foreground'
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={cn(
                                'w-4 h-4 rounded border transition-colors flex items-center justify-center',
                                selectedFilters.includes(category.nameEn)
                                  ? 'bg-primary border-primary'
                                  : 'border-border'
                              )}
                            >
                              <input
                                id={`archive-cat-${category.id}`}
                                name={`category-${category.id}`}
                                type="checkbox"
                                className="hidden"
                                checked={selectedFilters.includes(category.nameEn)}
                                onChange={() => toggleFilter(category.nameEn)}
                              />
                              {selectedFilters.includes(category.nameEn) && (
                                <Check className="w-3 h-3 text-primary-foreground" />
                              )}
                            </div>
                            <span className="text-sm font-semibold tracking-tight">
                              {isBengali ? category.nameBn : category.nameEn}
                            </span>
                          </div>
                          <span className="text-[10px] font-bold opacity-60 px-2 py-0.5 rounded-full bg-muted">
                            {category.count}
                          </span>
                        </label>
                      ))}
                    </CollapsibleContent>
                  </Collapsible>

                  <div className="space-y-3 pt-4 border-t border-border">
                    <span className="font-bold text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {t('archive.timeline')}
                    </span>
                    <Select
                      value={timeframe}
                      onValueChange={(val) => {
                        setTimeframe(val);
                        setSelectedArchive(null);
                      }}
                    >
                      <SelectTrigger className="h-11 rounded-xl">
                        <SelectValue placeholder={t('archive.selectPeriod')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">{t('archive.allTime')}</SelectItem>
                        <SelectItem value="week">{t('archive.thisWeek')}</SelectItem>
                        <SelectItem value="month">{t('archive.thisMonth')}</SelectItem>
                        <SelectItem value="year">{t('archive.thisYear')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </motion.aside>

              {/* Main Content Area — Swaps between Grid/Toolbar AND Editorial Inline Detail */}
              <div ref={contentAreaRef} className="flex-1 space-y-8 scroll-mt-24">
                {selectedArchive ? (
                  <ArchiveDetailInline
                    archive={selectedArchive}
                    allItems={ARCHIVE_DISCUSSIONS}
                    isBengali={isBengali}
                    onBack={() => setSelectedArchive(null)}
                    onSelectItem={handleSelectDiscussion}
                    referencesLabel={t('archive.references')}
                    viewsLabel={t('archive.views')}
                  />
                ) : (
                  <>
                    {/* View Options & Sort */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-4 bg-card/95 backdrop-blur rounded-3xl border border-border shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span className="text-sm font-medium text-muted-foreground">
                          {t('archive.showing')}{' '}
                          <strong className="text-foreground text-base tracking-tight">
                            {filteredDiscussions.length}
                          </strong>{' '}
                          {t('archive.results')}
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 p-1 rounded-2xl bg-muted/60 border border-border">
                          {(['grid', 'list'] as ViewType[]).map(
                            (viewType) => {
                              const Icon = viewIcons[viewType];
                              return (
                                <button
                                  key={viewType}
                                  type="button"
                                  onClick={() => setView(viewType)}
                                  className={cn(
                                    'p-2.5 rounded-xl transition-all duration-200 cursor-pointer',
                                    view === viewType
                                      ? 'bg-primary text-primary-foreground shadow-md'
                                      : 'text-muted-foreground hover:text-foreground hover:bg-background/60'
                                  )}
                                  title={t(`archive.view.${viewType}`)}
                                  aria-label={t(`archive.view.${viewType}`)}
                                >
                                  <Icon className="w-4 h-4" />
                                </button>
                              );
                            }
                          )}
                        </div>

                        <Select value={sortBy} onValueChange={setSortBy}>
                          <SelectTrigger className="w-44 h-11 rounded-2xl font-semibold text-xs uppercase tracking-wider">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="newest">{t('archive.sort.newest')}</SelectItem>
                            <SelectItem value="oldest">{t('archive.sort.oldest')}</SelectItem>
                            <SelectItem value="popular">{t('archive.sort.popular')}</SelectItem>
                            <SelectItem value="references">{t('archive.sort.references')}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Discussions Grid/List — Original Clean Card Design */}
                    <div
                      className={
                        view === 'grid'
                          ? 'grid grid-cols-1 md:grid-cols-2 gap-8'
                          : 'space-y-6'
                      }
                    >
                      {filteredDiscussions.length > 0 ? (
                        filteredDiscussions.map((discussion, index) => (
                          <motion.article
                            key={discussion.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, duration: 0.4 }}
                            onClick={() => handleSelectDiscussion(discussion)}
                            className={cn(
                              'premium-card group overflow-hidden flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] cursor-pointer',
                              view === 'list' && 'sm:flex-row items-stretch'
                            )}
                          >
                            {/* Editorial Cover Banner */}
                            <div
                              className={cn(
                                'relative overflow-hidden bg-muted shrink-0',
                                view === 'grid' ? 'aspect-video w-full border-b border-border/70' : 'aspect-video sm:aspect-auto sm:w-52 border-b sm:border-b-0 sm:border-r border-border/70'
                              )}
                            >
                              <img
                                src={getArchiveBanner(discussion)}
                                alt={isBengali ? discussion.titleBn : discussion.titleEn}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                              <span className="absolute bottom-2.5 left-3 inline-flex items-center px-2.5 py-0.5 rounded-full bg-black/55 backdrop-blur-sm border border-white/15 text-[10px] font-semibold text-emerald-200">
                                {isBengali ? discussion.categoryBn : discussion.category}
                              </span>
                            </div>

                            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                            <div className="space-y-3.5">
                              <div className="flex items-center justify-between flex-wrap gap-3">
                                <div className="flex items-center gap-2">
                                  <Badge
                                    variant="secondary"
                                    className="text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary border-primary/20 px-2.5 py-1"
                                  >
                                    {isBengali ? discussion.categoryBn : discussion.category}
                                  </Badge>
                                  <Badge
                                    variant="outline"
                                    className={cn(
                                      'text-[10px] font-bold uppercase tracking-wider px-2.5 py-1',
                                      discussion.complexity === 'advanced'
                                        ? 'text-secondary border-secondary/30 bg-secondary/5'
                                        : 'text-muted-foreground'
                                    )}
                                  >
                                    {discussion.complexity}
                                  </Badge>
                                </div>
                                {discussion.id % 2 === 0 && (
                                  <BiasTransparencyBadge hasDisagreement={true} />
                                )}
                              </div>

                              <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground leading-tight group-hover:text-primary transition-colors duration-300 line-clamp-2 mt-0">
                                {isBengali ? discussion.titleBn : discussion.titleEn}
                              </h3>

                              <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-0">
                                {isBengali ? discussion.excerptBn : discussion.excerptEn}
                              </p>
                            </div>

                            <div className="mt-5 pt-4 border-t border-border/70 flex flex-wrap items-center justify-between gap-4">
                              <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold text-muted-foreground">
                                <div className="flex items-center gap-1.5">
                                  <Users className="w-3.5 h-3.5 text-primary" />
                                  <span>{isBengali ? discussion.scholarBn : discussion.scholar}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <BookOpen className="w-3.5 h-3.5 text-secondary" />
                                  <span>
                                    {discussion.references} {t('archive.references')}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <Calendar className="w-3.5 h-3.5" />
                                  <span>{isBengali ? discussion.dateBn : discussion.date}</span>
                                </div>
                              </div>

                              <div className="flex items-center gap-1.5 text-primary font-bold text-xs uppercase tracking-wider opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                                <span>{isBengali ? 'বিস্তারিত' : 'Explore'}</span>
                                <ArrowRight className="w-4 h-4" />
                              </div>
                            </div>
                            </div>
                          </motion.article>
                        ))
                      ) : (
                        <div className="col-span-full py-24 text-center bg-card rounded-[32px] border border-dashed border-border">
                          <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-primary/10">
                            <AlertCircle className="w-9 h-9 text-primary/40" />
                          </div>
                          <h3 className="text-2xl font-display font-bold text-foreground mb-3">
                            {isBengali ? 'কোনো ফলাফল পাওয়া যায়নি' : 'No Matching Records'}
                          </h3>
                          <p className="text-muted-foreground mb-8 max-w-sm mx-auto text-sm">
                            {isBengali
                              ? 'আপনার অনুসন্ধান কোনো রেকর্ডের সাথে মেলেনি। ফিল্টার পরিবর্তন করে দেখুন।'
                              : 'No records match your current search. Try adjusting your filters.'}
                          </p>
                          <Button variant="outline" onClick={clearFilters} size="lg">
                            <X className="w-4 h-4 mr-2" />
                            {isBengali ? 'ফিল্টার সাফ করুন' : 'Clear Filters'}
                          </Button>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </TooltipProvider>
  );
};

export default Archive;
