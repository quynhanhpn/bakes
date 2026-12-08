import React from "react";
import { motion } from "motion/react";
import { SubBanner } from "../../components/layout/SubBanner/SubBanner";
import { AboutSection } from "../../components/layout/common/AboutSection";
import {PromiseSection}from "../../components/layout/common/PromiseSection"
export function About() {
  return (
    <div>
      <SubBanner />

      <section className="w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden pl-30 mt-24 ">
        {/* CỤM HÌNH ẢNH */}
        <div className="relative h-[600px] md:h-[750px] lg:h-[850px] w-full ">
          {/* Ảnh thứ nhất */}
          <motion.img
            src="https://bakes-saigon.com/cdn/shop/files/thelabconcepts_1732889079_3512050605956721898_29121121935.jpg?height=634&v=1775813684&width=634"
            initial={{ opacity: 0, y: 150 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0,
              ease: "easeOut",
            }}
            viewport={{ once: true, amount: 0.2 }}
            className="absolute top-0 left-[8%] w-[75%] h-[95%] object-cover"
            style={{ rotate: -3, zIndex: 1 }}
          />

          {/* Ảnh thứ hai */}
          <motion.img
            src="https://bakes-saigon.com/cdn/shop/files/574523104_18390762019130514_6583824656640579560_n.jpg?height=845&v=1775813570&width=634"
            initial={{ opacity: 0, y: 150 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.5,
              ease: "easeOut",
            }}
            viewport={{ once: true, amount: 0.2 }}
            className="absolute top-[5%] right-[3%] w-[65%] h-[90%] object-cover"
            style={{ rotate: 3, zIndex: 2 }}
          />

          {/* Ảnh thứ ba */}
          <motion.img
            src="https://bakes-saigon.com/cdn/shop/files/541504691_18382339597130514_9074932306739895014_n.jpg?height=506&v=1775813556&width=634"
            initial={{ opacity: 0, y: 150 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 1,
              ease: "easeOut",
            }}
            viewport={{ once: true, amount: 0.2 }}
            className="absolute top-[12%] left-[2%] w-[85%] h-[85%] object-cover"
            style={{ rotate: -2, zIndex: 3 }}
          />
        </div>

        {/* NỘI DUNG */}
        <div className="flex items-center justify-center px-8 md:px-10 lg:px-16 xl:px-20 py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.5,
              ease: "easeOut",
            }}
            viewport={{ once: true, amount: 0.2 }}
            className="w-full max-w-[650px]"
          >
            <p className="font-semibold text-sm md:text-base tracking-[2px] mb-5">
              CÙNG BAKES
            </p>

            <h2 className="text-3xl md:text-[40px] lg:text-[46px] leading-[1.3] mb-7 font-serif">
              Thưởng thức nghệ thuật bánh ngọt trong từng khoảnh khắc
            </h2>

            <p className="text-gray-700 text-base md:text-[17px] leading-[1.6]">
              Từ niềm đam mê dành cho bánh ngọt, BAKES mong muốn mang đến những
              trải nghiệm ngọt ngào và tinh tế.
            </p>
          </motion.div>
        </div>
      </section>
      <AboutSection
        variant="image-left"
        title="Bánh Entremet"
        description="Sự kết hợp tinh tế của những tầng vị tự nhiên. Tại Bakes, bạn sẽ tìm thấy một chiếc bánh Entremet dành cho mọi dịp đặc biệt, hoặc cũng có thể là một nửa chiếc bánh Entremet để thưởng thức mỗi ngày một cách đơn giản, mà không vì dịp gì."
        image="https://images.prismic.io/lf-web/ZqZ-ix5LeNNTxi9y_BeinBlossom1.png?auto=format%2Ccompress&width=960&height=960&q=80&fit=max&w=1920"
        className=" "
      />
      <PromiseSection />

      <AboutSection
        variant="image-right"
        title="NHÀ BẾP CỦA CHÚNG TA"
        description="Đội ngũ đầu bếp của chúng tôi luôn làm việc 14 giờ mỗi ngày để tạo ra những chiếc bánh mới nướng hàng ngày."
        image="https://bakes-saigon.com/cdn/shop/files/mat_tien_nhan_su_bakes_q2.jpg?v=1775813925&width=1440"
        className="pl-20"
      />

      <AboutSection
        variant="video-right"
        subtitle="CÂU CHUYỆN CỦA CHÚNG TÔI"
        title="Nghệ thuật làm bánh Pháp"
        description="Khám phá quy trình tạo nên những chiếc bánh ngọt Pháp tinh tế."
        video="/file%20anh/watermarked_preview.mp4"
        poster="/picture/anh13.webp"
      />
    </div>
  );
}
