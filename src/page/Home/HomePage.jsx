import { useState, useEffect } from "react";
import { AboutSection } from "../../components/layout/common/AboutSection";
import { Banner } from "../../components/layout/Banner/Banner";
import { ProductTagSection } from "../../components/layout/Home/ProductTagSection";
import { getProducts } from "../../services/productService";
import { HomeSection } from "../../components/layout/common/HomeSection";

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

      {/* Mới và được yêu thích */}
      <ProductTagSection products={products} />

      {/* Giới thiệu BAKES */}
     <HomeSection/>

      {/* Nhà bếp */}
      <div>
        <AboutSection
          variant="image-right"
          title="NHÀ BẾP CỦA CHÚNG TA"
          description="Đội ngũ đầu bếp của chúng tôi luôn làm việc 14 giờ mỗi ngày để tạo ra những chiếc bánh mới nướng hàng ngày."
          image="http://127.0.0.1:5502/picture/anh11.webp"
        />

        <AboutSection
          variant="image-left"
          title="NHÀ BẾP CỦA CHÚNG TA"
          description="Đội ngũ đầu bếp của chúng tôi luôn làm việc 14 giờ mỗi ngày để tạo ra những chiếc bánh mới nướng hàng ngày."
          image="http://127.0.0.1:5502/picture/anh11.webp"
        />
      </div>
    </div>
  );
}
