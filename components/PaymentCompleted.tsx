"use client";

import Link from "next/link";

export default function PaymentCompleted() {
    
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 px-4">

            {/* Card */}
            <div className="bg-white/100 backdrop-blur-md border border-white/40 shadow-xl rounded-3xl p-8 w-full max-w-md text-center transition-all duration-300 hover:scale-[1.02]">

                {/* Icon */}
                <div className="flex justify-center mb-4">
                    <video
                        src="/images/building.mp4"
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-45 h-45 object-contain"
                    />
                </div>

                {/* Title */}
                <h1 className="text-2xl font-bold text-green-600 mb-2">
                    ชำระเงินสำเร็จแล้ว
                </h1>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                    ขอบคุณสำหรับการใช้บริการของเรา <br />
                    ทีมงานจะดำเนินการให้เรียบร้อยในเร็วๆ นี้
                </p>

                {/* Button */}
                <Link
                    href="/"
                    className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg"
                >
                    กลับสู่เว็บไซต์
                </Link>

                {/* Optional small link */}
                <div className="mt-3">
                    <Link
                        href="/contact/contact"
                        className="text-xs text-blue-500 hover:underline"
                    >
                        ติดต่อสอบถามเพิ่มเติม
                    </Link>
                </div>
            </div>
        </div>
    );
}