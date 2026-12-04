import React from "react";

export function HomeSection() {
  const images = [
    {
      src: "/anh1.webp",
      className: "w-1/6",
    },
    {
      src: "/anh1.webp",
      className: "w-1/6",
    },
    {
      src: "/anh1.webp",
      className: "w-1/6",
    },
    {
      src: "/anh1.webp",
      className: "w-1/6",
    },
    {
      src: "/anh1.webp",
      className: "w-1/6",
    },
    {
      src: "/anh1.webp",
      className: "w-1/6",
    },
  ];

  return (
    <section className="w-full bg-white text-center">
      {/* Phần giới thiệu */}
      <div className="px-5 pt-10 pb-9">
        <h2 className="text-3xl md:text-4xl font-normal text-[#a15f4c] mb-8">
          Sáng lập vào 2015
        </h2>

        <p className="text-base md:text-lg text-[#8e5949] leading-relaxed max-w-5xl mx-auto">
          Một tiệm bánh ngọt Pháp. Bakes tin rằng bánh ngọt nên giống như tình
          yêu: thú vị, chu đáo và trung thực.
          <br />
          Còn lại chỉ là bao bì.
        </p>
      </div>

      {/* Dải hình ảnh */}
      <div className="flex w-full h-[250px] md:h-[330px] overflow-hidden">
        {images.map((image, index) => (
          <div
            key={index}
            className={`${image.className} h-full shrink-0 overflow-hidden`}
          >
            <img
              src={image.src}
              alt={`Bakes bakery ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Dòng giới thiệu phía dưới */}
      <div className="px-5 py-16 md:py-20">
        <h2 className="text-2xl md:text-4xl font-normal text-[#a15f4c]">
          Bánh cho ngày bình thường, ngày đặc biệt và ngày đặc biệt rảnh rỗi.
        </h2>
      </div>
    </section>
  );
}
