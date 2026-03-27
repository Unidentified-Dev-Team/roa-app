import Image from "next/image";
import { SectionHeaderProps } from "./interface";

export function SectionHeader({
  title,
  description,
  imageUrl,
  imageStyle,
}: SectionHeaderProps) {
  return (
    <div className="relative w-full h-80 overflow-hidden">
      {/* shadow mask */}
      <div className="absolute inset-0 bg-black/25 z-10"></div>

      {/* Background Image */}
      {/* <img
        src={imageUrl}
        className={`w-full min-h-full object-cover ${imageStyle || ""}`}
      /> */}

      <Image
        src={imageUrl}
        alt="course header image"
        height={1500}
        width={1500}
        className={`w-full h-full object-cover ${imageStyle || ""}`}
      />

      {/* Text overlay */}
      <div className="absolute top-30 left-0 w-full p-4 text-white z-20">
        <h1 className="text-3xl text-center font-bold">{title}</h1>
        {description && <p className="text-base text-center">{description}</p>}
      </div>
    </div>
  );
}
