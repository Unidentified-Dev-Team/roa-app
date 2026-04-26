"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function PaymentCompleted() {
  const { t } = useTranslation("paymentCompleted");

  const params = useParams();
  const locale = (params?.locale as string) || "th";

  // ✅ fix hydration
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 px-4">
      {/* Card */}
      <div className="bg-white/100 backdrop-blur-md border border-white/40 shadow-xl rounded-3xl p-8 w-full max-w-md text-center transition-all duration-300 hover:scale-[1.02]">
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <video
            src="/images/building.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-45 h-45 object-contain"
          />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-green-600 mb-2">
          {t("title")}
        </h1>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-6 leading-relaxed">
          {t("description")}
        </p>

        {/* Button */}
        <Link
          href={`/${locale}`}
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg"
        >
          {t("backHome")}
        </Link>

        {/* Contact */}
        <div className="mt-3">
          <Link
            href={`/${locale}/contact`}
            className="text-xs text-blue-500 hover:underline"
          >
            {t("contact")}
          </Link>
        </div>
      </div>
    </div>
  );
}