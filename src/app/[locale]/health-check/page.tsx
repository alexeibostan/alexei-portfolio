import { setRequestLocale } from 'next-intl/server';
import { locales } from '@/i18n';
import CheckContent from '@/components/CheckContent';
import { generateCheckMetadata } from '@/components/LocaleDocument';

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return generateCheckMetadata(locale);
}

export default async function CheckPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <CheckContent locale={locale} />;
}
