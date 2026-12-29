"use client"

import { AuthProvider } from '@/contexts/AuthContext';
import { AdminActivityProvider } from '@/contexts/AdminActivityContext';
import { ReactNode, useEffect } from 'react';
import i18n, { detectPreferredLanguage, changeLanguage } from '@/i18n';
import { I18nextProvider } from 'react-i18next';
import { Toaster } from '@/components/ui/sonner';

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    const preferred = detectPreferredLanguage();
    if (preferred !== i18n.language) {
      changeLanguage(preferred);
    } else if (typeof document !== 'undefined') {
      document.documentElement.lang = preferred;
    }
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      <AuthProvider>
        <AdminActivityProvider>
          {children}
          <Toaster richColors position="bottom-left" />
        </AdminActivityProvider>
      </AuthProvider>
    </I18nextProvider>
  );
}
