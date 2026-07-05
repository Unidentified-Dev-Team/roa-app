"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import MovileNavbar from "./MovileNavbar";
import Image from "next/image";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import HandshakeIcon from "@mui/icons-material/Handshake";

export function NavBar() {
  const [scrollY, setScrollY] = useState(0);
  const params = useParams();
  const locale = (params?.locale as string) || "th";
  const { t } = useTranslation("navbar");
  const pathName = usePathname();
  const [isLanguageOpen, setLanguageTray] = useState<boolean>(false);
  const router = useRouter();

  const navLinks = [
    { link: "/ourworld", name: t("menu.ourworld") },
    { link: "/futurevision", name: t("menu.futurevision") },
    { link: "/workcredits", name: t("menu.workcredits") },
    { link: "/improvement", name: t("menu.improvement") },
    { link: "/contact", name: t("menu.contact") },
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentLocale = locale || "th";

  const changeLanguage = (newLocale: string) => {
    const segments = pathName.split("/");

    if (segments.length > 1) {
      segments[1] = newLocale;
    }

    const newPath = segments.join("/");

    router.push(newPath as `/${string}`);
  };

  const isScrolled = scrollY > 0;

  return (
    <div className="sticky top-0 z-50">
      {/* mobile */}
      <MovileNavbar />

      {/* desktop */}
      <div className="hidden lg:block">
        {/* upper logos */}
        <Link href={`/${locale}`}>
          <div
            className={`bg-[#E6F2FF] overflow-hidden transition-all duration-500 ease-in-out flex justify-center gap-3 items-center
            ${isScrolled ? "max-h-0 opacity-0" : "max-h-20 opacity-100"}
            `}
          >
            <Image
              src="/images/websitelogo.png"
              alt="website logo"
              width={100}
              height={100}
              className="w-25"
            />
            <div>
              <p className="font-semibold text-xl pt-1">
                {t("company_name_th")}
              </p>
              <p className="text-xs pb-1">{t("company_name_en")}</p>
            </div>
          </div>
        </Link>

        {/* main nav */}
        <div
          className={`flex px-20 xl:px-50 h-15 py-2 bg-white shadow-sm relative gap-4
          ${isScrolled ? "justify-between" : "justify-around"}
          `}
        >
          {/* logo */}
          <div className="flex-1 flex items-center justify-start">
            <Link
              href={`/${locale}`}
              className={`transition-opacity duration-300 ${isScrolled ? "opacity-100" : "opacity-0 pointer-events-none"}`}
            >
              <Image
                src="/images/websitelogo.png"
                alt="website logo"
                width={100}
                height={100}
                className="w-25 h-auto"
              />
            </Link>
          </div>

          {/* navigations */}
          <div className="flex gap-5 items-center justify-center">
            {navLinks.map((link) => (
              <Link
                href={`/${locale}${link.link}`}
                className="font-bold transition delay-100 duration-200 ease-in-out hover:scale-110 whitespace-nowrap"
                key={link.name}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* actions */}
          <div className="flex-1 flex items-center gap-2 justify-end">
            {/* Become partner */}
            <Link
              className={`flex bg-[#007BFF] border border-[#FFFFFF] items-center justify-center rounded-full w-10 p-1 text-lg gap-2 cursor-pointer transition delay-100 duration-200 ease-in-out hover:scale-105 ${isScrolled ? "" : "xl:w-55"}`}
              href={`/${locale}/becomepartner`}
            >
              <div className="rounded-full p-1.5 bg-white">
                <Image
                  src={"/images/handshake.png"}
                  alt="payment section logo"
                  width={20}
                  height={20}
                  className="object-contain"
                />
              </div>
              <p
                className={`text-white ${isScrolled ? "hidden" : "hidden 2xl:block"}`}
              >
                {t("menu.becomepartner")}
              </p>
            </Link>
            {/* Payments */}
            <Link
              className={`flex bg-[#00896E] border border-[#FFFFFF] items-center justify-center rounded-full w-10 p-1 text-lg gap-2 cursor-pointer transition delay-100 duration-200 ease-in-out hover:scale-105 ${isScrolled ? "" : "xl:w-40"}`}
              href={`/${locale}/payment`}
            >
              <div className="rounded-full p-1.5 bg-white">
                <Image
                  src={"/images/paymentmethod.png"}
                  alt="payment section logo"
                  width={20}
                  height={20}
                  className="object-contain"
                />
              </div>
              <p
                className={`text-white ${isScrolled ? "hidden" : "hidden 2xl:block"}`}
              >
                {t("menu.payment")}
              </p>
            </Link>
            {/* language selector */}
            <div
              className={`flex items-center gap-2 cursor-pointer relative ${isScrolled ? "hidden" : "block"}`}
              onClick={() => setLanguageTray((prev) => !prev)}
            >
              <Image
                src={"/images/globe.png"}
                alt={"language logo"}
                width={25}
                height={25}
              />
              <p>{pathName.includes("/en") ? "ENG" : "TH"}</p>
              {isLanguageOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}

              {/* Languages menu */}
              <div
                className={`absolute bg-white right-0 top-8 rounded-md ${isLanguageOpen ? "block" : "hidden"}`}
              >
                <p
                  className="text-center px-6 py-1 hover:bg-gray-200 rounded-md"
                  onClick={() => changeLanguage("th")}
                >
                  Thai
                </p>
                <p
                  className="text-center px-6 py-1 hover:bg-gray-200 rounded-md"
                  onClick={() => changeLanguage("en")}
                >
                  English
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
