"use client";
import Image from "next/image";
import Link from "next/link";

const paymentImages: string[] = [
  "/images/paymentlogos/Visa.png",
  "/images/paymentlogos/Mastercard.png",
  "/images/paymentlogos/American-Express.png",
  "/images/paymentlogos/Alipay.png",
  "/images/paymentlogos/Alipay+.png",
  "/images/paymentlogos/truemoney-wallet.png",
  "/images/paymentlogos/LINE_Pay.png",
  "/images/paymentlogos/UnionPay.png",
  "/images/paymentlogos/Thai_QR_Logo.png",
];

export function InfoFooter() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  return (
    <div>
      {/* payment accepts */}
      <div>
        <div className="text-center lg:text-left lg:px-20 xl:px-50 py-2 bg-[#E6F2FF] md:border-y">
          <p className="font-semibold text-lg">รองรับการชำระเงิน</p>
        </div>
        <div className="flex flex-wrap px-10 md:px-25 lg:px-50 xl:px-50 justify-between items-center md:border-b py-2 gap-2 sm:gap-y-2 sm:gap-x-10">
          {paymentImages.map((imageSrc, index) => (
            <Image
              key={index}
              src={imageSrc}
              alt={"payment logo"}
              height={60}
              width={80}
              className="object-contain size-15 md:size-20"
            />
          ))}
        </div>
        {/* horizontal line for mobile*/}
        <div className="block md:hidden my-2 md:my-0 border-3 mx-4 lg:px-20"></div>
      </div>
      {/* company infos */}

      <div className="flex flex-col md:flex-row px-4 lg:px-20 xl:px-50 justify-between md:py-4">
        {/* name and logo */}
        <div className="lg:flex gap-3 items-center py-2">
          <Image
            src="/images/websitelogo.png"
            alt="website logo"
            width={100}
            height={100}
            className="w-25 mx-auto lg:mx-0"
          />
          <div>
            <p className="text-center lg:text-start text-lg font-semibold">
              บริษัท โรจน์ วัฒนเทวา จำกัด
            </p>
            <p className="text-center lg:text-start text-xs">
              ROAWATTHANATHEWA CO., LTD
            </p>
          </div>
        </div>

        {/* back to top */}
        <div className="hidden md:flex gap-2 items-center">
          <button
            className="border border-[#007BFF] p-2 rounded-full cursor-pointer"
            onClick={scrollToTop}
          >
            <Image
              src="/images/up.png"
              alt="up arrow"
              width={16}
              height={16}
              className="-translate-y-0.25"
            />
          </button>
          <p>กลับไปด้านบน</p>
        </div>

        {/* horizontal line for mobile*/}
        <div className="block md:hidden my-2 md:my-0 border-3"></div>

        {/* follow us */}
        <div className="flex justify-center align-middle gap-2 items-center">
          <p className="hidden md:block font-semibold">ติดตามเรา</p>
          <Image
            src="/images/line.png"
            alt="line icon"
            width={40}
            height={40}
          />

          <Link href={"https://www.facebook.com/profile.php?id=61585627382541"}>
            <Image
              src="/images/facebook.png"
              alt="facebook icon"
              width={40}
              height={40}
            />
          </Link>
        </div>
      </div>

      {/* horizontal line */}
      <div className="hidden md:block border-3"></div>

      {/* copy rights */}
      <div className="py-2 md:px-50 md:flex md:justify-between">
        <p className="text-center md:text-start text-sm">
          © 2025 ROA | All Rights Reserved
        </p>
        <p className="text-center md:text-start text-sm">
          Legal Info | Cookies Policy
        </p>
      </div>
    </div>
  );
}
