export function ValueSection() {
  const valueItems = [
    {
      title: "ด้านสิ่งแวดล้อม",
      description:
        "เรามุ่งมั่นลดผลกระทบต่อสิ่งแวดล้อมในทุกขั้นตอนของการดำเนินงาน",
      imageUrl: "/images/smalltreeleaf.jpg",
    },
    {
      title: "ด้านสังคม",
      description: `เราเชื่อในการเติบโตไปพร้อมกับสังคม ด้วยการส่งต่อโอกาสและคุณค่าคืนกลับสู่ชุมชน`,
      imageUrl: "/images/kidsholdinghands.jpg",
    },
    {
      title: "ด้านสิ่งแวดล้อม",
      description: "เพื่อร่วมสร้างโลกที่สะอาดและยั่งยืนสำหรับคนรุ่นต่อไป",
      imageUrl: "/images/handandtree.jpg",
    },
  ];
  return (
    <div className="min-w-full py-18">
      {/* header with line */}
      <div className="flex justify-center items-center mb-4">
        <div className="w-[60px] border-t-2 border-black/50"></div>
        <p className="text-center mx-3 text-3xl font-bold">คุณค่าแก่สังคม</p>
        <div className="w-[60px] border-t-2 border-black/50"></div>
      </div>

      {/* descriptions */}
      <p className="text-center mb-4 text-lg">
        เราใช้ความเชี่ยวชาญด้านเทคโนโลยีและนวัตกรรม
        เพื่อสร้างผลลัพธ์ที่เป็นประโยชน์ต่อผู้คนและสิ่งแวดล้อม
        <br />
        เป้าหมายของเราไม่เพียงแค่สร้างโครงสร้างที่แข็งแรง แต่ยังสร้าง “คุณค่า”
        ที่คงอยู่ในสังคมอย่างยั่งยืน
        <br />
        เพราะเราเชื่อว่าเทคโนโลยีจะมีความหมาย ก็ต่อเมื่อมันทำให้ชีวิตผู้คนดีขึ้น
      </p>

      {/* details */}
      <div className="flex gap-6 max-w-4xl mx-auto">
        {valueItems.map((item, index: number) => (
          <div key={index} className="w-[340] mx-auto">
            <img
              src={item.imageUrl}
              className="w-[320] h-[400] mb-3 rounded-b-2xl rounded-tr-4xl mx-auto object-cover"
              // style={{ objectFit: "cover" }}
            />
            <p className="text-center text-xl font-semibold">{item.title}</p>
            <p className="text-center">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
