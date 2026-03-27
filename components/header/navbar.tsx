"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import MovileNavbar from "./MovileNavbar";
import Image from "next/image";

export function NavBar() {
  const [scrollY, setScrollY] = useState(0);

  const navLinks = [
    { link: "/ourworld", name: "โลกของเรา" },
    { link: "/futurevision", name: "มุมมองต่ออนาคต" },
    { link: "/workcredits", name: "พื้นที่แห่งผลงาน" },
    { link: "/improvement", name: "ต้องการพัฒนาศักยภาพ?" },
    { link: "/contact", name: "รู้จักเรา" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // initialize on load
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isScrolled = scrollY > 0; // threshold to trigger shrink

  return (
    <div className="sticky top-0 z-50">
      {/* mobile*/}
      <MovileNavbar />

      {/* desktop */}
      <div className="hidden lg:block">
        {/* upper logos — shrink on scroll */}
        <Link href={"/"}>
          <div
            className={`bg-[#E6F2FF] overflow-hidden transition-all duration-500 ease-in-out flex justify-center gap-3 items-center
            ${isScrolled ? "max-h-0 opacity-0" : "max-h-20 opacity-100"}
            `}
          >
            <img src={"/images/websitelogo.png"} className="w-25" />
            <div>
              <p className="font-semibold text-xl pt-1">
                บริษัท โรจน์ วัฒนเทวา จำกัด
              </p>
              <p className="text-xs pb-1">ROAWATTHANATHEWA CO., LTD</p>
            </div>
          </div>
        </Link>

        {/* main nav */}
        <div
          className={`flex px-20 xl:px-50 h-15 py-2 bg-white shadow-sm relative
          ${isScrolled ? "justify-between" : "justify-around"}
          `}
        >
          {/* logo */}
          <div
            className={`
              flex items-center
              
              ${
                isScrolled ? "block" : "hidden"
                // isScrolled ? "max-h-20 opacity-100" : "max-h-0 opacity-0"
              }`}
          >
            <Link href={"/"}>
              {/* <p className="font-semibold text-l pt-1">
                บริษัท โรจน์ วัฒนเทวา จำกัด
              </p>
              <p className="text-xs pb-1">ROAWATTHANATHEWA CO., LTD</p> */}
              <img src={"/images/websitelogo.png"} className="w-25" />
            </Link>
          </div>
          {/* navigations */}
          <div
            className={`flex gap-5 items-center ${isScrolled ? "" : "relative"}`}
          >
            {navLinks.map((link) => (
              <Link
                href={link.link}
                className="font-bold transition delay-100 duration-200 ease-in-out hover:scale-110"
                key={link.name}
              >
                {link.name}
              </Link>
            ))}

            <div
              className={`${isScrolled ? "" : "absolute -right-50 2xl:-right-110"}`}
            >
              {/* TODO: add language select here */}
              <Link
                className="flex bg-[#00896E] border border-[#FFFFFF] items-center justify-center rounded-full w-40 py-1  text-lg border gap-2 cursor-pointer transition delay-100 duration-200 ease-in-out hover:scale-110"
                href={"/payment"}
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
                <p className="text-white">การชำระเงิน</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
