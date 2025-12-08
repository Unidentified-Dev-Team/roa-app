"use client";

export function InfoFooter() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  return (
    <div>
      {/* infos */}
      <div className="flex px-50 justify-between py-4 border-t">
        {/* name and logo */}
        <div>
          <p className="text-lg font-semibold">บริษัท โรจน์ วัฒนเทวา จำกัด</p>
          <p className="text-xs">ROAWATTHANATHEWA CO., LTD</p>
        </div>

        {/* back to top */}
        <div className="flex gap-2 items-center">
          <button
            className="border border-[#007BFF] p-2 rounded-full cursor-pointer"
            onClick={scrollToTop}
          >
            <img src={"/images/up.png"} className="size-4 -translate-y-0.25 " />
          </button>
          <p>กลับไปด้านบน</p>
        </div>

        {/* follow us */}
        <div className="flex align-middle gap-2 items-center">
          <p className="block font-semibold">ติดตามเรา</p>
          <img src={"/images/line.png"} className="size-10" />
          <img src={"/images/facebook.png"} className="size-10" />
        </div>
      </div>

      {/* horizontal line */}
      <div className="border-3"></div>

      {/* copy rights */}
      <div className="flex py-2 px-50 justify-between">
        <p className="text-sm">© 2025 ROA | All Rights Reserved</p>
        <p className="text-sm">Legal Info | Cookies Policy</p>
      </div>
    </div>
  );
}
