"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "next/navigation";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import {
  submitPartnerForm,
  type SubmitPartnerFormState,
} from "@/app/[locale]/becomepartner/actions";
import BecomePartnerCompleted from "./BecomePartnerCompleted";

const initialPartnerFormState: SubmitPartnerFormState = {
  success: false,
};

function asStringList(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

export function BecomePartnerForm() {
  const { t } = useTranslation("becomepartner");
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale || "th";
  const [mounted, setMounted] = useState(false);
  const [showCompletedPopup, setShowCompletedPopup] = useState(false);
  const [formState, formAction, isPending] = useActionState(
    submitPartnerForm,
    initialPartnerFormState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const [position, setPosition] = useState("");
  const positions = asStringList(t("positions", { returnObjects: true }));
  const provinces = asStringList(t("provinces", { returnObjects: true }));
  const isDistributor =
    position === "ผู้จัดจำหน่าย" ||
    position === "Distributor" ||
    (positions.length > 2 && position === positions[2]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (formState.success) {
      setShowCompletedPopup(true);
      formRef.current?.reset();
    }
  }, [formState.success, formState.submittedAt]);

  if (!mounted) {
    return null;
  }

  return (
    <div className="bg-white p-6 md:p-10 rounded-xl shadow-md border border-gray-100 flex-1 mx-auto">
      <p className="font-bold text-2xl text-gray-800">{t("form.title")}</p>
      <p className="text-gray-500 mt-1">{t("form.description")}</p>

      <div className="w-full h-px bg-gray-300 my-6"></div>

      <form
        ref={formRef}
        className="flex flex-col gap-5 text-gray-700"
        action={formAction}
      >
        <input type="hidden" name="locale" value={locale} />

        <div className="flex flex-col gap-2">
          <label className="font-semibold text-lg">
            {t("form.positionLabel")}
            <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              className="border border-gray-300 rounded-xl w-full h-12 px-4 pr-10 appearance-none bg-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              name="position"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              required
            >
              <option value="" disabled hidden>
                {t("form.positionPlaceholder")}
              </option>
              {positions.map((position) => (
                <option key={position} value={position}>
                  {position}
                </option>
              ))}
            </select>
            <ArrowDropDownIcon
              fontSize="large"
              className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500"
            />
          </div>
        </div>

        {isDistributor ? (
          <>
            <div className="flex flex-col gap-2">
              <label className="font-semibold text-lg">
                {t("form.companyNameThLabel")}
                <span className="text-red-500">*</span>
              </label>
              <input
                className="border border-gray-300 rounded-xl w-full h-12 px-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                placeholder={t("form.companyNameThPlaceholder")}
                name="companyNameTh"
                type="text"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-semibold text-lg">
                {t("form.companyNameEnLabel")}
                <span className="text-red-500">*</span>
              </label>
              <input
                className="border border-gray-300 rounded-xl w-full h-12 px-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                placeholder={t("form.companyNameEnPlaceholder")}
                name="companyNameEn"
                type="text"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-semibold text-lg">
                {t("form.contactNameLabel")}
                <span className="text-red-500">*</span>
              </label>
              <input
                className="border border-gray-300 rounded-xl w-full h-12 px-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                placeholder={t("form.contactNamePlaceholder")}
                name="contactName"
                type="text"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-semibold text-lg">
                {t("form.addressLabel")}
                <span className="text-red-500">*</span>
              </label>
              <textarea
                className="border border-gray-300 rounded-xl w-full h-24 px-4 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
                placeholder={t("form.addressPlaceholder")}
                name="address"
                required
              />
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-col gap-2">
              <label className="font-semibold text-lg">
                {t("form.nameLabel")}
                <span className="text-red-500">*</span>
              </label>
              <input
                className="border border-gray-300 rounded-xl w-full h-12 px-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                placeholder={t("form.namePlaceholder")}
                name="name"
                type="text"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-semibold text-lg">
                {t("form.phoneLabel")}
                <span className="text-red-500">*</span>
              </label>
              <input
                className="border border-gray-300 rounded-xl w-full h-12 px-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                placeholder={t("form.phonePlaceholder")}
                name="phone"
                type="tel"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-semibold text-lg">
                {t("form.emailLabel")}
                <span className="text-red-500">*</span>
              </label>
              <input
                className="border border-gray-300 rounded-xl w-full h-12 px-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                placeholder={t("form.emailPlaceholder")}
                name="email"
                type="email"
                required
              />
            </div>
          </>
        )}

        <div className="flex flex-col gap-2">
          <label className="font-semibold text-lg">
            {t("form.provinceLabel")}
            <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              className="border border-gray-300 rounded-xl w-full h-12 px-4 pr-10 appearance-none bg-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              name="province"
              defaultValue=""
              required
            >
              <option value="" disabled hidden>
                {t("form.provincePlaceholder")}
              </option>
              {provinces.map((province) => (
                <option key={province} value={province}>
                  {province}
                </option>
              ))}
            </select>
            <ArrowDropDownIcon
              fontSize="large"
              className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500"
            />
          </div>
        </div>

        {isDistributor && (
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-lg">
              {t("form.taxIdLabel")}
              <span className="text-red-500">*</span>
            </label>
            <input
              className="border border-gray-300 rounded-xl w-full h-12 px-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              placeholder={t("form.taxIdPlaceholder")}
              name="taxId"
              type="text"
              pattern="\d{13}"
              maxLength={13}
              minLength={13}
              inputMode="numeric"
              required
            />
          </div>
        )}

        <button
          type="submit"
          disabled={isPending}
          className={`border-2 border-white bg-[#007BFF] text-white rounded-full h-12 px-8 mx-auto mt-4 font-bold transition-all shadow-md ${
            isPending
              ? "cursor-not-allowed opacity-70"
              : "cursor-pointer hover:shadow-lg active:scale-95"
          }`}
        >
          {isPending ? t("form.submitting") : t("form.submit")}
        </button>
      </form>

      <BecomePartnerCompleted
        open={showCompletedPopup}
        homeHref={`/${locale}`}
        onClose={() => setShowCompletedPopup(false)}
      />
    </div>
  );
}
