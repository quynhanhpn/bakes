import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../../services/productService";
import { useCart } from "../../constant/CartContext";

export function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();

  // Lấy thông tin sản phẩm
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError("Không tìm thấy sản phẩm!");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Tăng số lượng
  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  // Giảm số lượng
  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  // Thêm vào giỏ hàng
  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    alert(`Đã thêm ${quantity} ${product.name} vào giỏ hàng!`);
  };

  // Định dạng giá
  const formatPrice = (price) => {
    return Number(price || 0).toLocaleString("vi-VN") + "đ";
  };

  // Đang tải
  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#FAFAFA]">
        <p className="text-gray-500 tracking-widest text-sm">
          ĐANG TẢI SẢN PHẨM...
        </p>
      </div>
    );
  }

  // Có lỗi
  if (error || !product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#FAFAFA]">
        <p className="text-red-500 mb-6">
          {error || "Không tìm thấy sản phẩm!"}
        </p>

        <Link
          to="/products"
          className="px-7 py-3 bg-[#171717] text-white rounded-md hover:bg-[#404040] transition"
        >
          Quay lại cửa hàng
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#FAFAFA] text-[#171717]">
      {/* ĐƯỜNG DẪN */}
      <div className="px-6 md:px-16 lg:px-24 py-7 border-b border-[#EAEAEA]">
        <div className="flex items-center gap-3 text-sm">
          <Link to="/" className="text-gray-400 hover:text-black transition">
            Trang chủ
          </Link>

          <span className="text-gray-300">/</span>

          <Link
            to="/products"
            className="text-gray-400 hover:text-black transition"
          >
            Sản phẩm
          </Link>

          <span className="text-gray-300">/</span>

          <span className="text-[#171717] font-medium truncate">
            {product.name}
          </span>
        </div>
      </div>

      {/* CHI TIẾT SẢN PHẨM */}
      <section className="px-6 md:px-16 lg:px-24 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 max-w-[1400px] mx-auto">
          {/* HÌNH ẢNH */}
          <div className="w-full">
            <div className="relative overflow-hidden rounded-xl bg-[#F0F0F0]">
              <img
                src={product.image}
                alt={product.name}
                className="
                  w-full
                  aspect-square
                  object-cover
                  hover:scale-105
                  transition-transform
                  duration-700
                "
              />
            </div>
          </div>

          {/* THÔNG TIN SẢN PHẨM */}
          <div className="flex flex-col justify-center py-2">
            {/* TÊN SẢN PHẨM */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#171717] leading-tight mb-6">
              {product.name}
            </h1>

            {/* GIÁ */}
            <p className="text-2xl md:text-3xl font-semibold text-[#171717] mb-8">
              {formatPrice(product.price)}
            </p>

            <div className="h-[1px] bg-[#E5E5E5] w-full mb-7" />

            {/* MÔ TẢ */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold tracking-wider mb-4 text-[#171717]">
                MÔ TẢ SẢN PHẨM
              </h3>

              <p className="text-gray-600 leading-8 text-sm md:text-base">
                {product.description ||
                  "Một sản phẩm đặc biệt từ BAKES, được chuẩn bị với sự tỉ mỉ và chăm chút trong từng chi tiết."}
              </p>
            </div>

            {/* DANH MỤC */}
            <div className="flex items-center gap-3 mb-9">
              <span className="text-sm text-gray-400">Danh mục:</span>

              <span className="text-sm text-[#171717] font-medium">
                {product.category || "Sản phẩm BAKES"}
              </span>
            </div>

            <div className="h-[1px] bg-[#E5E5E5] w-full mb-8" />

            {/* SỐ LƯỢNG */}
            <div className="flex flex-wrap items-center gap-6 mb-9">
              <span className="text-sm font-medium text-[#171717]">
                Số lượng
              </span>

              <div className="flex items-center border border-[#DCDCDC] rounded-md overflow-hidden bg-white">
                <button
                  onClick={decreaseQuantity}
                  className="
                    w-12 h-11
                    text-lg
                    text-gray-600
                    hover:bg-[#F0F0F0]
                    transition
                  "
                >
                  -
                </button>

                <span className="w-12 text-center text-sm font-medium">
                  {quantity}
                </span>

                <button
                  onClick={increaseQuantity}
                  className="
                    w-12 h-11
                    text-lg
                    text-gray-600
                    hover:bg-[#F0F0F0]
                    transition
                  "
                >
                  +
                </button>
              </div>
            </div>

            {/* THÊM GIỎ HÀNG */}
            <button
              onClick={handleAddToCart}
              className="
                w-full
                py-4
                bg-[#171717]
                text-white
                text-sm
                font-medium
                tracking-[2px]
                rounded-md
                shadow-sm
                hover:bg-[#404040]
                hover:-translate-y-1
                hover:shadow-lg
                transition-all
                duration-300
              "
            >
              THÊM VÀO GIỎ HÀNG
            </button>

            {/* THÔNG TIN BỔ SUNG */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#EEEEEE] flex items-center justify-center text-[#333333]">
                  <span className="text-sm">✦</span>
                </div>

                <span className="text-xs text-gray-500">
                  Chất lượng cao cấp
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#EEEEEE] flex items-center justify-center text-[#333333]">
                  <span className="text-sm">♡</span>
                </div>

                <span className="text-xs text-gray-500">
                  Làm bằng sự tận tâm
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUAY LẠI CỬA HÀNG */}
      <div className="text-center pb-20 px-6">
        <Link
          to="/products"
          className="
            inline-flex
            items-center
            gap-3
            text-sm
            font-medium
            tracking-[2px]
            text-[#404040]
            border-b
            border-[#404040]
            pb-2
            hover:text-black
            hover:border-black
            transition
          "
        >
          ← TIẾP TỤC MUA SẮM
        </Link>
      </div>
    </div>
  );
}
