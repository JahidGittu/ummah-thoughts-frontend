'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, BookOpen, ArrowRight, Award, Building2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export interface ScholarProfileCardProps {
  name: string;
  initials: string;
  photoUrl?: string;
  institution?: string;
  specialization: string;
  bio: string;
  tags?: string[];
  notableWorks?: string;
  worksCount?: number;
  bannerGradient?: string;
  isBn: boolean;
  isActive?: boolean;
  actionLabel?: string;
  className?: string;
  onClick?: () => void;
  delay?: number;
}

/**
 * Shared full-width-friendly Scholar Profile Card with top emerald/gold header banner,
 * overlapping portrait image frame (with graceful monogram fallback), institutional role,
 * expertise pills, notable works, and clean action cue.
 */
export function ScholarProfileCard({
  name,
  initials,
  photoUrl,
  institution,
  specialization,
  bio,
  tags = [],
  notableWorks,
  worksCount,
  bannerGradient = 'from-emerald-900 via-emerald-800 to-teal-800',
  isBn,
  isActive = false,
  actionLabel,
  className,
  onClick,
  delay = 0,
}: ScholarProfileCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
      className={cn(
        'group bg-card rounded-3xl border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between',
        onClick && 'cursor-pointer',
        isActive
          ? 'border-primary ring-2 ring-primary/20'
          : 'border-border/80 hover:border-primary/45',
        className
      )}
    >
      <div>
        {/* Emerald-Gold Header Strip */}
        <div className={cn('relative h-24 bg-gradient-to-r p-4 flex items-start justify-end', bannerGradient)}>
          <div className="absolute inset-0 islamic-pattern opacity-15 pointer-events-none" />
          <Badge className="relative z-10 bg-white/15 hover:bg-white/20 text-white border border-white/25 backdrop-blur-sm text-[11px] font-semibold gap-1 px-2.5 py-0.5">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
            {isBn ? 'যাচাইকৃত সূত্র' : 'Verified Source'}
          </Badge>
        </div>

        {/* Overlapping Portrait Image & Core Identity */}
        <div className="px-6 pb-5">
          <div className="-mt-11 mb-4 flex items-end justify-between gap-3 relative z-10">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-4 border-card bg-primary/10 shadow-lg flex items-center justify-center shrink-0">
              {photoUrl && !imgError ? (
                <img
                  src={photoUrl}
                  alt={name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <span className="font-display font-bold text-xl text-primary">
                  {initials}
                </span>
              )}
            </div>

            {typeof worksCount === 'number' && (
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                {worksCount}+ {isBn ? 'দলীল ও রেফারেন্স' : 'Verified Refs'}
              </span>
            )}
          </div>

          <div className="space-y-2 mb-4">
            <h3 className="font-display text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors leading-snug m-0">
              {name}
            </h3>

            {institution && (
              <p className="text-xs font-medium text-primary/90 flex items-center gap-1.5 m-0">
                <Building2 className="w-3.5 h-3.5 shrink-0 text-secondary" />
                <span className="line-clamp-1">{institution}</span>
              </p>
            )}

            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground m-0">
              {specialization}
            </p>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4">
            {bio}
          </p>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-muted/70 text-foreground/80 border border-border/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {notableWorks && (
            <div className="p-3 rounded-xl bg-primary/5 border border-primary/15 flex items-start gap-2">
              <Award className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
              <p className="text-xs text-foreground/85 leading-snug m-0 line-clamp-2">
                <span className="font-semibold">{isBn ? 'উল্লেখযোগ্য ক্ষেত্র: ' : 'Key Focus: '}</span>
                {notableWorks}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer Action Bar */}
      <div className="px-6 py-3.5 border-t border-border/70 bg-muted/20 flex items-center justify-between text-xs font-semibold">
        <span className="text-muted-foreground flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5 text-primary" />
          {isBn ? 'কিতাব ও বয়ান যাচাইকৃত' : 'Book & Lecture Verified'}
        </span>
        <span className="inline-flex items-center gap-1 text-primary group-hover:translate-x-1 transition-transform">
          {actionLabel || (isBn ? 'মাসআলা দেখুন' : 'View Rulings')}
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </motion.div>
  );
}
