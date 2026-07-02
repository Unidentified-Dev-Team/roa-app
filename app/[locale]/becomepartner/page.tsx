// app/become-partner/page.tsx
"use client";
import { BecomePartner } from "@/components/BecomePartner";
import { useTranslation } from "react-i18next";

export default function BecomePartnerPage() {
  const { t } = useTranslation("becomepartner");
  return (
    <section className="bg-gradient-to-b from-white via-[#007BFF]/15 to-white mb-28">
      <BecomePartner />
    </section>
  );
}
