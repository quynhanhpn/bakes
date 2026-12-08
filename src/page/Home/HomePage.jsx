import { useState, useEffect } from "react";
import { AboutSection } from "../../components/layout/common/AboutSection";
import { Banner } from "../../components/layout/Banner/Banner";
import { ProductTagSection } from "../../components/layout/Home/ProductTagSection";
import { getProducts } from "../../services/productService";
import { HomeSection } from "../../components/layout/common/HomeSection";
import {AnnouncementBar} from "../../components/layout/common/AnnouncementBar"
import { NewsSection } from "../../components/layout/Home/NewSection";
export function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.log(error.message);
      }
    };

    loadProducts();
  }, []);

  return (
    <div className="w-full">
      <Banner />
      <AnnouncementBar />

      {/* Mới và được yêu thích */}
      <ProductTagSection products={products} />

      {/* Giới thiệu BAKES */}
      <HomeSection />

      {/* Nhà bếp */}
      <div>
        <AboutSection
          variant="image-left"
          title="NHÀ BẾP CỦA CHÚNG TA"
          description="Đội ngũ đầu bếp của chúng tôi luôn làm việc 14 giờ mỗi ngày để tạo ra những chiếc bánh mới nướng hàng ngày."
          image="https://images.prismic.io/lf-web/Zt6-hxoQrfVKl2Ch_LF_Illustration_Quizz.png?auto=format%2Ccompress&fit=max&w=1920"
        />
        <AboutSection
          variant="video-right"
          subtitle="CÂU CHUYỆN CỦA CHÚNG TÔI"
          title="Nghệ thuật làm bánh Pháp"
          description="Khám phá quy trình tạo nên những chiếc bánh ngọt Pháp tinh tế."
          video="/picture/video1.mp4"
          poster="/picture/anh13.webp"
        />
        <NewsSection/>
      </div>
    </div>
  );
}
