'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  BarChart3,
  Users,
  Share2,
  BookmarkIcon,
  ThumbsUp,
  MessageCircle,
  Clock,
  Tag,
  Play,
  ExternalLink,
  ShieldCheck,
  Quote,
  FileText,
  AlertTriangle,
  Copy,
  Check,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from 'sonner';
import { getArchiveBanner, type ArchiveItemData, type BoyanClip } from '@/data/archiveData';
import { DebateThreadSection } from '@/components/archive/DebateThreadSection';

export type { ArchiveItemData, BoyanClip };

interface ArchiveDetailInlineProps {
  archive: ArchiveItemData;
  allItems: ArchiveItemData[];
  isBengali: boolean;
  onBack: () => void;
  onSelectItem: (item: ArchiveItemData) => void;
  referencesLabel: string;
  viewsLabel: string;
}

const VERDICT_BADGE_MAP: Record<
  ArchiveItemData['verdictType'],
  { en: string; bn: string; className: string }
> = {
  ijma: {
    en: "Consensus (Ijma')",
    bn: 'সর্বসম্মত সিদ্ধান্ত (ইজমা)',
    className: 'bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  },
  jumhur: {
    en: 'Majority View (Jumhur)',
    bn: 'জুমহুর আলেমদের মত',
    className: 'bg-primary/15 text-primary border-primary/30',
  },
  ikhtilaf: {
    en: 'Valid Difference (Ikhtilaf)',
    bn: 'বৈধ ইখতিলাফ · বিবাদ নিষিদ্ধ',
    className: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
  },
};

const BN_TO_EN_DIGITS: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

function formatDurationLabel(duration: string, isBengali: boolean): string {
  if (isBengali) return duration;
  return duration.replace(/[০-৯]/g, (digit) => BN_TO_EN_DIGITS[digit] ?? digit);
}

/**
 * Fixed-header + independently scrollable inline Archive Detail Reader.
 * Keeps the Left Sidebar and Top Back Bar pinned while only the article body scrolls on lg+.
 */
export function ArchiveDetailInline({
  archive,
  allItems,
  isBengali,
  onBack,
  onSelectItem,
  referencesLabel,
  viewsLabel,
}: ArchiveDetailInlineProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [likes, setLikes] = useState(0);
  const [activeBoyan, setActiveBoyan] = useState<BoyanClip | null>(null);
  const [copiedNoteId, setCopiedNoteId] = useState<string | null>(null);

  const title = isBengali ? archive.titleBn : archive.titleEn;
  const content = isBengali ? archive.contentBn : archive.contentEn;
  const category = isBengali ? archive.categoryBn : archive.category;
  const scholar = isBengali ? archive.scholarBn : archive.scholar;
  const date = isBengali ? archive.dateBn : archive.date;
  const keyPoints = isBengali ? archive.keyPointsBn : archive.keyPointsEn;
  const verdictMeta = VERDICT_BADGE_MAP[archive.verdictType];

  const relatedItems = allItems.filter((item) => item.id !== archive.id).slice(0, 2);
  const currentIdx = allItems.findIndex((item) => item.id === archive.id);
  const nextItem = allItems[(currentIdx + 1) % allItems.length];

  const handleShare = async () => {
    const shareText = `${title}\n\n${isBengali ? archive.excerptBn : archive.excerptEn}\n— ${scholar}`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title, text: shareText, url: window.location.href });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
      toast.success(isBengali ? 'লিংক ও শিরোনাম কপি হয়েছে!' : 'Copied title & link!');
    } catch {
      toast.info(isBengali ? 'শেয়ার করার জন্য লিংক কপি করুন' : 'Copy page URL to share');
    }
  };

  return (
    <motion.div
      key={archive.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="lg:h-[calc(100vh-7rem)] lg:flex lg:flex-col lg:overflow-hidden"
    >
      {/* Pinned Top Back & Action Bar */}
      <div className="sticky top-16 lg:static z-20 shrink-0 flex flex-wrap items-center justify-between gap-3 py-3 px-4 sm:px-5 mb-4 rounded-2xl bg-card/95 backdrop-blur-md border border-border shadow-sm">
        <div className="flex items-center gap-3 min-w-0">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="gap-1.5 px-2.5 text-muted-foreground hover:text-primary shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
            {isBengali ? 'ফিরে যান' : 'Back'}
          </Button>
          <span className="hidden sm:inline-block h-4 w-px bg-border shrink-0" />
          <span className="hidden sm:inline text-xs font-medium text-muted-foreground truncate">
            {category} · {title}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="h-8 gap-1.5 text-xs rounded-xl"
          >
            <Share2 className="w-3.5 h-3.5" />
            {isBengali ? 'শেয়ার' : 'Share'}
          </Button>
          {nextItem && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => onSelectItem(nextItem)}
              className="h-8 gap-1 text-xs rounded-xl"
            >
              {isBengali ? 'পরবর্তী' : 'Next'}
              <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          )}
        </div>
      </div>

      {/* Scrollable Details Article Pane (scrolls independently on lg+) */}
      <div className="lg:flex-1 lg:overflow-y-auto lg:pr-2 space-y-8 pb-6">
        <article className="space-y-8 bg-card rounded-3xl border border-border p-6 sm:p-8 shadow-sm">
          {/* Editorial Hero Cover Banner */}
          <div className="relative h-48 sm:h-64 md:h-72 w-full rounded-2xl overflow-hidden border border-border/80 shadow-sm">
            <img
              src={getArchiveBanner(archive)}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-amber-200">
                <BookOpen className="w-3 h-3 text-emerald-300" />
                {category}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-950/70 backdrop-blur-md border border-emerald-400/25 text-[10px] font-semibold text-emerald-200">
                {isBengali ? `দলীল সংখ্যা: ${archive.references}` : `${archive.references} References`}
              </span>
            </div>
          </div>

          {/* 1. Header & Verdict */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{category}</Badge>
              <Badge variant="outline" className={verdictMeta.className}>
                <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                {isBengali ? verdictMeta.bn : verdictMeta.en}
              </Badge>
              <Badge variant="outline" className="capitalize">
                {archive.complexity}
              </Badge>
              <Badge variant="outline">{date}</Badge>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground leading-tight mt-0 mb-0">
              {title}
            </h2>

            {/* Metadata */}
            <div className="flex flex-wrap items-center gap-5 text-muted-foreground text-sm">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                <span>{scholar}</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-secondary" />
                <span>
                  {archive.references} {referencesLabel}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                <span>
                  {archive.views.toLocaleString()} {viewsLabel}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{isBengali ? '৫ মিনিট পাঠ' : '5 min read'}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <Button
              onClick={() => {
                setIsBookmarked(!isBookmarked);
                toast.success(
                  isBengali
                    ? isBookmarked
                      ? 'বুকমার্ক সরানো হয়েছে'
                      : 'বুকমার্ক করা হয়েছে'
                    : isBookmarked
                    ? 'Bookmark removed'
                    : 'Bookmarked'
                );
              }}
              variant={isBookmarked ? 'default' : 'outline'}
              className="gap-2"
            >
              <BookmarkIcon className="w-4 h-4" />
              {isBengali
                ? isBookmarked
                  ? 'বুকমার্ক করা'
                  : 'বুকমার্ক'
                : isBookmarked
                ? 'Bookmarked'
                : 'Bookmark'}
            </Button>

            <Button
              onClick={() => {
                setLikes((prev) => prev + 1);
                toast.success(isBengali ? 'পছন্দ করা হয়েছে' : 'Liked');
              }}
              variant="outline"
              className="gap-2"
            >
              <ThumbsUp className="w-4 h-4" />
              {likes > 0 && <span>{likes}</span>}
            </Button>

            <Button variant="outline" className="gap-2" onClick={handleShare}>
              <Share2 className="w-4 h-4" />
              {isBengali ? 'শেয়ার' : 'Share'}
            </Button>
          </div>

          {/* 2. News-Style 4-Column Portrait Boyan Grid */}
          {archive.boyans && archive.boyans.length > 0 && (
            <section className="space-y-4 pt-2 border-t border-border/70">
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-foreground m-0 flex items-center gap-2">
                    <Play className="w-4 h-4 text-primary fill-primary/20" />
                    {isBengali
                      ? 'আলেমগণের যাচাইকৃত বয়ান ও অবস্থান'
                      : "Scholars' Verified Video Briefs"}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1 mb-0">
                    {isBengali
                      ? 'প্রতিটি পোর্ট্রেট কার্ডে ক্লিক করে সংশ্লিষ্ট আলেমের মূল বয়ান-সারমর্ম ও ভিডিও লিংক দেখুন।'
                      : 'Click any portrait card to view that scholar’s concise ruling summary and lecture link.'}
                  </p>
                </div>
                <Badge variant="outline" className="text-[11px]">
                  {archive.boyans.length}{' '}
                  {isBengali ? 'জন আলেমের বয়ান' : 'Scholar Clips'}
                </Badge>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
                {archive.boyans.map((clip) => (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => setActiveBoyan(clip)}
                    className="group relative aspect-[3/4] rounded-2xl overflow-hidden text-left border border-border/80 shadow-sm hover:shadow-xl hover:border-primary/50 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${clip.accentClass}`}
                    />
                    <div className="absolute inset-0 islamic-pattern opacity-15 pointer-events-none" />
                    <div className="relative z-10 flex items-center justify-between gap-1 p-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/15 text-white backdrop-blur-sm border border-white/15 truncate">
                        {isBengali ? clip.verdictTagBn : clip.verdictTagEn}
                      </span>
                      <span className="px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-black/45 text-white/90 shrink-0">
                        {formatDurationLabel(clip.duration, isBengali)}
                      </span>
                    </div>

                    <div className="absolute inset-0 flex flex-col items-center justify-center pb-14 pointer-events-none">
                      <div className="w-12 h-12 rounded-full bg-white/15 border border-white/30 backdrop-blur-md flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:border-primary transition-all duration-300 shadow-lg">
                        <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                      </div>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-3 pt-10 bg-gradient-to-t from-black/95 via-black/75 to-transparent z-10 space-y-1">
                      <p className="font-display font-bold text-xs sm:text-sm text-white leading-snug line-clamp-2 m-0">
                        {isBengali ? clip.scholarNameBn : clip.scholarNameEn}
                      </p>
                      <p className="text-[11px] text-white/80 leading-snug line-clamp-2 m-0">
                        “{isBengali ? clip.quoteBn : clip.quoteEn}”
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* 2.5 Messenger-Style Point & Counterpoint Debate Thread */}
          {archive.debateThread && archive.debateThread.length > 0 && (
            <DebateThreadSection
              title={
                isBengali ? archive.debateThreadTitleBn : archive.debateThreadTitleEn
              }
              subtitle={
                isBengali
                  ? archive.debateThreadSubtitleBn
                  : archive.debateThreadSubtitleEn
              }
              turns={archive.debateThread}
              isBengali={isBengali}
            />
          )}

          {/* 2.75 Full Verbatim Essays, Notes & Primary Source Records */}
          {archive.sourceNotes && archive.sourceNotes.length > 0 && (
            <section className="space-y-5 pt-2 border-t border-border/70">
              <div className="pt-3">
                <h3 className="font-display text-lg sm:text-xl font-bold text-foreground m-0 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary" />
                  {isBengali
                    ? 'পূর্ণাঙ্গ মূল প্রবন্ধ, পর্যবেক্ষণ ও দলিলসমূহ (হুবহু পূর্ণ পাঠ)'
                    : 'Complete Source Essays, Reflections & Field Records'}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1 mb-0">
                  {isBengali
                    ? 'সংশ্লিষ্ট বিষয়ের প্রতিটি পূর্ণাঙ্গ লেখা, পয়েন্টভিত্তিক বিশ্লেষণ ও প্রামাণ্য নোট কোনো সংক্ষেপণ ছাড়াই নিচে সংরক্ষিত।'
                    : 'Every full-length essay, point-by-point critique, and archival note preserved without abridgment.'}
                </p>
              </div>

              <div className="space-y-5">
                {archive.sourceNotes.map((note) => {
                  const noteBadge = isBengali ? note.badgeBn : note.badgeEn;
                  const noteTitle = isBengali ? note.titleBn : note.titleEn;
                  const noteAuthor = isBengali ? note.authorNoteBn : note.authorNoteEn;
                  const noteBody = isBengali ? note.bodyBn : note.bodyEn;
                  const noteWarning = isBengali
                    ? note.warningBannerBn
                    : note.warningBannerEn;

                  return (
                    <div
                      key={note.id}
                      className="rounded-2xl border border-border/90 bg-muted/20 p-5 sm:p-6 space-y-4 shadow-xs"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-border/60">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge
                              variant="outline"
                              className="text-[11px] bg-primary/10 text-primary border-primary/25"
                            >
                              {noteBadge}
                            </Badge>
                            {noteAuthor && (
                              <span className="text-xs text-muted-foreground font-medium">
                                · {noteAuthor}
                              </span>
                            )}
                          </div>
                          <h4 className="font-display text-base sm:text-lg font-bold text-foreground m-0 leading-snug">
                            {noteTitle}
                          </h4>
                        </div>

                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(`${noteTitle}\n\n${noteBody}`);
                              setCopiedNoteId(note.id);
                              setTimeout(() => setCopiedNoteId(null), 1800);
                            } catch {
                              // ignore
                            }
                          }}
                          className="h-8 gap-1.5 text-xs rounded-xl shrink-0"
                        >
                          {copiedNoteId === note.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-primary" />
                              {isBengali ? 'কপি হয়েছে' : 'Copied'}
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              {isBengali ? 'পূর্ণ লেখা কপি' : 'Copy Full Text'}
                            </>
                          )}
                        </Button>
                      </div>

                      {noteWarning && (
                        <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 flex items-start gap-2.5">
                          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                          <p className="text-xs sm:text-sm font-medium text-foreground/95 leading-relaxed m-0">
                            {noteWarning}
                          </p>
                        </div>
                      )}

                      <div className="text-sm sm:text-[15px] text-foreground/95 leading-relaxed whitespace-pre-line m-0">
                        {noteBody}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <div className="h-px bg-border" />

          {/* 3. Full Text Explanation & Primary Dalil */}
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3 mt-0">
                {isBengali ? 'বিস্তারিত ব্যাখ্যা ও চূড়ান্ত সারমর্ম' : 'Detailed Explanation & Summary'}
              </h3>
              <p className="text-base sm:text-lg text-foreground/90 leading-relaxed whitespace-pre-line m-0">
                {content}
              </p>
            </div>

            {/* Key Points */}
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Tag className="w-5 h-5 text-primary" />
                  {isBengali ? 'মূল বিষয়বস্তু ও সারমর্ম' : 'Key Points & Summary'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {keyPoints.map((pt, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                    <p className="text-sm text-muted-foreground mb-0">{pt}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* References Section */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  {isBengali ? 'রেফারেন্স ও প্রামাণিক সূত্র' : 'References'} ({archive.references})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground mb-0">
                  {isBengali
                    ? 'এই আলোচনা কুরআন, সহীহ সুন্নাহ এবং মূলধারার বিশ্বস্ত আলেমগণের কিতাব ও ফতোয়া দ্বারা সমর্থিত।'
                    : 'This discussion is supported by primary Quran & Hadith sources and verified contemporary scholars.'}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Engagement Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-border">
            <Link href="/debates">
              <Button variant="outline" className="gap-2 h-12 w-full">
                <MessageCircle className="w-4 h-4" />
                {isBengali ? 'আলোচনায় যোগ দিন' : 'Join Discussion'}
              </Button>
            </Link>
            <Button
              className="gap-2 h-12 w-full"
              onClick={() => nextItem && onSelectItem(nextItem)}
            >
              {isBengali ? 'পরবর্তী আলোচনা' : 'Next Discussion'}
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </article>

        {/* Related Items */}
        {relatedItems.length > 0 && (
          <section className="pt-4 border-t border-border">
            <h3 className="text-xl font-bold font-display mb-5 mt-0">
              {isBengali ? 'সম্পর্কিত আলোচনা' : 'Related Discussions'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedItems.map((item) => (
                <Card
                  key={item.id}
                  className="group cursor-pointer hover:border-primary/50 transition-all"
                  onClick={() => onSelectItem(item)}
                >
                  <CardContent className="pt-6">
                    <Badge variant="secondary" className="mb-3">
                      {isBengali ? item.categoryBn : item.category}
                    </Badge>
                    <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 mt-0">
                      {isBengali ? item.titleBn : item.titleEn}
                    </h4>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                      {isBengali ? item.excerptBn : item.excerptEn}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{isBengali ? item.scholarBn : item.scholar}</span>
                      <span>
                        {item.views.toLocaleString()} {viewsLabel}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Boyan Transcript & Lecture Link Modal */}
      <Dialog open={!!activeBoyan} onOpenChange={(open) => !open && setActiveBoyan(null)}>
        <DialogContent className="max-w-lg rounded-3xl">
          {activeBoyan && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="secondary">
                    {isBengali ? activeBoyan.verdictTagBn : activeBoyan.verdictTagEn}
                  </Badge>
                  <Badge variant="outline">{formatDurationLabel(activeBoyan.duration, isBengali)}</Badge>
                </div>
                <DialogTitle className="font-display text-2xl">
                  {isBengali ? activeBoyan.scholarNameBn : activeBoyan.scholarNameEn}
                </DialogTitle>
                <DialogDescription>
                  {isBengali ? activeBoyan.scholarTitleBn : activeBoyan.scholarTitleEn}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-2">
                <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 flex items-start gap-3">
                  <Quote className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base font-medium text-foreground leading-relaxed m-0">
                    “{isBengali ? activeBoyan.quoteBn : activeBoyan.quoteEn}”
                  </p>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed m-0">
                  {isBengali ? activeBoyan.explanationBn : activeBoyan.explanationEn}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
                  <a
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                      activeBoyan.youtubeSearchQuery
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    {isBengali ? 'YouTube-এ মূল বয়ান দেখুন' : 'Watch Original Lecture on YouTube'}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Button variant="ghost" onClick={() => setActiveBoyan(null)}>
                    {isBengali ? 'বন্ধ করুন' : 'Close'}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
