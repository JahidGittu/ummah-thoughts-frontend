'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Consolidated `/topics` into the unified Verified Archive (`/archive`).
 */
export default function TopicsRedirectPage() {
  const router = useRouter();
  const { i18n } = useTranslation();
  const isBn = i18n.language === 'bn';

  useEffect(() => {
    router.replace('/archive');
  }, [router]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 pt-20">
      <div className="text-center space-y-4 max-w-md">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
          <BookOpen className="w-6 h-6" />
        </div>
        <h1 className="font-display text-2xl font-bold text-foreground m-0">
          {isBn ? 'আর্কাইভে নিয়ে যাওয়া হচ্ছে…' : 'Redirecting to Archive…'}
        </h1>
        <p className="text-sm text-muted-foreground m-0">
          {isBn
            ? 'সকল বিষয়ভিত্তিক মাসআলা, বয়ান ক্লিপ ও যাচাইকৃত সমাধান এখন একত্রে আর্কাইভে সাজানো আছে।'
            : 'All thematic topics, scholar video briefs, and verified rulings are now unified in the Archive.'}
        </p>
        <Link href="/archive" className="inline-block">
          <Button className="gap-2 rounded-xl">
            {isBn ? 'আর্কাইভে যান' : 'Open Archive'}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
