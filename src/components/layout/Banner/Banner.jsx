import { useState, useEffect } from "react";

const slides = [
  {
    image:
      "https://images.prismic.io/lf-web/aFeOnnfc4bHWil8I_LF_Cover_Lovers.png?auto=format%2Ccompress&width=1920&height=1920&q=80&fit=max&w=1920",
    subtitle: "NHỮNG CHIẾC BÁNH",
    title: "Cùng một tình yêu dịu dàng.",
    button: "KHÁM PHÁ NGAY",
  },
  {
    image:
      "https://images.prismic.io/lf-web/659b70c2531ac2845a273377_L1000281.JPG?auto=format%2Ccompress&width=1920&height=1920&q=80&fit=max&w=1920",
    subtitle: "BST bánh Entremet dành cho",
    title: "Mọi dịp đặc biệt của bạn",
    button: "XEM SẢN PHẨM",
  },
  {
    image:
      "https://images.prismic.io/lf-web/aiDqMweQX7-eWtpE_LF_Summer_Cover.png?auto=format%2Ccompress&width=1920&height=1920&q=80&fit=max&w=1920",
    subtitle: "BAKES COLLECTION",
    title: "Một chút ngọt ngào mỗi ngày!",
    button: "TÌM HIỂU THÊM",
  },
  
];

export function Banner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Tự động chuyển banner sau 4 giây
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[650px] overflow-hidden">
      {/* Danh sách hình ảnh */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentIndex === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />

          {/* Lớp phủ */}
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
      ))}

      {/* Nội dung banner */}
      <div className="absolute inset-0 flex items-end pb-20">
        <div key={currentIndex} className="px-8 md:px-16 text-white">
          {/* Subtitle */}
          <p
            className="text-sm md:text-lg font-semibold tracking-widest mb-5
      animate-[slideUp_0.8s_ease-out_both]"
          >
            {slides[currentIndex].subtitle}
          </p>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-semibold mb-8 max-w-3xl leading-tight break-words animate-[slideUp_1s_ease-out_0.2s_both]">
            {slides[currentIndex].title}
          </h1>

          {/* Button */}
          <button
            className="bg-white text-black px-9 py-4 rounded-md
  transition-all duration-300 ease-out
  hover:-translate-y-1 hover:shadow-lg
  animate-[slideUp_1s_ease-out_0.4s_both]"
          >
            {slides[currentIndex].button}
          </button>
        </div>
      </div>

      {/* Thanh chuyển banner */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex gap-4">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-[5px] rounded-full transition-all duration-300 ${
              currentIndex === index
                ? "w-20 bg-white"
                : "w-16 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
