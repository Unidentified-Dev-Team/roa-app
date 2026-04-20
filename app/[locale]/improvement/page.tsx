"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useParams } from "next/navigation";

export default function ImprovementPage() {
  const { t } = useTranslation("improvement");
  const params = useParams();
  const locale = (params?.locale as string) || "th";

  const courses = [
    {
      key: "course1",
      imageUrl: "/images/SEO/shutterstock_2599183011_0.jpg",
      customCss: "bg-[#FFAC9A]",
      link: "/improvement/accountandfinancecourse",
    },
    {
      key: "course2",
      imageUrl: "/images/SEO/top-view-multiracial-analyst-team-use-bi-dashboard-data-analysis-concord.jpg",
      customCss: "bg-[#A8FFB2]",
      link: "/improvement/beginnercourse",
    },
    {
      key: "course3",
      imageUrl: "/images/SEO/financial-documents-with-magnifying-glass-them.jpg",
      customCss: "bg-[#FFA9DD]",
      link: "/improvement/financeandbusinesscourse",
    },
    {
      key: "course4",
      imageUrl: "/images/SEO/business-growth-strategy-concept.jpg",
      customCss: "bg-[#73F3FF]",
      link: "/improvement/amaturecourse",
    },
  ];


  return (
    <div className="bg-gradient-to-b from-white via-[#007BFF]/15 to-white px-4 lg:px-20 xl:px-50">
      {/* header */}
      <div className="flex justify-center items-center mt-16 mb-4">
        <div className="w-6 border-t-2 border-black/50"></div>
        <h1 className="mx-2 text-3xl font-bold">{t("title")}</h1>
        <div className="w-6 border-t-2 border-black/50"></div>
      </div>

      {/* header description */}
      <p className="text-center font-semibold mb-6">
        {t("description.line1")}
        <br />
        {t("description.line2")}
        {t("description.line3")}
        <br />
        {t("description.line4")}
        {t("description.line5")}
      </p>

      {/* course grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:px-10 xl:px-20">
        {courses.map(
          ({ key, imageUrl, customCss, link }, index) => (
            <Link href={`/${locale}${link}` as `/${string}`} key={index} className="relative">
              <div
                className={`h-60 md:h-[400px] 2xl:h-[500px] w-full rounded-xl relative group overflow-hidden`}
              >
                {/* title */}
                <p className="text-white text-xl absolute left-5 bottom-15 z-3 group-hover:hidden">
                  {t(`courses.${key}.title`)}
                </p>
                <p className="text-white text-xl absolute left-5 bottom-5 z-3 group-hover:hidden">
                  {t(`courses.${key}.subTitle`)}
                </p>

                {/* image */}
                <Image
                  src={imageUrl}
                  alt="image"
                  fill
                  className="absolute z-0 object-cover"
                />
                w-full h-full rounded-xl

                {/* shadow mask */}
                <div
                  className="
                w-full h-full absolute top-0 left-0 
                bg-black opacity-20 
                rounded-xl
                z-2
                "
                ></div>

                {/* floating button */}
                <button className="absolute z-10 top-3 right-3 bg-white border border-[#007BFF] p-2 rounded-full cursor-pointer">
                  <Image
                    src="/images/next.png"
                    alt="next icon"
                    width={16}
                    height={16}
                    className="translate-x-0.5"
                  />
                </button>

                {/* sliding description overlay */}
                <div
                  className="
                absolute bottom-0 left-0 w-full h-full 
                bg-black/60 text-white p-5 rounded-xl
                translate-y-full group-hover:translate-y-0
                transition-transform duration-500 ease-in-out
                z-20
                pt-10
                "
                >
                  <p className="text-white text-xl">
                    {t(`courses.${key}.title`)}
                  </p>
                  <p className="text-white text-xl">
                    {t(`courses.${key}.subTitle`)}
                  </p>
                  <p className="text-sm/0 text-end">
                    {t("course_label")} {t(`courses.${key}.duration`)}
                  </p>

                  {/* line */}
                  <div className="border my-3"></div>

                  {(
                    t(`courses.${key}.descriptions`, {
                      returnObjects: true,
                    }) as string[]
                  ).map((line, i) => (
                    <p key={i} className=" mb-1">
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              {index == 0 && (
                <p className="absolute z-10 bg-[#FF4C4C] text-white -top-3 -left-3  rounded-tl-2xl rounded-br-2xl p-2">
                  {t("recommended")}
                </p>
              )}
            </Link>
          ),
        )}
      </div>

      <div className="mt-8">
        <p className="text-center text-lg">{t("contact_facebook")}</p>
        <div className="border mx-auto w-[250px]  my-2"></div>

        {/* facebook link */}
        <a
          className="bg-[#1877F2] flex items-center justify-center rounded-full border border-white w-60 mb-4 mx-auto py-2"
          href="https://www.facebook.com/derek.cough"
          target="_blank"
        >
          <Image
            src="/images/facebook.png"
            alt="facebook icon"
            width={36}
            height={36}
            className="mr-5 -translate-y-1"
          />
          <p className="text-white text-lg -translate-x-2">
            {t("facebook_name")}
          </p>
        </a>

        <p className="text-2xl font-bold text-center my-6">
          {t("gallery_title")}
        </p>
      </div>

      <ImageGrid />
      <MobileImageGrid />
    </div>
  );
}

function ImageGrid() {
  return (
    <div className="hidden lg:block ">
      {/* past course paticipants */}
      <div className="bg-gray-50 p-4 flex items-center justify-center">
        {/* Main Grid Container - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4  w-full">
          {/* --- Column 1 (Left) --- */}
          <div className="flex flex-col gap-4">
            {/* Top Large Image */}
            <div className="h-64 md:h-68 w-full">
              <div className="relative w-full h-full">
                <Image
                  src="/images/improvementImages/IMG_0068_0.jpg"
                  alt="Team collaboration"
                  fill
                  className="object-cover rounded-3xl shadow-sm object-[0%_20%]"
                />
              </div>
            </div>

            {/* Bottom Row (Two Small Images) */}
            <div className="grid grid-cols-2 gap-4 flex-1">
              <div className="relative w-full h-full">
                <Image
                  src="/images/improvementImages/IMG_0907_0.jpg"
                  alt="Cafe meeting"
                  fill
                  className="object-cover rounded-3xl shadow-sm"
                />
              </div>

              <div className="relative w-full h-full">
                <Image
                  src="/images/improvementImages/A8B0418B-0937-41CE-8035-4BC660DE9109_0.jpg"
                  alt="Discussion"
                  fill
                  className="object-cover rounded-3xl shadow-sm"
                />
              </div>
            </div>
          </div>

          {/* --- Column 2 (Middle) --- */}
          <div className="grid grid-cols-4 col-span-2 gap-4">
            {/* 1 */}
            <Image
              src="/images/improvementImages/480786008_3891007861167962_5319108130090587084_n_0.jpg"
              alt="image"
              width={300}
              height={230}
              className="h-[230px] w-[300px] rounded-3xl object-cover"
            />

            {/* 2 */}
            <div className="relative h-[230px] w-full col-span-2">
              <Image
                src="/images/improvementImages/IMG_5125_0.jpg"
                alt="image"
                fill
                className="rounded-3xl object-cover"
              />
            </div>

            {/* 3 */}
            <Image
              src="/images/improvementImages/487882205_3932532347015513_8964019100023339778_n_0.jpg"
              alt="image"
              width={300}
              height={230}
              className="h-[230px] w-[300px] rounded-3xl object-cover"
            />

            {/* 4 */}
            <div className="relative h-[270px] w-full col-span-2">
              <Image
                src="/images/improvementImages/20210712_103527_0.jpg"
                alt="image"
                fill
                className="rounded-3xl object-cover"
              />
            </div>

            {/* 5 */}
            <Image
              src="/images/improvementImages/IMG_3618_0.jpg"
              alt="image"
              width={300}
              height={270}
              className="h-[270px] rounded-3xl object-cover object-[20%_0%]"
            />

            {/* 6 */}
            <Image
              src="/images/improvementImages/IMG_2588_0.jpg"
              alt="image"
              width={300}
              height={270}
              className="h-[270px] rounded-3xl object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileImageGrid() {
  return (
    <div className="block lg:hidden flex gap-2">
      {/* 1st column */}
      <div className="w-[45%]">
        <Image
          src={"/images/improvementImages/IMG_0068_0.jpg"}
          alt="course paticipants"
          width={150}
          height={150}
          className="h-40 w-full object-cover mb-2 object-[40%_0%] rounded-tl-3xl"
        />

        {/* middle image */}
        <div className="grid grid-cols-2 gap-2">
          <Image
            src={"/images/improvementImages/IMG_0907_0.jpg"}
            alt="course paticipants"
            width={150}
            height={150}
            className="h-30 sm:h-40 w-full object-cover object-[27%_0%]"
          />
          <Image
            src={
              "/images/improvementImages/A8B0418B-0937-41CE-8035-4BC660DE9109_0.jpg"
            }
            alt="course paticipants"
            width={150}
            height={150}
            className="h-30 sm:h-40 w-full object-cover object-[10%_0%]"
          />
        </div>
        <Image
          src={"/images/improvementImages/IMG_5125_0.jpg"}
          alt="course paticipants"
          width={150}
          height={150}
          className="h-40 w-full object-cover mt-2 rounded-bl-3xl"
        />
      </div>

      {/* 2nd column */}
      <div className="w-[55%]">
        <div className="grid grid-cols-2 gap-2 mb-2">
          <Image
            src={
              "/images/improvementImages/480786008_3891007861167962_5319108130090587084_n_0.jpg"
            }
            alt="course paticipants"
            width={150}
            height={150}
            className="h-35 w-full object-cover"
          />
          <Image
            src={
              "/images/improvementImages/487882205_3932532347015513_8964019100023339778_n_0.jpg"
            }
            alt="course paticipants"
            width={150}
            height={150}
            className="h-35 w-full object-cover rounded-tr-3xl"
          />
        </div>

        {/* middle row */}
        <Image
          src={"/images/improvementImages/20210712_103527_0.jpg"}
          alt="course paticipants"
          width={150}
          height={150}
          className="h-35 sm:h-45 w-full object-cover mb-2"
        />
        <div className="flex-1 grid grid-cols-2 gap-2">
          <Image
            src={"/images/improvementImages/IMG_2588_0.jpg"}
            alt="course paticipants"
            width={150}
            height={150}
            className="h-40 w-full object-cover"
          />
          <Image
            src={"/images/improvementImages/IMG_3618_0.jpg"}
            alt="course paticipants"
            width={150}
            height={150}
            className="h-40 w-full object-cover rounded-br-3xl"
          />
        </div>
      </div>
    </div>
  );
}