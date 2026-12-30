"use client";

import { useTranslations } from "next-intl";
import { CalendarCheck } from "lucide-react";
import { analytics, type BookingPlacement } from "@/lib/analytics";
import { BOOKING_URL, CONTACT_EMAIL } from "@/lib/contact";
import { cn } from "@/lib/utils";

export function BookingButton({
  placement,
  className,
}: {
  placement: BookingPlacement;
  className?: string;
}) {
  const t = useTranslations("check");
  const href =
    BOOKING_URL || `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t("mailSubject"))}`;

  return (
    <a
      href={href}
      onClick={() => analytics.bookingClick(placement)}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#e8e4df] px-5 py-2.5 text-sm font-semibold text-[#0a0a0a] transition-colors hover:bg-white",
        className
      )}
    >
      <CalendarCheck size={16} aria-hidden="true" className="shrink-0" />
      {t("cta")}
    </a>
  );
}
