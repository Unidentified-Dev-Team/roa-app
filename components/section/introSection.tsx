"use client";
import { MouseEventHandler } from "react";
import { useTranslation } from "react-i18next";
import Image from "next/image";
interface IntroSectionProps {
  onClick: MouseEventHandler;
}

export function IntroSection({ onClick }: IntroSectionProps) {
  const { t } = useTranslation("introSection");
  return (
    <div className="py-56 flex flex-col justify-center relative">
      {/* background image */}
      <div className="relative w-full h-full">
        <Image
          src="/images/introbackgroundimage.jpg"
          alt="intro background"
          fill
          className="absolute z-0 object-cover"
        />
      </div>

      {/* shadow */}
      <div className="w-full h-full absolute top-0 left-0 opacity-20 ring-2 bg-[#007BFF]/25 p-6 rounded-lg inset-shadow-md"></div>

      {/* title */}
      <h1 className="text-center mx-auto text-2xl md:text-4xl pt-2 font-bold mb-2 bg-[#007BFF] text-transparent bg-clip-text z-20">
        {t("intro.title")}
      </h1>

      {/* description */}
      <p className="text-center  mb-4 text-sm md:text-lg font-semibold z-20 text-white px-6 px-4 lg:px-20 xl:px-50">
        {t("intro.description")}
        {/* <br />
        {t("intro.description2")}
        <br />
        {t("intro.description3")}
        <br />
        {t("intro.description4")}
        <br />
        {t("intro.description5")}
        <br />
        {t("intro.description6")}
        <br />
        {t("intro.description7")} */}
      </p>
      {/* button */}
      <p
        className="hidden md:block rounded-tr-3xl rounded-bl-3xl px-4 py-2 text-xl border-4 border-[#007BFF] font-medium mx-auto bg-white text-center z-20 cursor-pointer"
        onClick={onClick}
      >
        {t("intro.button")}
      </p>
    </div>
  );
}
