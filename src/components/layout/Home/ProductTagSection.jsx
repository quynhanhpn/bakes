import { useRef, useState } from "react";
import { useCart } from "../../../constant/CartContext";

export function ProductTagSection({ products = [] }) {
  const sliderRef = useRef(null);
  const { addToCart } = useCart();

  // Trạng thái kéo chuột
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  // Lọc sản phẩm NEW IN và SIGNATURE
  const featuredProducts = products.filter((product) => {
    const label = product.label?.trim().toUpperCase();
    return label === "NEW IN" || label === "SIGNATURE";
  });

  // Hàm trượt qua lại
  const handleSlide = (direction) => {
    if (!sliderRef.current) return;

    const card = sliderRef.current.querySelector("[data-product-card]");

    if (!card) return;

    const gap = 24;
    const distance = card.offsetWidth + gap;

    sliderRef.current.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  // Bắt đầu kéo chuột
  const handleMouseDown = (e) => {
    if (e.button !== 0) return;

    setIsDragging(true);

    startX.current = e.pageX;
    scrollLeft.current = sliderRef.current.scrollLeft;
  };

  // Di chuyển chuột
  const handleMouseMove = (e) => {
    if (!isDragging || !sliderRef.current) return;

    e.preventDefault();

    const walk = (e.pageX - startX.current) * 1.5;

    sliderRef.current.scrollLeft = scrollLeft.current - walk;
  };

  // Kết thúc kéo chuột
  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  return (
    <section className="w-full bg-white px-6 md:px-16 py-10">
      {/* Tiêu đề */}
      <div className="text-center mb-12 px-4">
        <h2
          className="text-3xl md:text-5xl lg:text-6xl
          font-normal text-[#171717]
          leading-tight tracking-wide
          max-w-5xl mx-auto
          font-['Cormorant_Garamond']"
        >
          Mang tới trải nghiệm
          <br />
          đặt bánh Pháp cao cấp trực tuyến
        </h2>

        <p
          className="text-base md:text-xl lg:text-2xl
          font-light text-[#333333] leading-relaxed
          max-w-4xl mx-auto mt-8"
        >
          LaFuong Pastry có mặt tại đây là để mang tới cho bạn trải nghiệm
          thưởng thức bánh ngọt Pháp hiện đại, dành cho người Việt.
        </p>

        <button
          type="button"
          className="mt-12 px-9 py-4
          bg-black text-white
          text-base font-semibold tracking-wider
          rounded-md
          transition-all duration-300
          hover:-translate-y-1 hover:shadow-lg"
        >
          ĐẶT BÁNH NGAY
        </button>
      </div>

      {/* Slider sản phẩm */}
      <div className="relative">
        {/* Mũi tên trái */}
        {featuredProducts.length > 4 && (
          <button
            type="button"
            onClick={() => handleSlide(-1)}
            aria-label="Sản phẩm trước"
            className="absolute left-0 top-1/2
            -translate-x-1/2 -translate-y-1/2 z-20
            w-11 h-11 rounded-full bg-white shadow-md
            flex items-center justify-center
            text-gray-800
            transition-all duration-300
            hover:shadow-xl hover:scale-110"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
        )}

        {/* Danh sách sản phẩm */}
        <div
          ref={sliderRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          className={`flex gap-6 overflow-x-auto
          scroll-smooth snap-x snap-mandatory
          select-none
          [&::-webkit-scrollbar]:hidden
          ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              data-product-card
              className="group flex-shrink-0
              w-[calc(50%-12px)]
              lg:w-[calc(25%-18px)]
              snap-start"
            >
              {/* Hình ảnh sản phẩm */}
              <div
                className="group/image relative w-full
              aspect-square bg-[#bdbbb2] overflow-hidden"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  draggable="false"
                  className="w-full h-full object-cover
                  transition-transform duration-500
                  group-hover/image:scale-105"
                />

                {/* Nhãn sản phẩm */}
                <span
                  className="absolute top-3 right-3
                  bg-white px-3 py-2
                  text-sm font-semibold tracking-wider
                  text-[#34404B]"
                >
                  {product.label}
                </span>

                {/* Nút thêm giỏ hàng */}
                <button
                  type="button"
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                  }}
                  className="absolute bottom-2 left-7 right-7
                  bg-white text-[#34404B]
                  py-4 text-sm md:text-base font-normal
                  tracking-wide rounded-md
                  translate-y-full opacity-0
                  group-hover/image:translate-y-0
                  group-hover/image:opacity-100
                  transition-all duration-500
                  hover:bg-black hover:text-white"
                >
                  THÊM VÀO GIỎ HÀNG
                </button>
              </div>

              {/* Thông tin sản phẩm */}
              <div className="text-center mt-5">
                <h3
                  className="text-lg md:text-xl
                font-bold text-[#34404B]"
                >
                  {product.name}
                </h3>

                <p className="text-lg text-[#34404B] mt-2">
                  {Number(product.price).toLocaleString("vi-VN")}₫
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mũi tên phải */}
        {featuredProducts.length > 4 && (
          <button
            type="button"
            onClick={() => handleSlide(1)}
            aria-label="Sản phẩm tiếp theo"
            className="absolute right-0 top-1/2
            translate-x-1/2 -translate-y-1/2 z-20
            w-11 h-11 rounded-full bg-white shadow-md
            flex items-center justify-center
            text-gray-800
            transition-all duration-300
            hover:shadow-xl hover:scale-110"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        )}
      </div>

      {/* Không có sản phẩm */}
      {featuredProducts.length === 0 && (
        <p className="text-center text-gray-500">
          Hiện chưa có sản phẩm nổi bật.
        </p>
      )}
    </section>
  );
}
