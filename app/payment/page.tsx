"use client";
import CustomPaymentInputForm from "@/components/CustomPaymentInputForm";
import PaymentDetail, { PaymentList } from "@/components/PaymentDetail";
import { useState } from "react";

export default function PaymentPage() {
  const [paymentList, setPaymentList] = useState<PaymentList[]>([]);
  return (
    <div className="bg-gradient-to-b from-white via-[#007BFF]/15 to-white px-4 lg:px-20 xl:px-50 mb-18">
      {/* Header */}
      <div className="flex justify-center items-center mb-4 mt-18">
        <div className="w-[60px] border-t-2 border-black/50"></div>
        <h1 className="text-center mx-1 md:mx-3 text-3xl font-bold">
          การชำระเงิน
        </h1>
        <div className="w-[60px] border-t-2 border-black/50"></div>
      </div>
      {/* Description */}
      <div className="flex justify-center mb-6">
        <p className="font-semibold text-gray-600 text-center">
          ระบบการชำระเงินของเราที่มีหลากหลายช่องทางและเชื่อถือได้รองรับตั้งแต่
          <br className="hidden md:block" />
          บัตรเดบิต, เครดิตไปจนถึง Thai QR Payment และอีกมากมายให้เลือกชำระ{" "}
        </p>
      </div>
      {/* Payment Container */}
      <div className="flex flex-col md:flex-row gap-4  xl:px-10 2xl:px-50">
        <CustomPaymentInputForm
          onFormSumbit={(formData) => {
            setPaymentList((prevList) => [...prevList, formData]);
          }}
        />
        <PaymentDetail paymentList={paymentList} />
      </div>
    </div>
  );
}
