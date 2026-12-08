import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { getProducts } from "../../services/productService";
import { useCart } from "../../constant/CartContext";

export function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = searchParams.get("category") || "TẤT CẢ";

  const { addToCart } = useCart();

  // Danh sách danh mục
  const categories = [
    "TẤT CẢ",
    "BÁNH SINH NHẬT",
    "BÁNH NGỌT",
    "BÁNH NƯỚNG",
    "ĐỒ UỐNG",
    "QUÀ TẶNG",
  ];

  // Lấy dữ liệu sản phẩm từ Supabase
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getProducts();

      setProducts(data || []);
    } catch (err) {
      setError(err.message || "Không thể tải sản phẩm!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Chuẩn hóa tên danh mục
  const normalizeCategory = (category) => {
    return category?.trim().toUpperCase();
  };

  // Lọc sản phẩm
  const filteredProducts = products.filter((product) => {
    if (activeCategory === "TẤT CẢ") {
      return true;
    }

    return (
      normalizeCategory(product.category) === normalizeCategory(activeCategory)
    );
  });

  // Thêm vào giỏ hàng
  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`Đã thêm ${product.name} vào giỏ hàng!`);
  };

  // Nội dung giới thiệu theo danh mục
  const categoryInfo = {
    "TẤT CẢ": {
      subtitle: "KHÁM PHÁ BỘ SƯU TẬP",
      title: "Tất cả sản phẩm",
      description:
        "Khám phá những sản phẩm đặc biệt được BAKES lựa chọn và chuẩn bị dành riêng cho bạn.",
    },

    "BÁNH SINH NHẬT": {
      subtitle: "DÀNH CHO 2-10 NGƯỜI",
      title: "Bánh sinh nhật",
      description:
        "Những chiếc bánh sinh nhật đặc biệt với hương vị thơm ngon, dành cho những bữa tiệc và khoảnh khắc đáng nhớ của bạn.",
    },

    "BÁNH NGỌT": {
      subtitle: "HƯƠNG VỊ ĐẶC BIỆT",
      title: "Bánh ngọt",
      description:
        "Khám phá những chiếc bánh ngọt hấp dẫn với hương vị tinh tế dành cho bạn.",
    },

    "BÁNH NƯỚNG": {
      subtitle: "THƠM NGON MỖI NGÀY",
      title: "Bánh nướng",
      description:
        "Những chiếc bánh được nướng thơm ngon, mang đến trải nghiệm tuyệt vời trong từng miếng bánh.",
    },

    "ĐỒ UỐNG": {
      subtitle: "THƯỞNG THỨC HƯƠNG VỊ",
      title: "Đồ uống",
      description:
        "Những thức uống thơm ngon, hoàn hảo khi kết hợp cùng các loại bánh của BAKES.",
    },

    "QUÀ TẶNG": {
      subtitle: "MÓN QUÀ ĐẶC BIỆT",
      title: "Quà tặng",
      description:
        "Những món quà ngọt ngào dành tặng những người bạn yêu thương.",
    },
  };

  const currentInfo = categoryInfo[activeCategory] || categoryInfo["TẤT CẢ"];

  // Đang tải
  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#F7F7F7]">
        <p className="text-sm tracking-widest text-gray-500">
          ĐANG TẢI SẢN PHẨM...
        </p>
      </div>
    );
  }

  // Có lỗi
  if (error) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F7F7F7]">
        <p className="text-red-500 mb-5">{error}</p>

        <button
          onClick={fetchProducts}
          className="bg-[#171717] text-white px-6 py-3 rounded-md hover:bg-[#404040] transition"
        >
          Thử lại
        </button>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#F7F7F7] text-[#171717]">
      {/* DANH MỤC SẢN PHẨM */}
      <div className="sticky top-[95px] z-40 w-full bg-white border-b border-[#E8E8E8] shadow-sm">
        <div className="px-6 md:px-10 lg:px-16">
          <div className="flex items-center gap-8 md:gap-12 overflow-x-auto scrollbar-hide">
            {categories
              .filter((category) => category !== "TẤT CẢ")
              .map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setSearchParams({ category });
                  }}
                  className={`
                    relative
                    whitespace-nowrap
                    py-6
                    text-sm md:text-base
                    tracking-wider
                    font-medium
                    transition-colors duration-300
                    ${
                      activeCategory === category
                        ? "text-black"
                        : "text-gray-500 hover:text-black"
                    }
                  `}
                >
                  {category}

                  <span
                    className={`
                      absolute bottom-0 left-0
                      w-full h-[2px]
                      bg-[#171717]
                      origin-left
                      transition-transform duration-300
                      ${
                        activeCategory === category
                          ? "scale-x-100"
                          : "scale-x-0"
                      }
                    `}
                  />
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* PHẦN GIỚI THIỆU */}
      <section className="w-full px-6 py-20 md:py-28 text-center bg-[#F7F7F7]">
        <p className="text-xs md:text-sm font-semibold tracking-[4px] text-gray-500 mb-6">
          {currentInfo.subtitle}
        </p>

        <h1 className="text-4xl md:text-6xl font-serif font-medium text-[#171717] mb-8">
          {currentInfo.title}
        </h1>

        <div className="w-12 h-[2px] bg-[#A3A3A3] mx-auto mb-8" />

        <p className="max-w-[800px] mx-auto text-base md:text-xl leading-relaxed font-serif text-[#525252]">
          {currentInfo.description}
        </p>
      </section>

      {/* DANH SÁCH SẢN PHẨM */}
      <section className="w-full px-6 md:px-10 lg:px-16 pb-24">
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#E8E8E8] py-24 text-center">
            <p className="text-gray-500 text-base">
              Chưa có sản phẩm nào trong danh mục này.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="
                  w-full
                  bg-white
                  rounded-xl
                  overflow-hidden
                  border border-[#EBEBEB]
                  shadow-sm
                  hover:shadow-lg
                  transition-all duration-500
                  group
                "
              >
                {/* HÌNH ẢNH SẢN PHẨM */}
                <div className="w-full aspect-square overflow-hidden relative bg-[#F0F0F0] group/image">
                  <Link to={`/productdetail/${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="
                        w-full h-full object-cover
                        transition-transform duration-700
                        group-hover/image:scale-105
                      "
                    />
                  </Link>

                  {/* NÚT THÊM VÀO GIỎ HÀNG */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(product);
                    }}
                    className="
                      absolute bottom-2 left-7 right-7
                      bg-white text-[#34404B]
                      py-4
                      text-sm md:text-base
                      font-normal
                      tracking-wide
                      translate-y-full opacity-0
                      group-hover/image:translate-y-0
                      group-hover/image:opacity-100
                      transition-all duration-500
                      hover:bg-[#34404B]
                      hover:text-white
                      rounded-md
                      z-10
                    "
                  >
                    THÊM VÀO GIỎ HÀNG
                  </button>
                </div>

                {/* THÔNG TIN SẢN PHẨM */}
                <div className="px-5 pt-6 pb-6 text-center">
                  <Link to={`/productdetail/${product.id}`}>
                    <h3
                      className="
                        text-base md:text-lg
                        font-semibold
                        text-[#262626]
                        mb-3
                        tracking-wide
                        hover:text-gray-500
                        transition
                        line-clamp-2
                      "
                    >
                      {product.name}
                    </h3>
                  </Link>

                  {/* GIÁ */}
                  <p className="text-lg md:text-xl font-semibold text-[#171717]">
                    {Number(product.price).toLocaleString("vi-VN")}đ
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
