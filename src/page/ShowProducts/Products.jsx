import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts } from "../../components/layout/services/productService";
import { useCart } from "../../constant/CartContext";

export function Products() {
  // Danh sách sản phẩm
  const [products, setProducts] = useState([]);

  // Trạng thái tải dữ liệu
  const [loading, setLoading] = useState(true);

  // Thông báo lỗi
  const [error, setError] = useState("");

  // Danh mục đang được chọn
  // Lấy danh mục từ URL
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = searchParams.get("category") || "TẤT CẢ";

  // Giỏ hàng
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

  // Gọi API khi vào trang
  useEffect(() => {
    fetchProducts();
  }, []);

  // Chuẩn hóa tên danh mục
  const normalizeCategory = (category) => {
    return category?.trim().toUpperCase();
  };
  
  // Lọc sản phẩm theo danh mục
  const filteredProducts = products.filter((product) => {
    // Nếu chọn TẤT CẢ thì hiển thị toàn bộ
    if (activeCategory === "TẤT CẢ") {
      return true;
    }

    // So sánh danh mục sản phẩm với danh mục đang chọn
    return (
      normalizeCategory(product.category) === normalizeCategory(activeCategory)
    );
  });

  // Xử lý thêm vào giỏ hàng
  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`Đã thêm ${product.name} vào giỏ hàng!`);
  };

  // Giao diện khi đang tải
  if (loading) {
    return <div className="text-center py-20">Đang tải sản phẩm...</div>;
  }

  // Giao diện khi có lỗi
  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 mb-4">{error}</p>

        <button
          onClick={fetchProducts}
          className="bg-[#A6533D] text-white px-6 py-3 rounded-md hover:bg-[#713B2D] transition"
        >
          Thử lại
        </button>
      </div>
    );
  }

  return (
    <div className="w-full px-6 md:px-10 lg:px-16 py-10">
      <div className="max-w-[1500px] mx-auto grid grid-cols-1 md:grid-cols-[220px_minmax(0,1fr)] gap-8">
        {/* SIDEBAR DANH MỤC */}
        <aside className="flex flex-col gap-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                if (category === "TẤT CẢ") {
                  setSearchParams({});
                } else {
                  setSearchParams({ category: category });
                }
              }}
              className={`
                text-left text-lg font-normal
                transition-all duration-300
                ${
                  activeCategory === category
                    ? "text-[#A6533D] font-medium"
                    : "text-[#A6533D]/70 hover:text-[#713B2D]"
                }
              `}
            >
              {category}
            </button>
          ))}
        </aside>

        {/* DANH SÁCH SẢN PHẨM */}
        <main>
          {filteredProducts.length === 0 ? (
            <p className="text-center py-10 text-gray-500">
              Chưa có sản phẩm nào trong danh mục này.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {filteredProducts.map((product) => (
                <div key={product.id} className="w-full text-center group">
                  {/* HÌNH ẢNH SẢN PHẨM */}
                  <div className="w-full aspect-square overflow-hidden relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="
                        w-full h-full object-cover
                        transition-transform duration-500
                        group-hover:scale-105
                      "
                    />

                    {/* NÚT THÊM VÀO GIỎ HÀNG */}
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="
                        absolute bottom-0 left-0 w-full
                        bg-white text-[#A6533D]
                        py-4
                        translate-y-full
                        group-hover:translate-y-0
                        transition-transform duration-500 ease-in-out
                        hover:bg-[#A6533D] hover:text-white
                      "
                    >
                      THÊM VÀO GIỎ HÀNG
                    </button>
                  </div>

                  {/* TÊN SẢN PHẨM */}
                  <h3 className="text-base md:text-lg font-normal text-gray-800 mt-4 mb-1">
                    {product.name}
                  </h3>

                  {/* GIÁ SẢN PHẨM */}
                  <p className="text-base md:text-lg text-gray-800">
                    {Number(product.price).toLocaleString("vi-VN")}đ
                  </p>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
