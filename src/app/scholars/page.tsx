'use client';

import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Search,
  Users,
  BookOpen,
  Mail,
  Filter,
  Shield,
  X,
  ExternalLink,
  Award,
  Building2,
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
import { TooltipProvider } from '@/components/ui/tooltip';
import { SkeletonScholarGrid } from '@/components/shared/SkeletonCard';
import { ScholarDisclaimer } from '@/components/shared/ScholarMethodologyTag';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';
import { ScholarProfileCard } from '@/components/scholars/ScholarProfileCard';
import { TRUSTED_SCHOLARS_FALLBACK } from '@/data/archiveData';
import { userApi } from '@/lib/api';

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

interface ScholarAPI {
  id: string;
  name: string;
  initials?: string;
  photoUrl?: string;
  institution?: string;
  email: string;
  specialization: string | null;
  bio?: string;
  tags?: string[];
  notableWorks?: string;
  worksCount?: number;
  bannerGradient?: string;
  isFallback?: boolean;
}

export default function ScholarsPage() {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);
  const [selectedSpecialization, setSelectedSpecialization] = useState<string>('all');
  const [scholars, setScholars] = useState<ScholarAPI[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedScholar, setSelectedScholar] = useState<ScholarAPI | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLoading(true);
    userApi.getScholars(debouncedSearch).then(({ data }) => {
      const apiList: ScholarAPI[] = data?.scholars ?? [];
      const q = debouncedSearch.trim().toLowerCase();

      const curated: ScholarAPI[] = TRUSTED_SCHOLARS_FALLBACK.filter((s) => {
        if (!q) return true;
        return (
          s.name.toLowerCase().includes(q) ||
          s.nameEn.toLowerCase().includes(q) ||
          s.specialization.toLowerCase().includes(q) ||
          s.specializationBn.toLowerCase().includes(q) ||
          s.institutionBn.toLowerCase().includes(q) ||
          s.institutionEn.toLowerCase().includes(q)
        );
      }).map((s) => ({
        id: s.id,
        name: isBn ? s.name : s.nameEn,
        initials: isBn ? s.initialsBn : s.initialsEn,
        photoUrl: s.photoUrl,
        institution: isBn ? s.institutionBn : s.institutionEn,
        email: s.email,
        specialization: isBn ? s.specializationBn : s.specialization,
        bio: isBn ? s.bioBn : s.bioEn,
        tags: isBn ? s.tagsBn : s.tagsEn,
        notableWorks: isBn ? s.notableWorksBn : s.notableWorksEn,
        worksCount: s.worksCount,
        bannerGradient: s.bannerGradient,
        isFallback: true,
      }));

      const seen = new Set(curated.map((c) => c.email.toLowerCase()));
      const extraFromDb = apiList.filter((a) => {
        const lowerEmail = a.email.toLowerCase();
        const lowerName = a.name.toLowerCase();
        if (seen.has(lowerEmail) || lowerEmail === 'admin@ummahthoughts.com') return false;
        // Skip duplicate test records that match curated panel names
        if (lowerName.includes('আহমাদুল্লাহ') || lowerName === 'abbasi') return false;
        return true;
      });

      setScholars([...curated, ...extraFromDb]);
      setLoading(false);
    });
  }, [debouncedSearch, isBn]);

  const specializations = [
    { id: 'all', nameEn: 'All Specializations', nameBn: 'সকল বিশেষজ্ঞতা', keywords: [] as string[] },
    { id: 'fiqh', nameEn: 'Fiqh & Worship', nameBn: 'ফিকহ ও ইবাদত', keywords: ['fiqh', 'ফিকহ', 'worship', 'ইবাদত', 'hadith', 'হাদীস'] },
    { id: 'aqeedah', nameEn: 'Aqeedah & Unity', nameBn: 'আকীদা ও ঐক্য', keywords: ['aqeedah', 'aqidah', 'আকীদা', 'আকীদাহ', 'creed', 'unity', 'ঐক্য'] },
    { id: 'politics', nameEn: 'Islamic Governance', nameBn: 'ইসলামী শাসনব্যবস্থা', keywords: ['governance', 'শাসন', 'politics', 'রাজনীতি', 'siyasah', 'দলীল'] },
  ];

  const filteredScholars = scholars.filter((scholar) => {
    if (selectedSpecialization === 'all') return true;
    const specMeta = specializations.find((s) => s.id === selectedSpecialization);
    const specText = (scholar.specialization || '').toLowerCase();
    return specMeta?.keywords.some((kw) => specText.includes(kw)) ?? false;
  });

  const handleSelectScholar = (scholar: ScholarAPI) => {
    setSelectedScholar((prev) => (prev?.id === scholar.id ? null : scholar));
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <section className="page-hero relative overflow-hidden border-b border-border/50">
          <SectionBackdrop
            pattern="arch"
            patternOpacityClass="opacity-35"
            arabicWatermark="إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ"
          />
          <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl mb-8"
            >
              <span className="badge-islamic mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                {t('scholars.badge')}
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-foreground mb-4 mt-0 leading-tight">
                {t('scholars.title')}
              </h1>
              <div className="w-16 h-0.5 rounded-full bg-secondary mb-4" />
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
                {t('scholars.subtitle')}
              </p>
            </motion.div>

            <div className="flex flex-col sm:flex-row gap-3 pb-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  id="scholar-search-input"
                  name="scholarSearch"
                  type="text"
                  placeholder={t('scholars.searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 h-11 rounded-xl border border-border bg-card focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all text-sm"
                />
              </div>
              <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
                <SelectTrigger className="h-11 w-full sm:w-56 rounded-xl">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder={isBn ? 'বিশেষজ্ঞতা নির্বাচন' : 'Select specialization'} />
                </SelectTrigger>
                <SelectContent>
                  {specializations.map((spec) => (
                    <SelectItem key={spec.id} value={spec.id}>
                      {isBn ? spec.nameBn : spec.nameEn}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-14">
          <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8">
            {/* Inline Scholar Detail Panel */}
            <div ref={detailRef}>
              <AnimatePresence mode="wait">
                {selectedScholar && (
                  <motion.div
                    key={selectedScholar.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-10 bg-card rounded-3xl border-2 border-primary/30 p-6 sm:p-8 shadow-xl"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl overflow-hidden bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
                          {selectedScholar.photoUrl ? (
                            <img
                              src={selectedScholar.photoUrl}
                              alt={selectedScholar.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-2xl font-display font-bold text-primary">
                              {selectedScholar.initials || selectedScholar.name.charAt(0)}
                            </span>
                          )}
                        </div>
                        <div>
                          <Badge className="mb-1.5 bg-primary/10 text-primary border-0">
                            <Shield className="w-3 h-3 mr-1" />
                            {selectedScholar.specialization || (isBn ? 'যাচাইকৃত আলেম' : 'Verified Scholar')}
                          </Badge>
                          <h3 className="font-display text-2xl font-bold text-foreground m-0">
                            {selectedScholar.name}
                          </h3>
                          {selectedScholar.institution && (
                            <p className="text-xs font-medium text-primary/90 flex items-center gap-1.5 mt-1 mb-0">
                              <Building2 className="w-3.5 h-3.5 text-secondary" />
                              {selectedScholar.institution}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {!selectedScholar.isFallback && (
                          <Link href={`/scholars/${selectedScholar.id}`}>
                            <Button variant="outline" size="sm" className="gap-1.5">
                              <ExternalLink className="w-3.5 h-3.5" />
                              {isBn ? 'পূর্ণ প্রোফাইল' : 'Full Profile'}
                            </Button>
                          </Link>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedScholar(null)}
                          className="gap-1"
                        >
                          <X className="w-4 h-4" />
                          {isBn ? 'বন্ধ করুন' : 'Close'}
                        </Button>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-4">
                      {selectedScholar.bio ||
                        (isBn
                          ? `${selectedScholar.name} কুরআন ও সহীহ সুন্নাহর আলোকে "${selectedScholar.specialization || 'দ্বীনি ফিকহ ও মাসআলা'}" বিষয়ে প্রামাণিক গবেষণা ও বিভ্রান্তি নিরসনে কাজ করছেন।`
                          : `${selectedScholar.name} contributes verified, evidence-based research in "${selectedScholar.specialization || 'Islamic Jurisprudence'}" grounded in the Quran and authentic Sunnah.`)}
                    </p>

                    {selectedScholar.notableWorks && (
                      <div className="p-3.5 rounded-xl bg-primary/5 border border-primary/15 flex items-center gap-2 mb-4 text-sm text-foreground/90">
                        <Award className="w-4 h-4 text-secondary shrink-0" />
                        <span>
                          <strong>{isBn ? 'উল্লেখযোগ্য রচনা ও ক্ষেত্র: ' : 'Notable Works & Focus: '}</strong>
                          {selectedScholar.notableWorks}
                        </span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground pt-4 border-t border-border/70">
                      <span className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-primary" />
                        {selectedScholar.email}
                      </span>
                      <Link
                        href={`/archive?q=${encodeURIComponent(selectedScholar.name.split(' ').slice(-2)[0] || selectedScholar.name)}`}
                        className="text-primary font-medium hover:underline"
                      >
                        {isBn ? 'আর্কাইভে সংশ্লিষ্ট আলোচনা দেখুন →' : 'View related rulings in Archive →'}
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <h2 className="font-display font-semibold text-foreground flex items-center gap-2 mb-8 mt-0">
              <Users className="w-5 h-5 text-primary" />
              {isBn
                ? 'বিশ্বস্ত আলেম ডিরেক্টরি (কার্ডে ক্লিক করে এখানেই বিস্তারিত দেখুন)'
                : 'Trusted Scholar Directory (Click any card to inspect inline)'}
            </h2>

            {loading ? (
              <SkeletonScholarGrid count={6} />
            ) : filteredScholars.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredScholars.map((scholar, idx) => (
                  <ScholarProfileCard
                    key={scholar.id}
                    name={scholar.name}
                    initials={scholar.initials || scholar.name.charAt(0)}
                    photoUrl={scholar.photoUrl}
                    institution={scholar.institution}
                    specialization={scholar.specialization || (isBn ? 'ইসলামী স্কলার' : 'Islamic Scholar')}
                    bio={
                      scholar.bio ||
                      (isBn
                        ? `একজন বিশিষ্ট ইসলামী স্কলার যিনি ${scholar.specialization || 'দ্বীনী ইলম'} নিয়ে কাজ করছেন।`
                        : `A distinguished Islamic scholar dedicated to ${scholar.specialization || 'sacred knowledge'}.`)
                    }
                    tags={scholar.tags}
                    notableWorks={scholar.notableWorks}
                    worksCount={scholar.worksCount}
                    bannerGradient={scholar.bannerGradient}
                    isBn={isBn}
                    isActive={selectedScholar?.id === scholar.id}
                    actionLabel={
                      selectedScholar?.id === scholar.id
                        ? isBn ? 'বন্ধ করুন' : 'Close'
                        : isBn ? 'বিস্তারিত দেখুন' : 'Inspect Profile'
                    }
                    delay={idx * 0.04}
                    onClick={() => handleSelectScholar(scholar)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-muted-foreground">
                <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-30" />
                <p>{isBn ? 'কোনো আলেম পাওয়া যায়নি।' : 'No scholars found matching your criteria.'}</p>
              </div>
            )}
          </div>
        </section>

        <section className="py-8 bg-muted/30 mt-auto">
          <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8">
            <ScholarDisclaimer />
          </div>
        </section>
      </div>
    </TooltipProvider>
  );
}
