"use client";

export function InfoFooter() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  return (
    <div>
      {/* infos */}
      <div className="flex flex-col md:flex-row md:px-50 justify-between md:py-4 md:border-t">
        {/* name and logo */}
        <div className="flex gap-3 items-center">
          <img src={"/images/websitelogo.png"} className="w-25" />
          <div>
            <p className="text-center md:text-start text-lg font-semibold">
              บริษัท โรจน์ วัฒนเทวา จำกัด
            </p>
            <p className="text-center md:text-start text-xs">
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
            <img src={"/images/up.png"} className="size-4 -translate-y-0.25 " />
          </button>
          <p>กลับไปด้านบน</p>
        </div>

        {/* horizontal line for mobile*/}
        <div className="block md:hidden my-2 md:my-0 border-3"></div>

        {/* follow us */}
        <div className="flex justify-center align-middle gap-2 items-center">
          <p className="hidden md:block font-semibold">ติดตามเรา</p>
          <img src={"/images/line.png"} className="size-10" />
          <img src={"/images/facebook.png"} className="size-10" />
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
