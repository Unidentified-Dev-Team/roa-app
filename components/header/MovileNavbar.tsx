"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import LanguageIcon from "@mui/icons-material/Language";
import CloseIcon from "@mui/icons-material/Close";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import MenuIcon from "@mui/icons-material/Menu";

interface MenuType {
  name: string;
  link: string;
}

const navLinks: MenuType[] = [
  { link: "/ourworld", name: "โลกของเรา" },
  { link: "/futurevision", name: "มุมมองต่ออนาคต" },
  { link: "/workcredits", name: "พื้นที่แห่งผลงาน" },
  { link: "/improvement", name: "ต้องการพัฒนาศักยภาพ?" },
  { link: "/contact", name: "รู้จักเรา" },
  { link: "/payment", name: "การชำระเงิน" },
];

export default function MovileNavbar() {
  const [isOpen, setOpen] = useState<boolean>(false);
  return (
    <div className="relative lg:hidden bg-white shadown-xl py-4 px-4 flex justify-between">
      <Link href={"/"}>
        <Image
          src={"/images/websitelogo.png"}
          alt="website logo"
          width={90}
          height={90}
        />
      </Link>
      <div onClick={() => setOpen(true)} className="flex items-center gap-2">
        <p>เมนู</p>
        <MenuIcon className="my-auto" fontSize="large" />
      </div>

      {/* shadow mask when dock is open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-75"
          onClick={() => setOpen(false)}
        />
      )}

      {/* menu dock */}
      <div
        className={`z-80 absolute left-0 bg-[#FFFFFF] w-full pb-5 transition-transform duration-600 ease-in-out
        ${isOpen ? "-translate-y-4" : "-translate-y-100"}
        `}
      >
        <div className="flex items-center justify-center py-3 gap-2">
          <LanguageIcon />
          <p className="font-bold mt-1">TH</p>
          <p>|</p>
          <p className="mt-1">ENG</p>
          {/* close icon */}
          <div
            className="absolute right-5 md:right-10 rounded-full border-2 border-[#007BFF] p-1 shadow-lg"
            onClick={() => setOpen(false)}
          >
            <CloseIcon />
          </div>
        </div>
        {/* Links */}
        <div className="border-t py-3 px-6 sm:px-10">
          {navLinks.map(({ link, name }) => (
            <div key={link}>
              <Link href={link} onClick={() => setOpen(false)}>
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
