import Image from "next/image";
export function CustomersFooter() {
  const imagePath = [
    {
      path: "/images/logos/bitkublogo.jpg",
    },
    {
      path: "/images/logos/3bbais.jpg",
    },
    {
      path: "/images/logos/suzukilogo.png",
    },
    {
      path: "/images/logos/aomsin.jpg",
    },
    {
      path: "/images/logos/okamoto.png",
    },
    {
      path: "/images/logos/scb.png",
    },
    {
      path: "/images/logos/payathaihospital.jpg",
    },
    {
      path: "/images/logos/redcross.jpg",
    },
    {
      path: "/images/logos/ctc.jpg",
    },
    {
      path: "/images/logos/dhipaya.jpg",
    },
    {
      path: "/images/logos/dsi.jpg",
    },
    {
      path: "/images/logos/femaleyachon.jpg",
    },
    {
      path: "/images/logos/freeprotect.png",
    },
    {
      path: "/images/logos/jas.png",
    },
    {
      path: "/images/logos/kcproperty.png",
    },
    {
      path: "/images/logos/laservision.png",
    },
    {
      path: "/images/logos/loxley.jpg",
    },
    {
      path: "/images/logos/mitrphol.png",
    },
    {
      path: "/images/logos/naresuanuniversity.png",
    },
    {
      path: "/images/logos/premuimasset.jpg",
    },
    {
      path: "/images/logos/rajamongkolchonburi.jpg",
    },
    {
      path: "/images/logos/samitivej.png",
    },
    {
      path: "/images/logos/sattahiptech.jpg",
    },
    {
      path: "/images/logos/technochonburi.jpg",
    },
    {
      path: "/images/logos/yanmar.jpg",
    },
    {
      path: "/images/logos/zeason.png",
    },
  ];
  return (
    <div className="hidden md:block">
      {/* header text */}
      <div>
        <p className="text-2xl px-50 py-2 bg-[#E6F2FF] font-semibold">
          ผู้ร่วมสร้างคุณค่า
        </p>
      </div>

      {/* sliders */}
      <div className="overflow-clip">
        <div className="flex py-4  gap-20 marquee-track max-w-max items-center">
          {imagePath.concat(imagePath).map(({ path }, index: number) => (
            <Image
              key={index}
              src={path}
              alt="image"
              width={88}
              height={88}
              className="h-22 object-contain"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
