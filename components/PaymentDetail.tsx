import Image from "next/image";

export interface PaymentList {
  type: string;
  amount: number;
  description: string;
}

interface props {
  paymentList: PaymentList[];
}

const paymentImages: string[] = [
  "/images/paymentlogos/Visa.png",
  "/images/paymentlogos/Mastercard.png",
  "/images/paymentlogos/Thai_QR_Logo.png",
];
const paymentEnv = process.env.PAYMENT_ENV ?? "live";
const merchantKey = process.env.NEXT_PUBLIC_MERCHANT_KEY ?? "";

export default function PaymentDetail({ paymentList }: props) {
  const totalPrice = paymentList.reduce(
    (accumulator, { amount }) => accumulator + amount,
    0,
  );
  return (
    <div className="md:w-[40%] bg-white">
      <h3 className="text-xl font-semibold ml-6 my-4">รายการชำระเงิน</h3>
      {/* Horizontal Line */}
      <div className="w-full h-px bg-black"></div>
      {/* Payment details */}
      <div className="px-6 py-8">
        {/* Header */}
        <div className="flex justify-between">
          <p className="font-light">ชื่อรายการ ({paymentList.length})</p>
          <p className="font-light">ราคา (บาท)</p>
        </div>
        {/* Horizontal Line */}
        <div className="w-full h-px bg-black"></div>
        {/* List container */}
        <div className="mt-4 mb-6">
          {paymentList.length > 0 ? (
            paymentList.map(({ description, amount }, index) => (
              <div key={index} className="flex justify-between">
                <p>{description}</p>
                <p>{amount.toLocaleString()}</p>
              </div>
            ))
          ) : (
            <p className="text-center">ไม่มีรายการ</p>
          )}
        </div>
        {/* Horizontal Line */}
        <div className="w-full h-px bg-black"></div>
        {/* Total price */}
        <div className="flex justify-between py-2 px-3 rounded-xl border bg-[#B3D7BA] my-3">
          <p className="font-semibold">รวมทั้งหมด</p>
          <p className="font-semibold">฿{totalPrice.toLocaleString()}</p>
        </div>
        <p>
          *เมื่อชำระเงินแล้วกรุณาส่งหลักฐานการโอนได้
          <span className="text-[#2088FF] underline">
            <a href={"https://www.facebook.com/derek.cough"}>ที่นี่</a>
          </span>
          *
        </p>
        {/* Pay button */}
        <div className="flex justify-center">
          {paymentList.reduce(
            (accumulator, { amount }) => accumulator + amount,
            0,
          ) < 25 ? (
            <div className="flex bg-gray-500 border border-[#FFFFFF] items-center justify-center rounded-full w-100 py-2 text-lg border gap-2 cursor-not-allowed my-3">
              <p className="text-white text-center">
                โปรดระบบุรายการชำระเงิน
                <br className="block sm:hidden" />
                ก่อนชำระเงิน
              </p>
            </div>
          ) : (
            <a
              className="flex bg-[#00896E] border border-[#FFFFFF] items-center justify-center rounded-full w-50 py-2 text-lg border gap-2 cursor-pointer my-3"
              href={`https://api.elementpay.io/merchant/light/#!/?key=${merchantKey}&amount=${totalPrice}&env=${paymentEnv}&successUrl=http://roa.co.th/payment/complete`}
              target="_blank"
            >
              <div className="rounded-full p-1.5 bg-white">
                <Image
                  src={"/images/paymentmethod.png"}
                  alt="payment section logo"
                  width={20}
                  height={20}
                  className="object-contain"
                />
              </div>
              <p className="text-white">ดำเนินการชำระเงิน</p>
            </a>
          )}
        </div>
        <p className="text-center mt-3">การชำระเงินที่ปลอดภัย</p>
        {/* Accepted payment methods */}
        <div className="flex flex-col  justify-center items-center gap-4">
          <div className="flex flex-wrap justify-between items-center py-2 gap-2">
            {paymentImages.map((imageSrc, index) => (
              <Image
                key={index}
                src={imageSrc}
                alt={"payment logo"}
                height={60}
                width={80}
                className="object-contain size-10 xl:size-14"
              />
            ))}
          </div>
          <p>และอีก 6 ช่องทาง</p>
        </div>
      </div>
    </div>
  );
}
