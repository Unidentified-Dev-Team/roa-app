"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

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
      <div className="lg:hidden bg-white shadown-xl py-4 px-3 flex justify-between">
        <Link href={"/"}>
          <p className="font-semibold text-sm  pt-1">
            บริษัท โรจน์ วัฒนเทวา จำกัด
          </p>
        </Link>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
      </div>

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
          className={`flex px-20 xl:px-50 h-15 py-2 bg-white shadow-sm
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
          <div className="flex gap-5 items-center">
            {navLinks.map((link) => (
              <Link
                href={link.link}
                className="font-bold transition delay-100 duration-200 ease-in-out hover:scale-110"
                key={link.name}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
