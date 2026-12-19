'use client';

import { useId } from 'react';
import { cn } from '@/lib/utils/cn';

const LANGUAGES = [
  { code: 'en', label: 'EN' },
  { code: 'te', label: 'తె' },
  { code: 'hi', label: 'हि' },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]['code'];

interface LanguageSelectorProps {
  value: LanguageCode;
  onChange: (code: LanguageCode) => void;
}

/**
 * Visual language switcher. Content translation is delivered in a later
 * i18n phase; this control only marks the active language.
 */
export function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
  const groupId = useId();

  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-white p-1"
      role="group"
      aria-label="Language"
    >
      {LANGUAGES.map(lang => {
        const active = lang.code === value;
        return (
          <button
            key={lang.code}
            type="button"
            aria-pressed={active}
            id={`${groupId}-${lang.code}`}
            onClick={() => onChange(lang.code)}
            className={cn(
              'rounded-full px-2.5 py-1 text-xs font-semibold transition-colors duration-200 ease-in-out-pooja',
              active
                ? 'bg-primary text-on-primary'
                : 'text-umber hover:bg-primary/10 hover:text-primary'
            )}
          >
            {lang.label}
          </button>
        );
      })}
    </div>
  );
}
