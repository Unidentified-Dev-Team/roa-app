"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";

const images = [
  { path: "/images/contact/contact1.jpg", option: "rounded-tl-4xl" },
  {
    path: "/images/contact/contact2.jpg",
    option: "rounded-tr-4xl",
  },
  {
    path: "/images/contact/contact3.jpg",
    option: "rounded-bl-4xl",
  },
  {
    path: "/images/contact/contact4.jpg",
    option: "rounded-br-4xl",
  },
];

function TextWithIcon({
  icon,
  text,
  gradient,
  link,
}: {
  icon: string;
  text: string;
  gradient?: string;
  link?: string;
}) {
  return (
    <div className="flex flex-col lg:flex-row justify-center lg:justify-start items-center">
      {gradient ? (
        <div
          className={`w-14 h-14 lg:mr-4 bg-gradient-to-br ${gradient}`}
          style={{
            maskImage: `url(${icon})`,
            WebkitMaskImage: `url(${icon})`,
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        />
      ) : (
        <Image
          src={icon}
          alt="icon"
          width={56}
          height={56}
          className={`w-14 mb-2 lg:mr-4 ${link ? "cursor-pointer" : ""}`}
          onClick={link ? () => (window.location.href = link) : undefined}
        />
      )}
      <p>{text}</p>
    </div>
  );
}

export default function ContactPage() {
  const { t } = useTranslation("contact");

  return (
    <div className="px-4 lg:px-20 xl:px-50 mt-18 bg-gradient-to-b from-white via-[#007BFF]/15 to-white">
      <h1 className="text-center text-3xl font-bold mb-4">{t("title")}</h1>

      <p className="text-center mb-10 font-semibold">{t("description")}</p>

      {/* google maps */}
      <div className="border rounded-3xl overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3874.846754147866!2d100.56024757509087!3d13.788110086607539!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e29910684eab73%3A0x139fda6022bcf981!2z4Lia4Lij4Li04Lip4Lix4LiXIOC5guC4o-C4iOC4meC5jOC4p-C4seC4kuC4meC5gOC4l-C4p-C4siDguIjguLPguIHguLHguJQ!5e0!3m2!1sen!2sth!4v1772124922931!5m2!1sen!2sth"
          className="w-full h-70 md:h-120 xl:h-160"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <div className="lg:grid grid-cols-2 gap-20 w-full my-10">
        {/* images */}
        {/* <div className="relative w-full h-full">
          <Image
            src="/images/mockupcontactimage.png"
            alt="contact mockup"
            fill
            className="object-cover"
          />
        </div> */}
        <div className="grid grid-cols-2 md:grid-cols-2 gap-2 md:gap-4 mb-4 md:px-0">
          {images.map(({ path, option }, index) => (
            <div
              key={index}
              className={`relative w-full h-30 sm:h-40 md:h-40 lg:h-50 xl:h-55 2xl:h-60 mx-auto`}
            >
              <Image
                src={path}
                alt="experience"
                fill
                className={`object-cover ${option}`}
              />
            </div>
          ))}
        </div>

        {/* infos */}
        <div className="my-auto">
          <h3 className="text-2xl font-semibold text-center xl:text-start mt-4 lg:mt-0">
            {t("office_title")}
          </h3>

          <p className="text-center xl:text-start">{t("address")}</p>

          <div className="grid grid-cols-2 md:px-40 lg:px-0 lg:flex lg:flex-col justify-center gap-3 mt-4">
            <TextWithIcon
              icon={"/images/facebook.png"}
              text={t("facebook")}
              link="https://www.facebook.com/profile.php?id=61585627382541"
            />
            <TextWithIcon icon={"/images/line.png"} text={t("line")} />
            <TextWithIcon
              icon={"/images/unreadmail.svg"}
              text={t("email")}
              gradient="from-[#FEF7FF] via-[#007BFF] to-[#989499]"
            />
            <TextWithIcon
              icon={"/images/call.svg"}
              text={t("phone")}
              gradient="from-[#FEF7FF] via-[#007BFF] to-[#989499]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
