import Image from "next/image";

interface props {
  price: number;
}

const paymentEnv = process.env.PAYMENT_ENV ?? "live";
export function BuyCourseButton({ price }: props) {
  const amount: string = price.toFixed(2);
  return (
    <a
      className=" flex bg-[#00896E] border border-[#FFFFFF] items-center mt-6 justify-center rounded-full w-50 mx-auto py-2 px-2 text-lg border gap-2"
      href={`https://api.elementpay.io/merchant/light/#!/?amount=${amount}&key=${process.env.NEXT_PUBLIC_MERCHANT_KEY}&env=${paymentEnv}`}
      target="_blank"
    >
      <div className="rounded-full p-1.5 bg-white">
        <Image
          src={"/images/paymentmethod.png"}
          alt="payment section logo"
          width={30}
          height={30}
          className="object-contain"
        />
      </div>
      <p className="text-white">จองและชำระเงิน</p>
    </a>
  );
}
