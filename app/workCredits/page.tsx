"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Photo = {
    id: number;
    src: string;
    alt?: string;
};

const PHOTOS: Photo[] = [
    { id: 1, src: "/images/works/workCredits/credit6.jpg", alt: "ภาพ 1" },
    { id: 2, src: "/images/works/workCredits/credit4.jpg", alt: "ภาพ 2" },
    { id: 3, src: "/images/works/workCredits/credit5.jpg", alt: "ภาพ 3" },
    { id: 4, src: "/images/works/workCredits/credit2.jpg", alt: "ภาพ 4" },
    { id: 5, src: "/images/works/workCredits/credit2.jpg", alt: "ภาพ 5" },
    { id: 6, src: "/images/works/workCredits/credit1.jpg", alt: "ภาพ 6" },
];

export default function WorkCreditsPage() {
    const [active, setActive] = useState<Photo | null>(null);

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
                    simply dummy text of the printing and typesetting industry.
                    <br />
                    Lorem Ipsum has been the industry's standard dummy text ever
                </p>
            </div>

            {/* CATEGORY BUTTONS */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
                {[
                    { label: "Consultant", link: "/ourworld/consultant" },
                    { label: "Health Drink", link: "/ourworld/healthanddrink" },
                    { label: "Innovation Check up", link: "/ourworld/innovation" },
                    { label: "ORGANIZER", link: "/ourworld/organizer" },
                    { label: "CONSTRUCTION", link: "/ourworld/construction" },
                ].map((item) => (
                    <Link
                        key={item.label}
                        href={item.link}
                        className="px-4 py-2 rounded-full border border-gray-300 text-sm bg-white shadow-sm hover:shadow-md transition"
                    >
                        {item.label}
                    </Link>
                ))}
            </div>

            {/* HEADER ABOVE GRID */}
            <div className="flex items-center justify-between mt-4 mb-6 px-2 md:px-0 max-w-4xl mx-auto">
                <div>
                    <h3 className="text-lg font-semibold">Innovation Check up</h3>
                    <p className="text-xs text-gray-500">นวัตกรรม/เทคโนโลยี/บริการ</p>
                </div>
                <div className="text-sm text-gray-600">
                    ทั้งหมด ({PHOTOS.length}) รูปภาพ
                </div>
            </div>

            {/* GRID 2×3 (CENTERED) */}
            <section className="grid grid-cols-2 gap-4 place-items-center mx-auto max-w-4xl mb-20">
                {PHOTOS.map((p) => (
                    <article
                        key={p.id}
                        className="relative w-[220px] h-[160px] md:w-[400px] md:h-[250px] rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition"
                        onClick={() => setActive(p)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => (e.key === "Enter" ? setActive(p) : null)}
                    >
                        <Image
                            src={p.src}
                            alt={p.alt ?? `photo-${p.id}`}
                            fill
                            className="object-cover"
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
