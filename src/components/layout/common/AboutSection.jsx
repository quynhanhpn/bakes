import React from "react";
import { motion } from "framer-motion";

export function AboutSection({
  variant,
  title,
  subtitle,
  description,
  image,
  video,
  poster,
  buttonText = "XEM THÊM",
  onButtonClick,
  className = "",
}) {
  // Hiệu ứng chạy từ dưới lên khi cuộn trang
  const animation = {
    hidden: {
      opacity: 0,
      y: 60,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.9,
        ease: "easeOut",
      },
    },
  };

  // Cấu hình hiển thị khi cuộn đến
  const viewport = {
    once: true,
    amount: 0.2,
  };

  return (
    <section className={`w-full ${className}`}>
      {/* GIAO DIỆN 1: HÌNH BÊN TRÁI - CHỮ BÊN PHẢI */}
      {variant === "image-left" && (
        <div className="w-full flex flex-col md:flex-row items-center gap-8 md:gap-12 px-6 md:px-16 py-16">
          {/* Hình ảnh */}
          <motion.div
            className="w-full md:w-1/2"
            variants={animation}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <img
              src={image}
              alt={title}
              className="w-full h-auto max-h-[595px] object-cover"
            />
          </motion.div>

          {/* Nội dung */}
          <motion.div
            className="w-full md:w-1/2"
            variants={animation}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            transition={{ delay: 0.2 }}
          >
            {subtitle && (
              <p className="text-sm md:text-base font-bold tracking-wider text-black mb-5">
                {subtitle}
              </p>
            )}

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal text-[#171717] leading-tight font-['Cormorant_Garamond'] mb-8">
              {title}
            </h2>

            <p className="text-base md:text-lg text-[#222222] leading-relaxed mb-10">
              {description}
            </p>

            {/* Button xem thêm */}
            <button
              type="button"
              onClick={onButtonClick}
              className="px-9 py-4 bg-[#F1F1F1] text-black text-base font-medium tracking-wider rounded-md transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              {buttonText}
            </button>
          </motion.div>
        </div>
      )}

      {/* GIAO DIỆN 2: CHỮ BÊN TRÁI - VIDEO BÊN PHẢI */}
      {variant === "video-right" && (
        <div className="w-full flex flex-col md:flex-row min-h-[550px] lg:min-h-[730px]">
          {/* Nội dung */}
          <motion.div
            className="w-full md:w-1/2 bg-[#f1f1f1] flex items-center justify-center px-8 md:px-12 lg:px-20 py-16"
            variants={animation}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <div className="max-w-[600px] text-center">
              {subtitle && (
                <p className="text-sm md:text-base font-semibold tracking-[2px] mb-5">
                  {subtitle}
                </p>
              )}

              <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl lg:text-[56px] leading-tight font-normal mb-8">
                {title}
              </h2>

              <p className="text-base md:text-lg leading-relaxed mb-12">
                {description}
              </p>

              {/* Button xem thêm */}
              <button
                type="button"
                onClick={onButtonClick}
                className="bg-black text-white px-9 py-4 rounded-md text-sm md:text-base font-semibold tracking-wider transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {buttonText}
              </button>
            </div>
          </motion.div>

          {/* Video */}
          <motion.div
            className="w-full md:w-1/2 min-h-[350px] md:min-h-0 overflow-hidden"
            variants={animation}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            transition={{ delay: 0.2 }}
          >
            <video
              src="../../../../public/mixkit-pastry-chef-decorating-a-cake-using-a-cake-scraper-50053-hd-ready.mp4"
              poster={poster}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            >
              Trình duyệt không hỗ trợ video.
            </video>
          </motion.div>
        </div>
      )}
    </section>
  );
}
