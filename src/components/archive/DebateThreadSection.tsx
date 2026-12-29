'use client';

import { useState } from 'react';
import {
  MessageSquareText,
  Lightbulb,
  BookOpen,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { DebateTurn } from '@/data/archiveData';

interface DebateThreadSectionProps {
  title?: string;
  subtitle?: string;
  turns: DebateTurn[];
  isBengali: boolean;
}

/**
 * Messenger-style full-text verbatim dialogue viewer placed inside an Archive article.
 * Shows ALL turns expanded by default so readers see the complete, unabridged back-and-forth
 * exactly as argued between Mohammad Jahid Hossen and interlocutors.
 */
function renderTextWithLinks(text: string) {
  const parts = text.split(/(https?:\/\/[^\s]+)/g);
  return parts.map((part, idx) => {
    if (/^https?:\/\/[^\s]+$/.test(part)) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline underline-offset-2 break-all hover:opacity-80"
        >
          {part}
        </a>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function DebateThreadSection({
  title,
  subtitle,
  turns,
  isBengali,
}: DebateThreadSectionProps) {
  const [expandedAll, setExpandedAll] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!turns || turns.length === 0) return null;

  const visibleTurns = expandedAll ? turns : turns.slice(0, 3);
  const hiddenCount = Math.max(0, turns.length - visibleTurns.length);

  const handleCopyTurn = async (turnId: string, speaker: string, message: string) => {
    try {
      await navigator.clipboard.writeText(`${speaker}:\n${message}`);
      setCopiedId(turnId);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section className="space-y-4 pt-2 border-t border-border/70">
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
        <div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-foreground m-0 flex items-center gap-2">
            <MessageSquareText className="w-4 h-4 text-primary" />
            {title ||
              (isBengali
                ? 'সম্পূর্ণ তর্ক-বিতর্ক সংলাপ থ্রেড (হুবহু মেসেঞ্জার ও কমেন্ট আলোচনা)'
                : 'Complete Verbatim Dialogue Thread (Messenger & Comment Exchange)')}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 mb-0">
            {subtitle ||
              (isBengali
                ? 'উভয় পক্ষের মূল যুক্তি, প্রশ্ন ও জবাব কোনো কাটছাঁট ছাড়াই ধারাবাহিকভাবে নিচে তুলে ধরা হলো।'
                : 'Unabridged real-world arguments, counter-arguments, analogies, and scriptural proofs.')}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-[11px] bg-primary/5 border-primary/20 text-primary">
            {turns.length} {isBengali ? 'টি সম্পূর্ণ মেসেজ' : 'Full Turns'}
          </Badge>
          {turns.length > 4 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setExpandedAll((prev) => !prev)}
              className="h-7 px-2.5 text-xs gap-1 text-muted-foreground hover:text-foreground"
            >
              {expandedAll ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  {isBengali ? 'সংক্ষিপ্ত করুন' : 'Collapse'}
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  {isBengali ? `সব দেখুন (${turns.length})` : `Expand All (${turns.length})`}
                </>
              )}
            </Button>
          )}
        </div>
      </div>

      <div className="rounded-3xl border border-border/80 bg-muted/25 p-4 sm:p-6 space-y-5">
        {visibleTurns.map((turn, index) => {
          const isQuestion = turn.side === 'question';
          const speaker = isBengali ? turn.speakerNameBn : turn.speakerNameEn;
          const role = isBengali ? turn.roleBn : turn.roleEn;
          const message = isBengali ? turn.messageBn : turn.messageEn;
          const analogy = isBengali ? turn.analogyBn : turn.analogyEn;
          const reference = isBengali ? turn.referenceBn : turn.referenceEn;
          const timestamp = isBengali ? turn.timestampBn : turn.timestampEn;

          const initials = speaker
            .replace(/[().]/g, '')
            .split(' ')
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part.charAt(0))
            .join('');

          return (
            <div
              key={turn.id}
              className={`flex items-start gap-3 ${
                isQuestion ? 'justify-start' : 'sm:flex-row-reverse justify-start'
              }`}
            >
              {/* Speaker Avatar Circle */}
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-1 border shadow-xs ${
                  isQuestion
                    ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30'
                    : 'bg-primary text-primary-foreground border-primary'
                }`}
                aria-hidden="true"
              >
                {initials || index + 1}
              </div>

              {/* Message Bubble */}
              <div
                className={`max-w-[94%] sm:max-w-[85%] rounded-2xl p-4 sm:p-5 border shadow-xs space-y-3 ${
                  isQuestion
                    ? 'bg-card border-border/90 rounded-tl-sm'
                    : 'bg-primary/[0.07] dark:bg-primary/[0.14] border-primary/30 sm:rounded-tr-sm'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-border/40">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span className="font-display font-bold text-xs sm:text-sm text-foreground">
                      {speaker}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        isQuestion
                          ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300'
                          : 'bg-primary/15 text-primary'
                      }`}
                    >
                      {isQuestion ? (
                        <HelpCircle className="w-3 h-3" />
                      ) : (
                        <CheckCircle2 className="w-3 h-3" />
                      )}
                      {role}
                    </span>
                    {timestamp && (
                      <span className="text-[10px] text-muted-foreground/80">
                        · {timestamp}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopyTurn(turn.id, speaker, message)}
                      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors cursor-pointer"
                      title={isBengali ? 'মেসেজ কপি করুন' : 'Copy message'}
                    >
                      {copiedId === turn.id ? (
                        <>
                          <Check className="w-3 h-3 text-primary" />
                          <span>{isBengali ? 'কপি' : 'Copied'}</span>
                        </>
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                    <span className="text-[10px] font-semibold text-muted-foreground">
                      #{index + 1}
                    </span>
                  </div>
                </div>

                <div className="text-sm sm:text-[15px] text-foreground/95 leading-relaxed whitespace-pre-line m-0">
                  {renderTextWithLinks(message)}
                </div>

                {analogy && (
                  <div className="rounded-xl bg-secondary/10 border border-secondary/25 px-3.5 py-2.5 flex items-start gap-2.5">
                    <Lightbulb className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm text-foreground/90 leading-relaxed whitespace-pre-line">
                      <span className="font-semibold text-secondary">
                        {isBengali ? 'উপমা: ' : 'Analogy: '}
                      </span>
                      {analogy}
                    </div>
                  </div>
                )}

                {reference && (
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground pt-0.5">
                    <BookOpen className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>{reference}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {!expandedAll && hiddenCount > 0 && (
          <div className="flex justify-center pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setExpandedAll(true)}
              className="gap-1.5 rounded-full text-xs"
            >
              <ChevronDown className="w-3.5 h-3.5" />
              {isBengali
                ? `বাকি ${hiddenCount}টি মেসেজ সম্পূর্ণ দেখুন`
                : `Show Remaining ${hiddenCount} Turns`}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
