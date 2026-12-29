'use client';

import { useTranslation } from 'react-i18next';
import { useRouter, useParams } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';
import { ArchiveDetailInline } from '@/components/archive/ArchiveDetailInline';
import { ARCHIVE_DISCUSSIONS } from '@/data/archiveData';

/**
 * Direct-URL Archive Detail route (`/archive/[id]`), sharing the exact same
 * verified discussions, 4-column Portrait Boyan Grid, and reader experience as `/archive`.
 */
export default function ArchiveDetailPage() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const params = useParams();
  const isBengali = i18n.language === 'bn';

  const id = Number(params?.id);
  const archive = ARCHIVE_DISCUSSIONS.find((item) => item.id === id);

  if (!archive) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 pt-24">
        <div className="text-center space-y-4">
          <h1 className="font-display text-3xl font-bold text-foreground">
            {t('notFound.title')}
          </h1>
          <Button onClick={() => router.push('/archive')} className="gap-2 rounded-xl">
            <ChevronLeft className="w-4 h-4" />
            {t('common.returnToArchive')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-x-clip pt-28 pb-16">
      <SectionBackdrop pattern="default" patternOpacityClass="opacity-30" />
      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ArchiveDetailInline
          archive={archive}
          allItems={ARCHIVE_DISCUSSIONS}
          isBengali={isBengali}
          onBack={() => router.push('/archive')}
          onSelectItem={(item) => router.push(`/archive/${item.id}`)}
          referencesLabel={t('archive.references')}
          viewsLabel={t('archive.views')}
        />
      </div>
    </div>
  );
}
