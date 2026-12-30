import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Check } from 'lucide-react';
import { BookingButton } from '@/components/BookingButton';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { yearsOfExperience } from '@/lib/career';
import { CHECK_PATH } from '@/lib/routes';

const SIZES = ['small', 'full'] as const;

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-6 font-display text-2xl font-light text-[#e8e4df]">{children}</h2>
  );
}

export default async function CheckContent({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'check' });
  const list = (key: string) => t.raw(key) as string[];
  const headline = (t.raw('headline') as string).split(/\{([^}]+)\}/g);

  return (
    <>
      <div className="film-grain" aria-hidden="true" />
      <div className="dot-grid" aria-hidden="true" />
      <SiteHeader path={CHECK_PATH} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <section className="bg-gradient-to-br from-[#0a0a0a] via-[#12101a] to-[#0d1117] px-8 py-20">
          <div className="mx-auto flex max-w-4xl flex-col items-start gap-6">
            <p className="font-mono-brand text-xs uppercase tracking-[1px] text-secondary">
              {t('label')}
            </p>
            <h1 className="font-display text-4xl font-light leading-[1.2] text-[#e8e4df] md:text-[38px]">
              {headline.map((part, i) =>
                i % 2 === 1 ? (
                  <span key={i} className="text-primary">{part}</span>
                ) : (
                  part
                )
              )}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-white/70">{t('intro')}</p>
            <p className="text-lg font-semibold text-[#e8e4df]">{t('price')}</p>
            <BookingButton placement="hero" />
          </div>
        </section>

        <div className="mx-auto flex max-w-[60rem] flex-col gap-16 px-8 py-16">
          <section>
            <Heading>{t('sizesHeading')}</Heading>
            <div className="grid gap-4 md:grid-cols-2">
              {SIZES.map((size) => (
                <article
                  key={size}
                  className="flex flex-col rounded-xl border border-white/[0.12] bg-white/[0.02] p-6"
                >
                  <h3 className="text-lg font-semibold text-[#e8e4df]">{t(`${size}Name`)}</h3>
                  <p className="mt-1 text-sm text-white/60">{t(`${size}For`)}</p>
                  <p className="mt-4 text-[#e8e4df]">
                    <span className="font-display text-3xl font-light">{t(`${size}Price`)}</span>{' '}
                    <span className="text-sm text-white/60">{t('exVat')}</span>
                  </p>
                  <p className="mt-1 text-sm text-white/60">{t(`${size}Time`)}</p>
                  <ul className="mb-6 mt-5 flex flex-col gap-3">
                    {list(`${size}Items`).map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/80">
                        <Check size={16} aria-hidden="true" className="mt-1 shrink-0 text-secondary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <BookingButton placement={size} className="mt-auto" />
                </article>
              ))}
            </div>
          </section>

          <section>
            <Heading>{t('coverHeading')}</Heading>
            <ul className="grid gap-3 text-sm text-white/80 md:grid-cols-2">
              {list('cover').map((item) => (
                <li key={item} className="rounded-lg border border-white/[0.08] bg-white/[0.02] px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-white/60">{t('coverNote')}</p>
          </section>

          <section>
            <Heading>{t('stepsHeading')}</Heading>
            <ol className="flex flex-col gap-4">
              {list('steps').map((step, i) => (
                <li key={step} className="flex gap-4 text-sm leading-relaxed text-white/80">
                  <span aria-hidden="true" className="font-mono-brand text-primary">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </section>

          <section>
            <Heading>{t('fitHeading')}</Heading>
            <ul className="flex list-disc flex-col gap-3 pl-5 text-sm leading-relaxed text-white/80">
              {list('fit').map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <Heading>{t('aboutHeading')}</Heading>
            <p className="max-w-2xl text-sm leading-relaxed text-white/80">
              {t('about', { years: yearsOfExperience() })}
            </p>
            <Link
              href={`/${locale}/#work`}
              className="mt-2 inline-block py-3 text-sm text-[#e8e4df] underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              {t('aboutLink')}
            </Link>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
