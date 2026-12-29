import { useTranslations } from "next-intl";

// Required on the Simple Analytics free plan, otherwise the dashboard gets locked.
// Their checker looks for these URLs, so keep the hostname and UTM parameters.
const BADGE_HREF = "https://www.simpleanalytics.com?utm_source=alexeibostan.com&utm_content=badge";
const BADGE_SRC = "https://simpleanalyticsbadges.com/alexeibostan.com?mode=dark&counter=false";

export function SiteFooter() {
  const t = useTranslations("connect");
  return (
    <footer className="bg-[#080808] px-4 pb-10 pt-2 text-center">
      <p className="mx-auto max-w-[640px] font-mono-brand text-xs leading-relaxed text-white/60">
        {t("copyright", { year: new Date().getFullYear() })}
        {" · Bostan Software Developments · Trekvogelweg 229, 3815 LH Amersfoort, NL · KvK 94926697 · VAT NL005118619B33"}
      </p>
      <a
        href={BADGE_HREF}
        target="_blank"
        rel="noopener"
        referrerPolicy="origin"
        className="mt-6 inline-block"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BADGE_SRC}
          alt="Simple Analytics"
          width={210}
          height={50}
          loading="lazy"
          referrerPolicy="no-referrer"
          crossOrigin="anonymous"
        />
      </a>
    </footer>
  );
}
