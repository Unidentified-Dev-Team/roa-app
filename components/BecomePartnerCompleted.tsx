"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

type BecomePartnerCompletedProps = {
  open?: boolean;
  homeHref?: string;
  onClose?: () => void;
};

export default function BecomePartnerCompleted({
  open = true,
  homeHref,
  onClose,
}: BecomePartnerCompletedProps = {}) {
  const { t } = useTranslation("becomepartner");
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale || "th";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4 py-6 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="become-partner-completed-title"
        className="w-full max-w-md rounded-3xl border border-white/40 bg-white/100 p-8 text-center shadow-xl transition-all duration-300 hover:scale-[1.02]"
      >
        <div className="mb-4 flex justify-center">
          <video
            src="/images/email.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="h-36 w-36 object-contain"
          />
        </div>

        <h2
          id="become-partner-completed-title"
          className="mb-2 text-2xl font-bold text-blue-600"
        >
          {t("successPopup.title")}
        </h2>

        <p className="mb-6 text-sm leading-relaxed text-gray-600">
          {t("successPopup.descriptionLine1")}
          <br />
          {t("successPopup.descriptionLine2")}
        </p>

        <Link
          href={homeHref || `/${locale}`}
          onClick={() => onClose?.()}
          className="inline-block rounded-full bg-blue-600 px-6 py-2 text-sm font-medium text-white shadow-md transition-all duration-200 hover:bg-blue-700 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-500/30"
        >
          {t("successPopup.backHome")}
        </Link>
      </div>
    </div>
  );
}
