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
    <div className="min-w-full py-18 px-4 lg:px-20 xl:px-50">
      {/* header with line */}
      <div className="flex justify-center items-center mb-4 px-8">
        <div className="w-[40px] md:w-[60px] border-t-2 border-black/50"></div>
        <h1 className="text-center mx-2 text-2xl md:text-3xl font-bold">
          คุณค่าแก่สังคม
        </h1>
        <div className="w-[40px] md:w-[60px] border-t-2 border-black/50"></div>
      </div>

      {/* descriptions */}
      <p className="text-center px-6 md:px-20 lg:60 mb-6 text-lg">
        เราใช้ความเชี่ยวชาญด้านเทคโนโลยีและนวัตกรรม
        เพื่อสร้างผลลัพธ์ที่เป็นประโยชน์ต่อผู้คนและสิ่งแวดล้อม
        เป้าหมายของเราไม่เพียงแค่สร้างโครงสร้างที่แข็งแรง แต่ยังสร้าง “คุณค่า”
        ที่คงอยู่ในสังคมอย่างยั่งยืน เพราะเราเชื่อว่าเทคโนโลยีจะมีความหมาย
        ก็ต่อเมื่อมันทำให้ชีวิตผู้คนดีขึ้น
      </p>

      {/* details */}
      <div className="flex flex-col md:flex-row items-start justify-between gap-8">
        {valueItems.map((item, index: number) => (
          <div
            key={index}
            className="w-full md:w-1/3 flex flex-col items-center"
          >
            <img
              src={item.imageUrl}
              className="w-[200px] h-[300px] md:w-[300px] 2xl:w-[500px] md:h-[410px] 2xl:h-[610px] mb-3 rounded-b-2xl rounded-tr-4xl object-cover mx-auto"
            />
            <p className="text-center text-xl font-semibold">{item.title}</p>
            <p className="text-center px-6 md:px-4 lg:px-8 max-w-[320px] md:max-w-[360px] mx-auto">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
