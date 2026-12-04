import React, { useState, useEffect } from "react";
import { supabase } from "../../supabaseClient";
import { AboutSection } from "../../components/layout/common/AboutSection";
export function HomePage() {
  // Lưu danh sách sản phẩm
  const [products, setProducts] = useState([]);

  // Lưu vị trí ảnh banner hiện tại
  const [currentIndex, setCurrentIndex] = useState(0);

  // Lấy sản phẩm từ Supabase
  const getProducts = async () => {
    const { data, error } = await supabase.from("Products").select("*").limit(4);

    if (error) {
      console.log(error.message);
      return;
    }

    
    setProducts(data);
  };

  // Gọi API khi component được hiển thị
  useEffect(() => {
    getProducts();
  }, []);

  // Danh sách ảnh banner
  const images = products.map((product) => product.image).filter(Boolean);

  // Chuyển sang ảnh tiếp theo
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  // Quay lại ảnh trước
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  // Tự động chuyển ảnh sau 3,5 giây
  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [images.length]);

  // Chưa có dữ liệu ảnh
  const currentImage = images[currentIndex];

  return (
    <div className="w-full">
      {/* Banner */}
      <div className="relative w-full h-[550px] overflow-hidden">
        {currentImage && (
          <img
            src={currentImage}
            alt="Banner bánh ngọt"
            className="w-full h-full object-cover transition-all duration-700"
          />
        )}

        {/* Nút chuyển ảnh trái */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-black w-12 h-12 rounded-full shadow-md"
            >
              &#10094;
            </button>

            {/* Nút chuyển ảnh phải */}
            <button
              onClick={nextSlide}
              className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-black w-12 h-12 rounded-full shadow-md"
            >
              &#10095;
            </button>
          </>
        )}

        {/* Các dấu chấm */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentIndex === index ? "bg-white scale-125" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Danh sách bánh */}
      <section className="w-full bg-white px-6 md:px-16 py-10">
        {/* Tiêu đề */}
        <div className="text-center mb-16">
          <h2 className="text-2xl font-normal tracking-wider text-red-800">
            BÁNH KEM - BÁNH SINH NHẬT
          </h2>

          <div className="w-9 h-1 bg-[#e8cccc] mx-auto mt-5"></div>
        </div>

        {/* Danh sách sản phẩm */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              {/* Hình ảnh sản phẩm */}
              <div className="relative w-full aspect-square bg-[#bdbbb2] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Nhãn sản phẩm */}
                <span className="absolute top-3 right-3 bg-white px-3 py-2 text-sm font-semibold tracking-wider text-gray-700">
                  {product.label}
                </span>

                <button className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white px-4 py-2 text-sm">
                  Add to cart
                </button>
              </div>

              {/* Thông tin sản phẩm */}
              <div className="text-center mt-5">
                <h3 className="text-lg md:text-xl font-bold text-[#350d0b]">
                  {product.name}
                </h3>

                <p className="text-lg text-[#350d0b] mt-2">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* giao diện */}
      <div className=" w-full min-h-[520px] text-center ">
        <p className="text-4xl">Sáng lập vào 2015</p>
        <p>
          Một tiệm bánh ngọt Pháp. Bakes tin rằng bánh ngọt nên giống như tình
          yêu: thú vị, chu đáo và trung thực. <br />
          Còn lại chỉ là bao bì.
        </p>
        <div className="flex w-full max-w-full overflow-hidden ">
          <img
            src="../../../public/anh1.webp"
            className="w-1/6 min-w-0 h-64 object-cover"
            alt=""
          />
          <img
            src="http://127.0.0.1:5502/picture/anh18.webp"
            className="w-1/6 min-w-0 h-64 object-cover"
            alt=""
          />
          <img
            src="http://127.0.0.1:5502/picture/anh18.webp"
            className="w-1/6 min-w-0 h-64 object-cover"
            alt=""
          />
          <img
            src="http://127.0.0.1:5502/picture/anh18.webp"
            className="w-1/6 min-w-0 h-64 object-cover"
            alt=""
          />
          <img
            src="http://127.0.0.1:5502/picture/anh18.webp"
            className="w-1/6 min-w-0 h-64 object-cover"
            alt=""
          />
          <img
            src="http://127.0.0.1:5502/picture/anh18.webp"
            className="w-1/6 min-w-0 h-64 object-cover"
            alt=""
          />
        </div>
        <p>
          Bánh cho ngày bình thường, ngày đặc biệt và ngày đặc biệt rãnh rỗi.
        </p>
      </div>

      <div>
        {/* Giao diện NHÀ BẾP */}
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
          className=""
        />
      </div>
    </div>
  );
}
