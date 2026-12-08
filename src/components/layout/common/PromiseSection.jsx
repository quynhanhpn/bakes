import React from "react";
import { motion } from "motion/react";

export function PromiseSection() {
  const promises = [
    {
      title: "Chất lượng",
      image:
        "https://images.prismic.io/lf-web/Zt6A-RoQrfVKl1Yv_LF_USP_01%403x.png?auto=format%2Ccompress&fit=max&w=3840",
      description:
        "Mỗi nguyên liệu — được BAKES lựa chọn tỉ mỉ cùng những tiêu chuẩn cao cấp nhất. Mang đến một hương vị bánh hoàn hảo trong từng khoảnh khắc.",
    },
    {
      title: "Trải nghiệm",
      image:
        "https://images.prismic.io/lf-web/Zt6A-hoQrfVKl1Yw_LF_USP_02%403x.png?auto=format%2Ccompress&fit=max&w=3840",
      description:
        "Với dịch vụ giao bánh tận nơi & quy trình đặt hàng đơn giản, chúng tôi mong muốn mang đến cho bạn trải nghiệm tuyệt vời nhất.",
    },
    {
      title: "Cho mọi người",
      image:
        "https://images.prismic.io/lf-web/Zt6A-xoQrfVKl1Yx_LF_USP_03%403x.png?auto=format%2Ccompress&fit=max&w=3840",
      description:
        "BAKES nghiên cứu kĩ lưỡng hương vị bánh để phù hợp với khẩu vị của người Việt. Thanh mát, ngọt dịu hay đậm đà, tất cả đều dành cho bạn.",
    },
  ];

  return (
    <section className="w-full bg-white border-t border-black px-5 md:px-10 lg:px-16 py-5">
      {/* TIÊU ĐỀ */}
      <motion.div
        className="text-center mb-12 md:mb-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className="text-lg md:text-xl font-semibold tracking-[2px] uppercase">
          Lời hứa của BAKES
        </h2>
      </motion.div>

      {/* 3 CỘT NỘI DUNG */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-14">
        {promises.map((item, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.9,
              delay: index * 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* HÌNH ẢNH */}
            <div className="w-full h-[280px] md:h-[260px] lg:h-[340px] flex items-center justify-center mb-5">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-contain grayscale"
              />
            </div>

            {/* TIÊU ĐỀ */}
            <h3 className="font-serif text-4xl md:text-3xl lg:text-[48px] font-normal mb-5">
              {item.title}
            </h3>

            {/* MÔ TẢ */}
            <p className="text-[15px] md:text-[14px] lg:text-[17px] leading-[1.8] max-w-[460px] text-black">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
