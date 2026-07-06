"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter, usePathname, useParams } from "next/navigation";
import { useTranslation } from "react-i18next";

import LanguageIcon from "@mui/icons-material/Language";
import CloseIcon from "@mui/icons-material/Close";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import MenuIcon from "@mui/icons-material/Menu";

interface MenuType {
  name: string;
  link: string;
}

export default function MovileNavbar() {
  const [isOpen, setOpen] = useState<boolean>(false);

  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const locale = params?.locale as string;
  const currentLocale = locale || "th";

  const { t } = useTranslation("navbar");

  const navLinks: MenuType[] = [
    { link: "/ourworld", name: t("menu.ourworld") },
    { link: "/futurevision", name: t("menu.futurevision") },
    { link: "/workcredits", name: t("menu.workcredits") },
    { link: "/improvement", name: t("menu.improvement") },
    { link: "/contact", name: t("menu.contact") },
    { link: "/becomepartner", name: t("menu.becomepartner") },
    { link: "/payment", name: t("menu.payment") },
  ];

  const changeLanguage = (newLocale: string) => {
    const segments = pathname.split("/");

    if (segments.length > 1) {
      segments[1] = newLocale;
    }

    const newPath = segments.join("/");

    router.push(newPath as `/${string}`);
    setOpen(false);
  };

  return (
    <div className="relative lg:hidden bg-white shadow-2xl py-2 px-4 flex justify-between">
      <Link href={`/${currentLocale}` as `/${string}`}>
        <Image
          src="/images/websitelogo.png"
          alt="website logo"
          width={90}
          height={90}
          className="my-2"
        />
      </Link>

      <div onClick={() => setOpen(true)} className="flex items-center gap-2">
        <p>{t("menu_label")}</p>
        <MenuIcon className="my-auto" fontSize="large" />
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-75"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`z-80 absolute left-0 bg-[#FFFFFF] w-full pb-5 transition-transform duration-600 ease-in-out
        ${isOpen ? "-translate-y-4" : "-translate-y-100"}`}
      >
        <div className="flex items-center justify-center py-3 gap-2">
          <LanguageIcon />

          <p
            className={`mt-1 cursor-pointer ${
              currentLocale === "th" ? "font-bold text-blue-500" : ""
            }`}
            onClick={() => changeLanguage("th")}
          >
            TH
          </p>

          <p>|</p>

          <p
            className={`mt-1 cursor-pointer ${
              currentLocale === "en" ? "font-bold text-blue-500" : ""
            }`}
            onClick={() => changeLanguage("en")}
          >
            ENG
          </p>

          <div
            className="absolute right-5 md:right-10 rounded-full border-2 border-[#007BFF] p-1 shadow-lg cursor-pointer"
            onClick={() => setOpen(false)}
          >
            <CloseIcon />
          </div>
        </div>

        <div className="border-t py-3 px-6 sm:px-10">
          {navLinks.map(({ link, name }) => (
            <div key={link}>
              <Link
                href={`/${currentLocale}${link}` as `/${string}`}
                onClick={() => setOpen(false)}
              >
                <div className="flex justify-between items-center">
                  <p className="font-semibold">{name}</p>
                  <div className="rounded-full border-2 border-[#007BFF] shadow-lg">
                    <NavigateNextIcon />
                  </div>
                </div>
              </Link>
              <div className="h-1 bg-[#000000]/40 mt-2 mb-1"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
