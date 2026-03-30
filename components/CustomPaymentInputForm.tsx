import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { PaymentList } from "./PaymentDetail";
import React from "react";

interface props {
  onFormSumbit: (values: PaymentList) => void;
}

export default function CustomPaymentInputForm({ onFormSumbit }: props) {
  function handleFormSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const type = formData.get("type");
    const description = formData.get("description");
    const amount = formData.get("amount");
    // check if description isn't valid
    if (description === "" || typeof description != "string") {
      return alert("โปรดระบุรายละเอียดที่ต้องการชำระ");
    }
    // check if amount isn't valid
    if (amount == null || typeof amount != "string" || Number(amount) < 25) {
      return alert("จำนวนที่ต้องชำระต้องไม่ต่ำกว่า 25 บาท");
    }
    const data: PaymentList = {
      type: type as string,
      description: description as string,
      amount: Number(amount) as number,
    };
    onFormSumbit(data);
    event.target.reset();
  }

  return (
    <div className="md:w-[60%] bg-white rounded-lg">
      <h3 className="text-xl font-semibold ml-6 my-4">ข้อมูลการชำระเงิน</h3>
      {/* Horizontal Line */}
      <div className="w-full h-px bg-black"></div>
      {/* Options container */}
      <div className="px-6 md:px-20 lg:px-36 py-16 font-semibold">
        {/* payment details */}
        <form
          className="gap-3 flex flex-col"
          onSubmit={(event) => handleFormSubmit(event)}
        >
          <label className="text-lg">ประเภทการชำระเงิน</label>
          <div className="relative">
            <select
              className="border border-black rounded-xl w-full h-10 px-4 pr-10 appearance-none"
              name="type"
            >
              <option>ค่าสินค้าและอื่นๆ</option>
              <option>ค่าบริการที่ปรึกษา</option>
              <option>ค่าคอร์สเรียน</option>
              <option>ค่าบริการด้านบัญชีและการเงินรายเดือน</option>
              <option>ค่าดำเนินการด้านเอกสารต่างๆ</option>
              <option>อื่นๆ</option>
            </select>

            <ArrowDropDownIcon
              fontSize="large"
              className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
          </div>
          <input
            className="border border-black rounded-xl w-full h-10 px-4"
            placeholder="กรอกรายละเอียดหรือเรื่องที่จะชำระ"
            name="description"
          />
          <label className="text-lg">กรอกจำนวนที่ต้องชำระ</label>
          <input
            className="border border-black rounded-xl w-full h-10 px-4"
            placeholder="โปรดกรอกจำนวนเงิน (ขั้นต่ำ 25 บาท)"
            name="amount"
            type="number"
          />
          <button
            type="submit"
            className="border-3 border-[#FFA947] rounded-full h-12 w-50 mx-auto cursor-pointer"
          >
            เพิ่มรายการ
          </button>
        </form>
      </div>
    </div>
  );
}
