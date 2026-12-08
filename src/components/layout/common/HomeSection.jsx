import React from "react";

export function HomeSection() {
  const images = [
    {
      src: "https://bakes-saigon.com/cdn/shop/files/Bakes_Ho_Con_Rua_HCR.jpg?height=333&v=1776843432&width=502",
      className: "w-1/6",
    },
    {
      src: "https://bakes-saigon.com/cdn/shop/files/bakes.saigon_1747062209_3630943437307505338_4006210513.jpg?height=792&v=1775813296&width=634",
      className: "w-1/6",
    },
    {
      src: "https://bakes-saigon.com/cdn/shop/files/bakes.saigon_1770352131_3826313318583878339_4006210513.jpg?height=634&v=1775813254&width=634",
      className: "w-1/6",
    },
    {
      src: "https://bakes-saigon.com/cdn/shop/files/bakes.saigon_1755668470_3703137987064633540_4006210513.jpg?height=564&v=1775813270&width=634",
      className: "w-1/6",
    },
    {
      src: "https://bakes-saigon.com/cdn/shop/files/bakes.saigon_1769308293_3817554838737779894_4006210513.jpg?height=634&v=1775813129&width=634",
      className: "w-1/6",
    },
    {
      src: "https://bakes-saigon.com/cdn/shop/files/468036378_18347644384130514_3727305219197740530_n.jpg?height=634&v=1775813055&width=634",
      className: "w-1/6",
    },
  ];

  return (
    <section className="w-full bg-white text-center">
      {/* Phần giới thiệu */}
      <div className="px-5 pt-10 pb-9">
        <h2 className="text-3xl md:text-4xl font-normal">
          Sáng lập vào 2015
        </h2>

        <p className="text-base md:text-lg  leading-relaxed mt-4 max-w-5xl mx-auto">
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
      
      <div className="pt-8">
        <h2 className="text-3xl md:text-4xl font-normal ">
          Bánh cho ngày bình thường, ngày đặc biệt và ngày đặc biệt rảnh rỗi.
        </h2>
      </div>
    </section>
  );
}
