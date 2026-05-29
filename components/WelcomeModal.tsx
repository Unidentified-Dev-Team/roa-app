"use client";
import Image from "next/image";
import CloseIcon from "@mui/icons-material/Close";
import { useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

interface props {
  showModal: boolean;
}

export function WelcomeModal({ showModal }: props) {
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const params = useParams<{ locale: string }>();

  function handleClose() {
    if (inputRef.current?.checked) {
      document.cookie = "hideWelcomeModal=true; path=/; max-age=31536000";
    }
    setIsVisible(false);
  }

  return (
    // background
    showModal &&
    isVisible && (
      <div className="fixed w-screen h-screen z-75 bg-[#000000]/20 flex flex-col justify-center items-center">
        {/* image container */}
        <div className="relative mx-4 bg-white rounded-4xl overflow-hidden border-4 border-[#A9A9A9]">
          <div
            className="absolute rounded-full p-1 border-2 border-[#007BFF] right-5 top-5 bg-white cursor-pointer"
            onClick={handleClose}
          >
            <CloseIcon className="" />
          </div>
          <Link
            href={`/${params.locale}/payment`}
            onClick={() => setIsVisible(false)}
          >
            <Image
              src={"/images/popupimage.png"}
              width={700}
              height={700}
              alt="payment popup image"
            />
          </Link>
          {/* don't show again */}
          <div className="flex flex-row-reverse gap-2 items-center py-3 px-7">
            <input type="checkbox" className="w-5 h-5" ref={inputRef} />
            <p>ไม่ต้องแสดงอีก</p>
          </div>
        </div>
      </div>
    )
  );
}
