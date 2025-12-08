"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";

type Photo = {
  id: number;
  src: string;
  alt?: string;
};

// ⭐ 1) PHOTOS ARE NOW SORTED BY CATEGORY
const PHOTO_DATA: Record<string, Photo[]> = {
  consultant: [
    {
      id: 1,
      src: "/images/works/workCredits/consultant/consultant1.jpg",
      alt: "Consultant 1",
    },
    {
      id: 2,
      src: "/images/works/workCredits/consultant/consultant2.jpg",
      alt: "Consultant 2",
    },
    {
      id: 3,
      src: "/images/works/workCredits/consultant/consultant3.jpg",
      alt: "Consultant 3",
    },
    {
      id: 4,
      src: "/images/works/workCredits/consultant/consultant4.jpg",
      alt: "Consultant 4",
    },
    {
      id: 5,
      src: "/images/works/workCredits/consultant/consultant5.jpg",
      alt: "Consultant 5",
    },
    {
      id: 6,
      src: "/images/works/workCredits/consultant/consultant6.jpg",
      alt: "Consultant 6",
    },
    {
      id: 7,
      src: "/images/works/workCredits/consultant/consultant7.jpg",
      alt: "Consultant 7",
    },
    {
      id: 8,
      src: "/images/works/workCredits/consultant/consultant8.jpg",
      alt: "Consultant 8",
    },
    {
      id: 9,
      src: "/images/works/workCredits/consultant/consultant9.jpg",
      alt: "Consultant 9",
    },
    {
      id: 10,
      src: "/images/works/workCredits/consultant/consultant10.jpg",
      alt: "Consultant 10",
    },
    {
      id: 11,
      src: "/images/works/workCredits/consultant/consultant11.jpg",
      alt: "Consultant 11",
    },
    {
      id: 12,
      src: "/images/works/workCredits/consultant/consultant12.jpg",
      alt: "Consultant 12",
    },
    {
      id: 13,
      src: "/images/works/workCredits/consultant/consultant13.jpg",
      alt: "Consultant 13",
    },
    {
      id: 14,
      src: "/images/works/workCredits/consultant/consultant14.jpg",
      alt: "Consultant 14",
    },
    {
      id: 15,
      src: "/images/works/workCredits/consultant/consultant15.jpg",
      alt: "Consultant 15",
    },
    {
      id: 16,
      src: "/images/works/workCredits/consultant/consultant16.jpg",
      alt: "Consultant 16",
    },
    {
      id: 17,
      src: "/images/works/workCredits/consultant/consultant17.jpg",
      alt: "Consultant 17",
    },
    {
      id: 18,
      src: "/images/works/workCredits/consultant/consultant18.jpg",
      alt: "Consultant 18",
    },
    {
      id: 19,
      src: "/images/works/workCredits/consultant/consultant19.jpg",
      alt: "Consultant 19",
    },
    {
      id: 20,
      src: "/images/works/workCredits/consultant/consultant20.jpg",
      alt: "Consultant 20",
    },
    {
      id: 21,
      src: "/images/works/workCredits/consultant/consultant21.jpg",
      alt: "Consultant 21",
    },
    {
      id: 22,
      src: "/images/works/workCredits/consultant/consultant22.jpg",
      alt: "Consultant 22",
    },
    {
      id: 23,
      src: "/images/works/workCredits/consultant/consultant23.jpg",
      alt: "Consultant 23",
    },
    {
      id: 24,
      src: "/images/works/workCredits/consultant/consultant24.jpg",
      alt: "Consultant 24",
    },
    {
      id: 25,
      src: "/images/works/workCredits/consultant/consultant25.jpg",
      alt: "Consultant 25",
    },
    {
      id: 26,
      src: "/images/works/workCredits/consultant/consultant26.jpg",
      alt: "Consultant 26",
    },
    {
      id: 27,
      src: "/images/works/workCredits/consultant/consultant27.jpg",
      alt: "Consultant 27",
    },
    {
      id: 28,
      src: "/images/works/workCredits/consultant/consultant28.jpg",
      alt: "Consultant 28",
    },
    {
      id: 29,
      src: "/images/works/workCredits/consultant/consultant29.jpg",
      alt: "Consultant 29",
    },
    {
      id: 30,
      src: "/images/works/workCredits/consultant/consultant30.jpg",
      alt: "Consultant 30",
    },
    {
      id: 31,
      src: "/images/works/workCredits/consultant/consultant31.jpg",
      alt: "Consultant 31",
    },
    {
      id: 32,
      src: "/images/works/workCredits/consultant/consultant32.jpg",
      alt: "Consultant 32",
    },
    {
      id: 33,
      src: "/images/works/workCredits/consultant/consultant33.jpg",
      alt: "Consultant 33",
    },
  ],

  health: [
    {
      id: 34,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink1.jpg",
      alt: "Health 1",
    },
    {
      id: 35,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink2.jpg",
      alt: "Health 2",
    },
    {
      id: 36,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink3.jpg",
      alt: "Health 3",
    },
    {
      id: 37,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink4.jpg",
      alt: "Health 4",
    },
    {
      id: 38,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink5.jpg",
      alt: "Health 5",
    },
    {
      id: 39,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink6.jpg",
      alt: "Health 6",
    },
    {
      id: 40,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink7.jpg",
      alt: "Health 7",
    },
    {
      id: 41,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink8.jpg",
      alt: "Health 8",
    },
    {
      id: 42,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink9.jpg",
      alt: "Health 9",
    },
    {
      id: 43,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink10.jpg",
      alt: "Health 10",
    },
    {
      id: 44,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink11.jpg",
      alt: "Health 11",
    },
    {
      id: 45,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink12.jpg",
      alt: "Health 12",
    },
    {
      id: 46,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink13.jpg",
      alt: "Health 13",
    },
    {
      id: 47,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink14.jpg",
      alt: "Health 14",
    },
    {
      id: 48,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink15.jpg",
      alt: "Health 15",
    },
    {
      id: 49,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink16.jpg",
      alt: "Health 16",
    },
    {
      id: 50,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink17.jpg",
      alt: "Health 17",
    },
    {
      id: 51,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink18.jpg",
      alt: "Health 18",
    },
    {
      id: 52,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink19.jpg",
      alt: "Health 19",
    },
    {
      id: 53,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink20.jpg",
      alt: "Health 20",
    },
    {
      id: 54,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink21.jpg",
      alt: "Health 21",
    },
    {
      id: 55,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink22.jpg",
      alt: "Health 22",
    },
    {
      id: 56,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink23.jpg",
      alt: "Health 23",
    },
    {
      id: 57,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink24.jpg",
      alt: "Health 24",
    },
    {
      id: 58,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink25.jpg",
      alt: "Health 25",
    },
    {
      id: 59,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink26.jpg",
      alt: "Health 26",
    },
    {
      id: 60,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink27.jpg",
      alt: "Health 27",
    },
    {
      id: 61,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink28.jpg",
      alt: "Health 28",
    },
    {
      id: 62,
      src: "/images/works/workCredits/healthdrink/healthdrink/healthdrink29.jpg",
      alt: "Health 29",
    },
  ],

  innovation: [
    {
      id: 63,
      src: "/images/works/workCredits/innovation/innovation/innovation1.jpg",
      alt: "Innovation 1",
    },
    {
      id: 64,
      src: "/images/works/workCredits/innovation/innovation/innovation2.jpg",
      alt: "Innovation 2",
    },
    {
      id: 65,
      src: "/images/works/workCredits/innovation/innovation/innovation3.jpg",
      alt: "Innovation 3",
    },
    {
      id: 66,
      src: "/images/works/workCredits/innovation/innovation/innovation4.jpg",
      alt: "Innovation 4",
    },
    {
      id: 67,
      src: "/images/works/workCredits/innovation/innovation/innovation5.jpg",
      alt: "Innovation 5",
    },
    {
      id: 68,
      src: "/images/works/workCredits/innovation/innovation/innovation6.jpg",
      alt: "Innovation 6",
    },
    {
      id: 69,
      src: "/images/works/workCredits/innovation/innovation/innovation7.png",
      alt: "Innovation 7",
    },
  ],

  organizer: [
    {
      id: 70,
      src: "/images/works/workCredits/exhibition/exhibition1.jpg",
      alt: "Exhibition 1",
    },
    {
      id: 71,
      src: "/images/works/workCredits/exhibition/exhibition2.jpg",
      alt: "Exhibition 2",
    },
    {
      id: 72,
      src: "/images/works/workCredits/exhibition/exhibition3.jpg",
      alt: "Exhibition 3",
    },
    {
      id: 73,
      src: "/images/works/workCredits/exhibition/exhibition4.jpg",
      alt: "Exhibition 4",
    },
    {
      id: 74,
      src: "/images/works/workCredits/exhibition/exhibition5.jpg",
      alt: "Exhibition 5",
    },
    {
      id: 75,
      src: "/images/works/workCredits/exhibition/exhibition6.jpg",
      alt: "Exhibition 6",
    },
    {
      id: 76,
      src: "/images/works/workCredits/exhibition/exhibition7.jpg",
      alt: "Exhibition 7",
    },
    {
      id: 77,
      src: "/images/works/workCredits/exhibition/exhibition8.jpg",
      alt: "Exhibition 8",
    },
    {
      id: 78,
      src: "/images/works/workCredits/exhibition/exhibition9.jpg",
      alt: "Exhibition 9",
    },
    {
      id: 79,
      src: "/images/works/workCredits/exhibition/exhibition10.jpg",
      alt: "Exhibition 10",
    },
    {
      id: 80,
      src: "/images/works/workCredits/exhibition/exhibition11.jpg",
      alt: "Exhibition 11",
    },
    {
      id: 81,
      src: "/images/works/workCredits/exhibition/exhibition12.jpg",
      alt: "Exhibition 12",
    },
    {
      id: 82,
      src: "/images/works/workCredits/exhibition/exhibition13.jpg",
      alt: "Exhibition 13",
    },
    {
      id: 83,
      src: "/images/works/workCredits/exhibition/exhibition14.jpg",
      alt: "Exhibition 14",
    },
    {
      id: 84,
      src: "/images/works/workCredits/exhibition/exhibition15.jpg",
      alt: "Exhibition 15",
    },
    {
      id: 85,
      src: "/images/works/workCredits/exhibition/exhibition16.jpg",
      alt: "Exhibition 16",
    },
    {
      id: 86,
      src: "/images/works/workCredits/exhibition/exhibition17.jpg",
      alt: "Exhibition 17",
    },
    {
      id: 87,
      src: "/images/works/workCredits/exhibition/exhibition18.jpg",
      alt: "Exhibition 18",
    },
    {
      id: 88,
      src: "/images/works/workCredits/exhibition/exhibition19.jpg",
      alt: "Exhibition 19",
    },
    {
      id: 89,
      src: "/images/works/workCredits/exhibition/exhibition20.jpg",
      alt: "Exhibition 20",
    },
    {
      id: 90,
      src: "/images/works/workCredits/exhibition/exhibition21.jpg",
      alt: "Exhibition 21",
    },
    {
      id: 91,
      src: "/images/works/workCredits/exhibition/exhibition22.jpg",
      alt: "Exhibition 22",
    },
    {
      id: 92,
      src: "/images/works/workCredits/exhibition/exhibition23.jpg",
      alt: "Exhibition 23",
    },
    {
      id: 93,
      src: "/images/works/workCredits/exhibition/exhibition24.jpg",
      alt: "Exhibition 24",
    },
    {
      id: 94,
      src: "/images/works/workCredits/exhibition/exhibition25.jpg",
      alt: "Exhibition 25",
    },
    {
      id: 95,
      src: "/images/works/workCredits/exhibition/exhibition26.jpg",
      alt: "Exhibition 26",
    },
    {
      id: 96,
      src: "/images/works/workCredits/exhibition/exhibition27.jpg",
      alt: "Exhibition 27",
    },
    {
      id: 97,
      src: "/images/works/workCredits/exhibition/exhibition28.jpg",
      alt: "Exhibition 28",
    },
    {
      id: 98,
      src: "/images/works/workCredits/exhibition/exhibition29.jpg",
      alt: "Exhibition 29",
    },
    {
      id: 99,
      src: "/images/works/workCredits/exhibition/exhibition30.jpg",
      alt: "Exhibition 30",
    },
    {
      id: 100,
      src: "/images/works/workCredits/exhibition/exhibition31.jpg",
      alt: "Exhibition 31",
    },
    {
      id: 101,
      src: "/images/works/workCredits/exhibition/exhibition32.jpg",
      alt: "Exhibition 32",
    },
  ],
  construction: [],
};

export default function WorkCreditsPage() {
  const [active, setActive] = useState<Photo | null>(null);
  const [category, setCategory] = useState<string>("");
  const [photoData, setPhotoData] = useState<Photo[]>();

  useEffect(() => {
    const searchParams = useSearchParams();
    const sec = searchParams.get("sec");
    if (sec) {
      setCategory(sec);
    } else {
      setCategory("consultant");
    }
  }, []);

  useEffect(() => {
    setPhotoData(PHOTO_DATA[category]);
  }, [category]);

  return (
    <main className="w-full font-sans text-gray-800 bg-gradient-to-b from-white via-[#007BFF]/15 to-white">
      {/* TITLE */}
      <div className="flex justify-center items-center mt-16 mb-4">
        <div className="w-[60px] border-t-2 border-black/50"></div>
        <p className="mx-3 text-3xl font-bold">พื้นที่แห่งผลงาน</p>
        <div className="w-[60px] border-t-2 border-black/50"></div>
      </div>

      <div className="flex justify-center mb-6">
        <p className="text-sm text-gray-600 text-center">
          ผลงานจากแรงมุ่งมั่นที่เราตั้งใจทำมาโดยตลอดการเดินทาง
          <br />
          จะถูกบันทึกเป็นความทรงจำและเป็นหนึ่งเดียวกันกับเรา
        </p>
      </div>

      {/* CATEGORY BUTTONS */}
      {/* <div className="grid grid-cols-3 place-content-evenly px-110 2xl:px-150 justify-around gap-3 mb-8"> */}
      <div className="flex justify-center flex-wrap gap-4 mb-8 px-150">
        {[
          { label: "Consultant", value: "consultant" },
          { label: "Health Drink", value: "health" },
          { label: "Innovation Check up", value: "innovation" },
          { label: "Organizer", value: "organizer" },
          { label: "Construction", value: "construction" },
        ].map((item) => (
          <button
            key={item.value}
            onClick={() => setCategory(item.value as any)}
            className={`w-[200px] px-4 py-2 rounded-full border text-sm shadow-sm transition
                        ${
                          category === item.value
                            ? "bg-blue-600 text-white border-blue-600"
                            : "bg-white text-gray-700 border-gray-300 hover:shadow-md"
                        }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* CATEGORY TITLE */}
      <div className="flex items-center justify-between mt-4 mb-6 px-2 mx-50 border-b">
        <div>
          <h3 className="text-lg font-semibold">
            {category === "innovation" && "Innovation Check up"}
            {category === "consultant" && "Consultant"}
            {category === "health" && "Health Drink"}
            {category === "organizer" && "Organizer"}
            {category === "construction" && "Construction"}
          </h3>

          <p className="text-xs text-gray-500">แสดงตามหมวดหมู่</p>
        </div>
        <div className="text-sm text-gray-600">
          ทั้งหมด ({photoData && photoData.length}) รูปภาพ
        </div>
      </div>

      {/* GRID */}
      <section className="grid grid-cols-2 gap-4 place-items-center px-60 2xl:px-70 mb-20">
        {photoData &&
          photoData.map((p) => (
            <article
              key={p.id}
              className="relative h-[250px] w-[450px] 2xl:h-[450px] 2xl:w-[650px] rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition"
              onClick={() => setActive(p)}
            >
              <Image
                src={p.src}
                alt={p.alt ?? ""}
                fill
                className="object-cover h-[250px] w-[450px] 2xl:h-[450px] 2xl:w-[650px] rounded-2xl"
              />
            </article>
          ))}
      </section>

      {/* LIGHTBOX MODAL */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-w-4xl w-full mx-4 rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="close"
              onClick={() => setActive(null)}
              className="absolute top-3 right-3 z-50 bg-white/90 rounded-full p-2 shadow-md"
            >
              ✕
            </button>

            <div className="w-full aspect-[16/9] relative bg-black">
              <Image
                src={active.src}
                alt={active.alt ?? ""}
                fill
                className="object-contain"
              />
            </div>

            <div className="p-4 bg-white">
              <p className="text-sm text-gray-700">{active.alt}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
