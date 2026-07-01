"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { submitPartnerForm } from "@/app/[locale]/becomepartner/actions";

const PROVINCES = [
  "กรุงเทพมหานคร",
  "กระบี่",
  "กาญจนบุรี",
  "กาฬสินธุ์",
  "กำแพงเพชร",
  "ขอนแก่น",
  "จันทบุรี",
  "ฉะเชิงเทรา",
  "ชลบุรี",
  "ชัยนาท",
  "ชัยภูมิ",
  "ชุมพร",
  "เชียงราย",
  "เชียงใหม่",
  "ตรัง",
  "ตราด",
  "ตาก",
  "นครนายก",
  "นครปฐม",
  "นครพนม",
  "นครราชสีมา",
  "นครศรีธรรมราช",
  "นครสวรรค์",
  "นนทบุรี",
  "นราธิวาส",
  "น่าน",
  "บึงกาฬ",
  "บุรีรัมย์",
  "ปทุมธานี",
  "ประจวบคีรีขันธ์",
  "ปราจีนบุรี",
  "ปัตตานี",
  "พระนครศรีอยุธยา",
  "พะเยา",
  "พังงา",
  "พัทลุง",
  "พิจิตร",
  "พิษณุโลก",
  "เพชรบุรี",
  "เพชรบูรณ์",
  "แพร่",
  "ภูเก็ต",
  "มหาสารคาม",
  "มุกดาหาร",
  "แม่ฮ่องสอน",
  "ยโสธร",
  "ยะลา",
  "ร้อยเอ็ด",
  "ระนอง",
  "ระยอง",
  "ราชบุรี",
  "ลพบุรี",
  "ลำปาง",
  "ลำพูน",
  "เลย",
  "ศรีสะเกษ",
  "สกลนคร",
  "สงขลา",
  "สตูล",
  "สมุทรปราการ",
  "สมุทรสงคราม",
  "สมุทรสาคร",
  "สระแก้ว",
  "สระบุรี",
  "สิงห์บุรี",
  "สุโขทัย",
  "สุพรรณบุรี",
  "สุราษฎร์ธานี",
  "สุรินทร์",
  "หนองคาย",
  "หนองบัวลำภู",
  "อ่างทอง",
  "อำนาจเจริญ",
  "อุดรธานี",
  "อุตรดิตถ์",
  "อุทัยธานี",
  "อุบลราชธานี",
];

export function BecomePartnerForm() {
  const { t } = useTranslation("becomepartner");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="bg-white p-6 md:p-10 rounded-xl shadow-md border border-gray-100 flex-1 mx-auto">
      <p className="font-bold text-2xl text-gray-800">ส่งอีเมลถึงเรา</p>
      <p className="text-gray-500 mt-1">เราจะทำการตอบกลับคุณโดยเร็วที่สุด</p>

      {/* Divider */}
      <div className="w-full h-px bg-gray-300 my-6"></div>

      <form
        className="flex flex-col gap-5 text-gray-700"
        action={submitPartnerForm}
      >
        {/* Position Selector */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-lg">
            เลือกตำแหน่งพันธมิตร<span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              className="border border-gray-300 rounded-xl w-full h-12 px-4 pr-10 appearance-none bg-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              name="position"
              defaultValue=""
              required
            >
              <option value="" disabled hidden>
                เลือกตำแหน่งของคุณที่สนใจ
              </option>
              <option value="ผู้สอบบัญชี">ผู้สอบบัญชี</option>
              <option value="ผู้ทำบัญชี">ผู้ทำบัญชี</option>
              <option value="ผู้จำหน่าย">ผู้จำหน่าย</option>
            </select>
            <ArrowDropDownIcon
              fontSize="large"
              className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500"
            />
          </div>
        </div>

        {/* Name Input */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-lg">
            ชื่อ-นามสกุล<span className="text-red-500">*</span>
          </label>
          <input
            className="border border-gray-300 rounded-xl w-full h-12 px-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
            placeholder="กรอกชื่อ-นามสกุลของคุณ"
            name="name"
            type="text"
            required
          />
        </div>

        {/* Phone Input */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-lg">
            เบอร์ติดต่อ<span className="text-red-500">*</span>
          </label>
          <input
            className="border border-gray-300 rounded-xl w-full h-12 px-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
            placeholder="กรอกเบอร์โทรศัพท์ติดต่อ"
            name="phone"
            type="tel"
            required
          />
        </div>

        {/* Email Input */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-lg">
            อีเมล์<span className="text-red-500">*</span>
          </label>
          <input
            className="border border-gray-300 rounded-xl w-full h-12 px-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
            placeholder="กรอกที่อยู่อีเมล์ของคุณ"
            name="email"
            type="email"
            required
          />
        </div>

        {/* Province Input */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-lg">
            จังหวัดที่อยู่<span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              className="border border-gray-300 rounded-xl w-full h-12 px-4 pr-10 appearance-none bg-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              name="province"
              defaultValue=""
              required
            >
              <option value="" disabled hidden>
                เลือกจังหวัดที่อยู่ของคุณ
              </option>
              {PROVINCES.map((province) => (
                <option key={province} value={province}>
                  {province}
                </option>
              ))}
            </select>
            <ArrowDropDownIcon
              fontSize="large"
              className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="border-2 border-white bg-[#007BFF] text-white rounded-full h-12 px-8 mx-auto mt-4 cursor-pointer font-bold transition-all shadow-md hover:shadow-lg active:scale-95"
        >
          ส่งข้อมูล
        </button>
        {/* <button
          type="submit"
          disabled
          className="border-2 border-white bg-gray-300 text-white rounded-full h-12 px-8 mx-auto mt-4 cursor-not-allowed font-bold shadow-md"
        >
          กำลังปรับปรุง
        </button> */}
      </form>
    </div>
  );
}
