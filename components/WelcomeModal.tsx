"use client";
import Image from "next/image";
import CloseIcon from "@mui/icons-material/Close";
import { useRef, useState } from "react";

interface props {
  showModal: boolean;
  onChecked?: (checked: boolean) => void;
}

export function WelcomeModal({ showModal, onChecked }: props) {
  const ref = useRef<HTMLDivElement>(null);
  const [isChecked, setChecked] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);
  
  function handleClose() {
    if (inputRef.current?.checked) {
      document.cookie = "hideWelcomeModal=true; path=/; max-age=31536000";
    }
    ref.current?.remove();
  }

  return (
    // background
    showModal && (
      <div
        className="fixed w-screen h-screen z-75 bg-[#000000]/20 flex flex-col justify-center items-center"
        ref={ref}
      >
        {/* image container */}
        <div className="relative bg-white rounded-4xl overflow-hidden border-4 border-[#A9A9A9]">
          <div
            className="absolute rounded-full p-1 border-2 border-[#007BFF] right-5 top-5 bg-white cursor-pointer"
            onClick={handleClose}
          >
            <CloseIcon className="" />
          </div>
          <div>
            <Image
              src={"/images/popupimage.png"}
              width={700}
              height={700}
              alt="payment popup image"
            />
          </div>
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
