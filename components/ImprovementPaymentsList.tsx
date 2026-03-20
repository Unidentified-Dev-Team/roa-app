import Image from "next/image";

const paymentImages: string[] = [
  "/images/paymentlogos/Visa.png",
  "/images/paymentlogos/Mastercard.png",
  "/images/paymentlogos/American-Express.png",
  "/images/paymentlogos/Alipay.png",
  "/images/paymentlogos/Alipay+.png",
  "/images/paymentlogos/truemoney-wallet.png",
  "/images/paymentlogos/LINE_Pay.png",
  "/images/paymentlogos/UnionPay.png",
  "/images/paymentlogos/Thai_QR_Logo.png",
];

export function ImprovementPaymentsList() {
  return (
    <div>
      {/* header */}
      <div className="flex items-center gap-3">
        <div className="rounded-full border-2 p-2">
          <Image
            src={"/images/paymentmethod.png"}
            alt="payment section logo"
            width={30}
            height={30}
            className="object-contain"
          />
        </div>
        <p className="font-bold text-xl">การชำระเงินที่รองรับ</p>
      </div>
      {/* content */}
      <div className="flex flex-wrap justify-center gap-y-3 gap-x-6 md:gap-x-8 2xl:gap-x-20 md:px-20 2xl:px-70">
        {paymentImages.map((imageSrc, index) => (
          <Image
            key={index}
            src={imageSrc}
            alt="payment section logo"
            width={90}
            height={90}
            className="object-contain "
          />
        ))}
      </div>
    </div>
  );
}
