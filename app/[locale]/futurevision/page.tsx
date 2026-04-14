"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";

export default function FutureVisionPage() {
  const { t } = useTranslation("future");

  return (
    <main className="w-full font-sans text-gray-800">
      <section className="w-full text-center py-6 border-b bg-white">
        <div className="flex justify-center items-center mt-10 md:mt-16 mb-4">
          <div className="w-10 md:w-[60px] border-t-2 border-black/50"></div>

          <h1 className="mx-3 text-xl md:text-3xl font-bold">
            {t("title")}
          </h1>

          <div className="w-10 md:w-[60px] border-t-2 border-black/50"></div>
        </div>
      </section>

      <section className="relative w-full h-[300px] sm:h-[380px] md:h-[480px]">
        <Image
          src="/images/intothefuture/futurebg.jpg"
          alt="future vision"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute inset-0 flex items-center justify-center px-4">
          <h2 className="text-white text-lg sm:text-xl md:text-3xl font-bold text-center drop-shadow-lg max-w-3xl">
            {t("hero")}
          </h2>
        </div>
      </section>

      <section className="w-full py-10 md:py-12 px-4 md:px-10 lg:px-20 xl:px-40">
        <h3 className="text-xl md:text-2xl text-center font-extrabold">
          {t("business_title")}
        </h3>

        <p className="mt-4 text-center font-semibold text-gray-700 leading-6 text-sm md:text-base max-w-3xl mx-auto">
          {t("business_description")}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mt-10">
          {/* CARD 1 */}
          <div className="text-center">
            <div className="relative w-full h-[300px] sm:h-[380px] md:h-[450px]">
              <Image
                src="/images/intothefuture/3.jpg"
                alt="future1"
                fill
                className="object-cover rounded-lg"
              />
            </div>

            <p className="mt-4 text-base md:text-lg font-medium">
              {t("card1")}
            </p>
          </div>

          {/* CARD 2 */}
          <div className="text-center">
            <div className="relative w-full h-[300px] sm:h-[380px] md:h-[450px]">
              <Image
                src="/images/intothefuture/2.jpg"
                alt="future2"
                fill
                className="object-cover rounded-lg"
              />
            </div>

            <p className="mt-4 text-base md:text-lg font-medium">
              {t("card2")}
            </p>
          </div>

          {/* CARD 3 */}
          <div className="text-center">
            <div className="relative w-full h-[300px] sm:h-[380px] md:h-[450px]">
              <Image
                src="/images/intothefuture/1.jpg"
                alt="future3"
                fill
                className="object-cover rounded-lg"
              />
            </div>

            <p className="mt-4 text-base md:text-lg font-medium">
              {t("card3")}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}