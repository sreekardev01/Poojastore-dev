'use client';

import { useState } from 'react';
import { CustomerHeader } from '@/components/layout/CustomerHeader';
import { CustomerFooter } from '@/components/layout/CustomerFooter';
import { type LanguageCode } from '@/components/layout/LanguageSelector';

export function CustomerShell({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<LanguageCode>('en');
  const cartCount = 0;

  return (
    <div className="flex min-h-screen flex-col bg-base">
      <CustomerHeader lang={lang} onLangChange={setLang} cartCount={cartCount} />
      <main className="flex-1">{children}</main>
      <CustomerFooter />
    </div>
  );
}
