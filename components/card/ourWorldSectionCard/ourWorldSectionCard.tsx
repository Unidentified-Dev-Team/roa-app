import { OurWorldSectionCardProps } from "./interface";
import Image from "next/image";
export function OurWorldSectionCard({
  title,
  description,
  children,
}: OurWorldSectionCardProps) {
  return (
    <div
      className="
        w-full
        overflow-hidden 
        flex-shrink-0 
        relative 
        cursor-pointer 
        group
        h-full
      "
    >
      {children}

      {/* shadow mask */}
      <div
        className={`
          w-full h-full absolute top-0 left-0 
          bg-black opacity-20 
          transition-transform duration-500 ease-in-out
          group-hover:translate-y-full
          rounded-xl
        `}
        // className={`
        //   w-full h-full absolute top-0 left-0
        //   bg-black opacity-20
        //   transition-transform duration-500 ease-in-out
        //   ${isSelected ? "translate-y-full" : "group-hover:translate-y-full"}
        // `}
      ></div>

      <p className="z-10 absolute bottom-6 left-1 text-white text-2xl font-semibold">
        {title}
      </p>
      <p className="z-10 absolute bottom-1 left-1 text-white">{description}</p>
      <button className="absolute z-10 top-3 right-3 bg-white border border-[#007BFF] p-2 rounded-full cursor-pointer">
        <Image
          src="/images/next.png"
          alt="next icon"
          width={16}
          height={16}
          className="translate-x-0.5"
        />
      </button>
    </div>
  );
}
