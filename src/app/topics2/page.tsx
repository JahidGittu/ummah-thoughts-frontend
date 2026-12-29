'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Topics2RedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/archive');
  }, [router]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 pt-20">
      <Link href="/archive">
        <Button className="gap-2 rounded-xl">
          Go to Archive <ArrowRight className="w-4 h-4" />
        </Button>
      </Link>
    </div>
  );
}
