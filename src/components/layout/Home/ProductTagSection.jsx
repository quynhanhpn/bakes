import { useRef } from "react";
import { useCart } from "../../../constant/CartContext";

export function ProductTagSection({ products = [] }) {
  const sliderRef = useRef(null);
  const { addToCart } = useCart();

  // Lọc sản phẩm NEW IN và SIGNATURE
  const featuredProducts = products.filter((product) => {
    const label = product.label?.trim().toUpperCase();

    return label === "NEW IN" || label === "SIGNATURE";
  });

  // Trượt sang trái một sản phẩm
  const handlePrev = () => {
    if (sliderRef.current) {
      const card = sliderRef.current.querySelector("[data-product-card]");

      if (card) {
        sliderRef.current.scrollBy({
          left: -(card.offsetWidth + 24),
          behavior: "smooth",
        });
      }
    }
  };

  // Trượt sang phải một sản phẩm
  const handleNext = () => {
    if (sliderRef.current) {
      const card = sliderRef.current.querySelector("[data-product-card]");

      if (card) {
        sliderRef.current.scrollBy({
          left: card.offsetWidth + 24,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <section className="w-full bg-white px-6 md:px-16 py-10">
      {/* Tiêu đề */}
      <div className="text-center mb-12">
        <h2 className="text-2xl font-normal tracking-wider text-red-800">
          MỚI VÀ ĐƯỢC YÊU THÍCH
        </h2>

        <div className="w-9 h-1 bg-[#e8cccc] mx-auto mt-5"></div>
      </div>

      {/* Khu vực slider */}
      <div className="relative">
        {/* Mũi tên trái */}
        {featuredProducts.length > 4 && (
          <button
            onClick={handlePrev}
            aria-label="Sản phẩm trước"
            className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20
            w-11 h-11 rounded-full bg-white shadow-md
            flex items-center justify-center
            text-gray-800 hover:bg-[#A6533D] hover:text-white
            transition-all duration-300"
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
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory
          [&::-webkit-scrollbar]:hidden"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              data-product-card
              className="group flex-shrink-0 w-[calc(50%-12px)]
              lg:w-[calc(25%-18px)] snap-start cursor-pointer"
            >
              {/* Hình ảnh sản phẩm */}
              <div className="group/image relative w-full aspect-square bg-[#bdbbb2] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover
                  transition-transform duration-500
                  group-hover/image:scale-105"
                />

                {/* Nhãn sản phẩm */}
                <span
                  className="absolute top-3 right-3 bg-white
                  px-3 py-2 text-sm font-semibold tracking-wider text-gray-700"
                >
                  {product.label}
                </span>

                {/* Nút thêm vào giỏ hàng */}
                <button
                  onClick={() => addToCart(product)}
                  className="absolute bottom-0 left-0 w-full
                  bg-[#A6533D] text-white py-4
                  translate-y-full
                  group-hover/image:translate-y-0
                  transition-transform duration-500
                  text-sm md:text-base"
                >
                  THÊM VÀO GIỎ HÀNG
                </button>
              </div>

              {/* Thông tin sản phẩm */}
              <div className="text-center mt-5">
                <h3 className="text-lg md:text-xl font-bold text-[#350d0b]">
                  {product.name}
                </h3>

                <p className="text-lg text-[#350d0b] mt-2">
                  {Number(product.price).toLocaleString("vi-VN")}₫
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mũi tên phải */}
        {featuredProducts.length > 4 && (
          <button
            onClick={handleNext}
            aria-label="Sản phẩm tiếp theo"
            className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 z-20
            w-11 h-11 rounded-full bg-white shadow-md
            flex items-center justify-center
            text-gray-800 hover:bg-[#A6533D] hover:text-white
            transition-all duration-300"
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
