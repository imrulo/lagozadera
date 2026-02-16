'use client';

import {useLocale} from 'next-intl';
import {usePathname, useRouter} from '@/i18n/routing';
import { ChangeEvent, useTransition } from 'react';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const onSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value;
    startTransition(() => {
      router.replace(pathname, {locale: nextLocale});
    });
  };

  return (
    <select
      defaultValue={locale}
      className="bg-transparent border border-white/20 rounded px-2 py-1 text-sm focus:outline-none focus:border-primary text-white"
      onChange={onSelectChange}
      disabled={isPending}
    >
      <option value="es" className="text-black">ES</option>
      <option value="en" className="text-black">EN</option>
    </select>
  );
}
