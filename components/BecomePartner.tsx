"use client";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { BecomePartnerForm } from "./BecomePartnerForm";
import Image from "next/image";

export function BecomePartner() {
  const { t } = useTranslation("becomepartner");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="px-4 lg:px-20 xl:px-50 mb-10 mt-18">
      <div className="flex justify-center items-center mb-4">
        <div className="w-[40px] md:w-[60px] border-t-2 border-black/50"></div>

        <h1 className="text-center mx-2 text-2xl md:text-3xl font-bold">
          {t("becomePartner")}
        </h1>

        <div className="w-[40px] md:w-[60px] border-t-2 border-black/50"></div>
      </div>
      <p className="text-center sm:px-20 2xl:px-75">{t("description")}</p>
      <div className="flex justify-between gap-5 mt-6">
        <Image
          src={
            "/images/16368956_Business people shaking hands flat vector illustration.jpg"
          }
          alt={"become partner image"}
          width={500}
          height={500}
          className="w-[40%] object-cover rounded-md shadow-md hidden lg:block"
        />
        <BecomePartnerForm />
      </div>
    </div>
  );
}
