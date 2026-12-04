import React, { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";

export function AdminPage() {
  const [products, setProducts] = useState([]);

  // Dữ liệu form
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Bánh sinh nhật");

  // Trạng thái
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [fetchError, setFetchError] = useState("");

  // Chỉnh sửa
  const [editingId, setEditingId] = useState(null);

  // Tìm kiếm và lọc
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("Tất cả");

  // Danh mục
  const categories = [
    "Bánh sinh nhật",
    "Bánh ngọt",
    "Bánh nướng",
    "Đồ uống",
    "Quà tặng",
  ];

  // Chuẩn hóa danh mục để so sánh
  const normalizeCategory = (value) => {
    return value?.trim().toLowerCase();
  };

  // 1. Lấy sản phẩm từ Supabase
  const getProducts = async () => {
    try {
      setFetching(true);
      setFetchError("");

      const { data, error } = await supabase
        .from("Products")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setProducts(data || []);
    } catch (err) {
      setFetchError("Không thể tải sản phẩm: " + err.message);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  // 2. Xóa trắng form
  const resetForm = () => {
    setName("");
    setPrice("");
    setImage("");
    setDescription("");
    setCategory("Bánh sinh nhật");
    setEditingId(null);
    setError("");
  };

  // 3. Thêm hoặc cập nhật sản phẩm
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !price || !image.trim() || !description.trim()) {
      setError("Vui lòng nhập đầy đủ thông tin sản phẩm!");
      return;
    }

    if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
      setError("Giá sản phẩm phải lớn hơn 0!");
      return;
    }

    try {
      setLoading(true);

      const productData = {
        name: name.trim(),
        price: Number(price),
        image: image.trim(),
        description: description.trim(),
        category: category.trim(),
      };

      if (editingId !== null) {
        // Cập nhật sản phẩm
        const { error } = await supabase
          .from("Products")
          .update(productData)
          .eq("id", editingId);

        if (error) throw error;

        alert("Cập nhật sản phẩm thành công!");
      } else {
        // Thêm sản phẩm mới
        const { error } = await supabase.from("Products").insert([productData]);

        if (error) throw error;

        alert("Thêm sản phẩm thành công!");
      }

      resetForm();
      await getProducts();
    } catch (err) {
      setError("Có lỗi xảy ra: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // 4. Chọn sản phẩm để sửa
  const handleEdit = (product) => {
    setEditingId(product.id);
    setName(product.name || "");
    setPrice(product.price ?? "");
    setImage(product.image || "");
    setDescription(product.description || "");

    // Chuẩn hóa danh mục cũ để khớp với danh sách mới
    const currentCategory = categories.find(
      (item) => normalizeCategory(item) === normalizeCategory(product.category),
    );

    setCategory(currentCategory || "Bánh sinh nhật");

    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // 5. Xóa sản phẩm
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Bạn có chắc chắn muốn xóa sản phẩm này không?",
    );

    if (!confirmDelete) return;

    try {
      const { error } = await supabase.from("Products").delete().eq("id", id);

      if (error) throw error;

      alert("Xóa sản phẩm thành công!");

      if (editingId === id) {
        resetForm();
      }

      await getProducts();
    } catch (err) {
      alert("Không thể xóa sản phẩm: " + err.message);
    }
  };

  // 6. Tìm kiếm và lọc
  const filteredProducts = products.filter((product) => {
    const matchName = (product.name || "")
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchCategory =
      filterCategory === "Tất cả" ||
      normalizeCategory(product.category) === normalizeCategory(filterCategory);

    return matchName && matchCategory;
  });

  return (
    <div className="min-h-screen bg-white px-5 md:px-10 py-10">
      {/* FORM THÊM / SỬA */}
      <div className="bg-[#f2f2f2] rounded-md p-6 md:p-8">
        <h1 className="text-2xl font-semibold text-[#a15c48] mb-7">
          {editingId !== null ? "Cập nhật sản phẩm" : "Quản lý sản phẩm"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-2">
          {/* Tên */}
          <div className="grid grid-cols-1 md:grid-cols-[350px_1fr] gap-3 items-center">
            <label className="text-lg text-[#a15c48]">Tên Sản Phẩm</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tên Sản Phẩm..."
              className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-[#a15c48]"
              required
            />
          </div>

          {/* Giá */}
          <div className="grid grid-cols-1 md:grid-cols-[350px_1fr] gap-3 items-center">
            <label className="text-lg text-[#a15c48]">Giá Sản Phẩm</label>

            <input
              type="number"
              min="1"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Giá Sản Phẩm..."
              className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-[#a15c48]"
              required
            />
          </div>

          {/* Ảnh */}
          <div className="grid grid-cols-1 md:grid-cols-[350px_1fr] gap-3 items-center">
            <label className="text-lg text-[#a15c48]">Ảnh</label>

            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Nhập đường dẫn ảnh..."
              className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-[#a15c48]"
              required
            />
          </div>

          {/* Xem trước ảnh */}
          {image.trim() && (
            <div className="grid grid-cols-1 md:grid-cols-[350px_1fr] gap-3 items-center">
              <span></span>

              <img
                src={image}
                alt="Xem trước sản phẩm"
                className="w-32 h-32 object-cover rounded-md border"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                onLoad={(e) => {
                  e.currentTarget.style.display = "block";
                }}
              />
            </div>
          )}

          {/* Mô tả */}
          <div className="grid grid-cols-1 md:grid-cols-[350px_1fr] gap-3 items-center">
            <label className="text-lg text-[#a15c48]">Miêu tả sản phẩm</label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="2"
              placeholder="Nhập mô tả sản phẩm..."
              className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-[#a15c48] resize-y"
              required
            />
          </div>

          {/* Danh mục */}
          <div className="grid grid-cols-1 md:grid-cols-[350px_1fr] gap-3 items-center">
            <label className="text-lg text-[#a15c48]">Loại sản phẩm</label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full md:w-64 border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-[#a15c48]"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Lỗi */}
          {error && <p className="text-red-600 text-sm pt-3">{error}</p>}

          {/* Nút */}
          <div className="flex justify-end gap-3 pt-5">
            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-500 text-white px-8 py-3 rounded-md hover:bg-gray-600"
              >
                Hủy
              </button>
            )}

            <button
              type="submit"
              disabled={loading}
              className="bg-[#f0f0f0] text-black px-10 py-3 rounded-md hover:bg-[#a15c48] hover:text-white transition disabled:opacity-50"
            >
              {loading
                ? "Đang xử lý..."
                : editingId !== null
                  ? "Cập nhật"
                  : "Thêm"}
            </button>
          </div>
        </form>
      </div>

      {/* DANH SÁCH SẢN PHẨM */}
      <div className="mt-12">
        <h2 className="text-2xl font-semibold text-[#a15c48] mb-6">
          Danh sách sản phẩm ({filteredProducts.length})
        </h2>

        {/* Tìm kiếm và lọc */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm kiếm sản phẩm..."
            className="flex-1 border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-[#a15c48]"
          />

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="border border-gray-300 rounded-md px-4 py-3 outline-none"
          >
            <option value="Tất cả">Tất cả sản phẩm</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={getProducts}
            disabled={fetching}
            className="bg-[#a15c48] text-white px-6 py-3 rounded-md hover:bg-[#854532] disabled:opacity-50"
          >
            Làm mới
          </button>
        </div>

        {/* Danh sách */}
        {fetching ? (
          <p className="text-center py-10 text-gray-500">
            Đang tải sản phẩm...
          </p>
        ) : fetchError ? (
          <p className="text-center py-10 text-red-600">{fetchError}</p>
        ) : filteredProducts.length === 0 ? (
          <p className="text-center py-10 text-gray-500">
            Không tìm thấy sản phẩm nào.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-200">
              <thead className="bg-[#a15c48] text-white">
                <tr>
                  <th className="p-3 border">Ảnh</th>
                  <th className="p-3 border">Tên sản phẩm</th>
                  <th className="p-3 border">Giá</th>
                  <th className="p-3 border">Loại</th>
                  <th className="p-3 border">Mô tả</th>
                  <th className="p-3 border">Thao tác</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="text-center">
                    <td className="p-3 border">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-20 h-20 object-cover mx-auto rounded-md"
                        />
                      ) : (
                        "Chưa có ảnh"
                      )}
                    </td>

                    <td className="p-3 border font-medium">{product.name}</td>

                    <td className="p-3 border text-[#a15c48] font-semibold">
                      {Number(product.price).toLocaleString("vi-VN")}đ
                    </td>

                    <td className="p-3 border">{product.category}</td>

                    <td className="p-3 border max-w-52">
                      <p className="line-clamp-2">{product.description}</p>
                    </td>

                    <td className="p-3 border">
                      <div className="flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(product)}
                          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                        >
                          Sửa
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(product.id)}
                          className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
