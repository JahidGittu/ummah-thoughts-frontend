'use client';

import { useState } from 'react';
import {
  Share2,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  Copy,
  Check,
  Facebook,
  MessageCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { BriefDetailItem } from '@/lib/shareBrief';
import {
  shareBriefItem,
  openFacebookShare,
  openWhatsAppShare,
  buildBriefShareCaption,
  copyToClipboard,
  getShareUrl,
} from '@/lib/shareBrief';
import { toast } from 'sonner';

interface BriefModalViewerProps {
  item: BriefDetailItem | null;
  isBn: boolean;
  onClose: () => void;
}

/**
 * Clean, spacious modal reader for curated resource briefs with integrated
 * social sharing (auto-populates card headline & summary as post caption).
 */
export function BriefModalViewer({ item, isBn, onClose }: BriefModalViewerProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyCaption = async () => {
    if (!item) return;
    const ok = await copyToClipboard(`${buildBriefShareCaption(item, isBn)}\n${getShareUrl(item.id)}`);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success(
        isBn
          ? 'ক্যাপশনসহ শিরোনাম কপি হয়েছে!'
          : 'Headline & caption copied to clipboard!'
      );
    } else {
      toast.error(isBn ? 'কপি করা যায়নি' : 'Copy failed');
    }
  };

  return (
    <Dialog open={!!item} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="w-[95vw] max-w-4xl max-h-[90vh] overflow-y-auto p-0 rounded-3xl border-primary/25 shadow-2xl gap-0 [&>button:last-child]:text-primary-foreground [&>button:last-child]:opacity-90 [&>button:last-child]:hover:opacity-100">
        {item && (
          <>
            {/* Emerald Top Banner */}
            <div className="bg-primary text-primary-foreground px-6 sm:px-8 pt-7 pb-6 pr-12 relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-primary-foreground/15 text-primary-foreground border-0">
                    {item.type}
                  </Badge>
                  {(item.verdictBn || item.verdictEn) && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-secondary text-secondary-foreground px-3 py-1 rounded-full">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {isBn ? item.verdictBn : item.verdictEn}
                    </span>
                  )}
                </div>
                <span className="font-arabic text-base text-primary-foreground/75">
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </span>
              </div>

              <DialogHeader className="text-left space-y-2">
                <DialogTitle className="font-display text-2xl sm:text-3xl font-bold text-primary-foreground leading-snug">
                  {isBn ? item.titleBn : item.titleEn}
                </DialogTitle>
                <DialogDescription className="text-primary-foreground/80 text-sm sm:text-base">
                  {isBn
                    ? 'বিশ্বস্ত আলেম যাচাইকৃত সংক্ষিপ্ত সারমর্ম · Ummah Thoughts'
                    : 'Scholar-Verified Concise Brief · Ummah Thoughts'}
                </DialogDescription>
              </DialogHeader>
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-8 space-y-6 bg-background">
              {/* Highlighted Summary */}
              <div className="p-5 rounded-2xl bg-primary/5 border-l-4 border-primary">
                <p className="text-xs font-bold uppercase tracking-wider text-primary mb-2">
                  {isBn ? 'চূড়ান্ত সারমর্ম' : 'Verified Summary'}
                </p>
                <p className="text-foreground text-base leading-relaxed mb-0">
                  {isBn ? item.descBn : item.descEn}
                </p>
              </div>

              {/* Points & References */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-card border border-border">
                  <h4 className="font-display text-base font-bold text-foreground mb-3.5 mt-0 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    {isBn ? 'সংক্ষিপ্ত মূল পয়েন্টসমূহ' : 'Key Takeaways'}
                  </h4>
                  <ul className="space-y-3 list-none ml-0 mb-0">
                    {(isBn ? item.pointsBn : item.pointsEn).map((pt, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                      >
                        <span className="w-5 h-5 rounded-full bg-primary/15 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-secondary/5 border border-secondary/20">
                  <h4 className="font-display text-base font-bold text-foreground mb-3.5 mt-0 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-secondary" />
                    {isBn ? 'প্রামাণিক রেফারেন্স ও আলেম সূত্র' : 'Scholar References & Sources'}
                  </h4>
                  <ul className="space-y-2.5 list-none ml-0 mb-0">
                    {(isBn ? item.refsBn : item.refsEn).map((ref, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0 mt-2" />
                        <span>{ref}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Share Bar */}
              <div className="pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-muted-foreground mb-0">
                  {isBn
                    ? 'শেয়ার করলে শিরোনাম ও সারমর্ম ক্যাপশন হিসেবে স্বয়ংক্রিয়ভাবে যুক্ত হবে।'
                    : 'Sharing automatically includes the headline & summary as your post caption.'}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5"
                    onClick={handleCopyCaption}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-primary" />
                        {isBn ? 'কপি হয়েছে!' : 'Copied!'}
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        {isBn ? 'ক্যাপশন কপি' : 'Copy Caption'}
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5"
                    onClick={() => openWhatsAppShare(item, isBn)}
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                    WhatsApp
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5"
                    onClick={() => openFacebookShare(item, isBn)}
                  >
                    <Facebook className="w-3.5 h-3.5 text-blue-600" />
                    Facebook
                  </Button>
                  <Button
                    size="sm"
                    className="gap-1.5"
                    onClick={() => shareBriefItem(item, isBn)}
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    {isBn ? 'শেয়ার করুন' : 'Share'}
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
