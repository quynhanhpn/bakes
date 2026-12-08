import React, { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";
import { FaPlus, FaSearch, FaEdit, FaTrash, FaTimes } from "react-icons/fa";

export function AdminProduct() {
  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Bánh sinh nhật");

  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("Tất cả");
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const categories = [
    "Bánh sinh nhật",
    "Bánh ngọt",
    "Bánh nướng",
    "Đồ uống",
    "Quà tặng",
  ];

  // Lấy danh sách sản phẩm
  const getProducts = async () => {
    try {
      setFetching(true);

      const { data, error } = await supabase
        .from("Products")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setProducts(data || []);
    } catch (err) {
      alert("Lỗi tải sản phẩm: " + err.message);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  // Tạo ảnh xem trước
  useEffect(() => {
    if (!imageFile) {
      setImagePreview(image || "");
      return;
    }

    const previewUrl = URL.createObjectURL(imageFile);

    setImagePreview(previewUrl);

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [imageFile, image]);

  // Reset form
  const resetForm = () => {
    setName("");
    setPrice("");
    setImage("");
    setImageFile(null);
    setImagePreview("");
    setDescription("");
    setCategory("Bánh sinh nhật");
    setEditingId(null);
    setShowForm(false);
  };

  // Upload ảnh lên Supabase Storage
  const uploadImage = async (file) => {
    const fileName = `${Date.now()}-${file.name.replace(
      /[^a-zA-Z0-9.-]/g,
      "-",
    )}`;

    const { error } = await supabase.storage
      .from("product-images")
      .upload(fileName, file, {
        contentType: file.type,
        upsert: false,
      });

    if (error) throw error;

    const { data } = supabase.storage
      .from("product-images")
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  // Thêm và cập nhật sản phẩm
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !price || !description.trim()) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    if (editingId === null && !imageFile) {
      alert("Vui lòng chọn hình ảnh sản phẩm!");
      return;
    }

    if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
      alert("Giá sản phẩm không hợp lệ!");
      return;
    }

    // Kiểm tra file ảnh
    if (imageFile) {
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

      if (!allowedTypes.includes(imageFile.type)) {
        alert("Chỉ chấp nhận ảnh JPG, PNG hoặc WEBP!");
        return;
      }

      if (imageFile.size > 5 * 1024 * 1024) {
        alert("Ảnh không được vượt quá 5MB!");
        return;
      }
    }

    try {
      setLoading(true);

      // Giữ ảnh cũ nếu không chọn ảnh mới
      let imageUrl = image;

      // Upload ảnh mới nếu có
      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }

      const productData = {
        name: name.trim(),
        price: Number(price),
        image: imageUrl,
        description: description.trim(),
        category,
      };

      // Cập nhật sản phẩm
      if (editingId !== null) {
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
      alert("Lỗi: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Chỉnh sửa sản phẩm
  const handleEdit = (product) => {
    setEditingId(product.id);
    setName(product.name || "");
    setPrice(product.price ?? "");
    setImage(product.image || "");
    setImageFile(null);
    setImagePreview(product.image || "");
    setDescription(product.description || "");
    setCategory(product.category || "Bánh sinh nhật");
    setShowForm(true);
  };

  // Xóa sản phẩm
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
      return;
    }

    try {
      const { error } = await supabase.from("Products").delete().eq("id", id);

      if (error) throw error;

      if (editingId === id) {
        resetForm();
      }

      alert("Xóa sản phẩm thành công!");

      await getProducts();
    } catch (err) {
      alert("Lỗi xóa sản phẩm: " + err.message);
    }
  };

  // Tìm kiếm và lọc sản phẩm
  const filteredProducts = products.filter((product) => {
    const matchName = product.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      filterCategory === "Tất cả" ||
      product.category?.trim().toLowerCase() === filterCategory.toLowerCase();

    return matchName && matchCategory;
  });

  // Định dạng tiền
  const money = (value) => Number(value || 0).toLocaleString("vi-VN") + "đ";

  return (
    <div className="min-h-screen bg-[#F8F7F4] p-5 md:p-8 space-y-7 text-[#49372C]">
      {/* HEADER */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <p className="text-sm text-[#A18C7E] mb-2">BAKES / PRODUCTS</p>

          <h1 className="text-3xl font-semibold text-[#5B4233]">
            Quản lý sản phẩm
          </h1>

          <p className="text-sm text-[#777777] mt-2">
            Quản lý danh sách sản phẩm của cửa hàng.
          </p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="flex items-center gap-2 px-5 py-3 bg-[#634B3C] text-white rounded-xl hover:bg-[#513B2F] transition-all duration-300 shadow-sm"
        >
          <FaPlus size={13} />
          Thêm sản phẩm
        </button>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="bg-white border border-[#EAE5DE] rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#777777]">Tổng số sản phẩm</p>

              <div className="flex items-end gap-2 mt-3">
                <span className="text-3xl font-semibold text-[#604735]">
                  {fetching ? "..." : products.length}
                </span>

                <span className="text-sm text-[#999999] mb-1">sản phẩm</span>
              </div>
            </div>

            <div className="w-12 h-12 rounded-xl bg-[#F3EDE6] text-[#755642] flex items-center justify-center text-xl">
              <FaPlus />
            </div>
          </div>
        </div>
      </div>

      {/* FORM */}
      {showForm && (
        <div className="bg-white border border-[#EAE5DE] rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="font-semibold text-lg text-[#5B4233]">
                {editingId !== null ? "Cập nhật sản phẩm" : "Thêm sản phẩm mới"}
              </h2>

              <p className="text-sm text-[#999999] mt-1">
                Nhập thông tin sản phẩm bên dưới.
              </p>
            </div>

            <button
              onClick={resetForm}
              type="button"
              className="w-9 h-9 rounded-lg bg-[#F5F0EA] flex items-center justify-center text-[#755642] hover:bg-[#EAE0D6] transition"
            >
              <FaTimes />
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {/* TÊN */}
            <div>
              <label className="block text-sm font-medium text-[#5B4233] mb-2">
                Tên sản phẩm
              </label>

              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nhập tên sản phẩm"
                className="w-full border border-[#E5DED5] rounded-lg p-3 outline-none focus:border-[#8B6B54] focus:ring-2 focus:ring-[#F3EDE6] transition"
                required
              />
            </div>

            {/* GIÁ */}
            <div>
              <label className="block text-sm font-medium text-[#5B4233] mb-2">
                Giá bán
              </label>

              <input
                type="number"
                min="1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Nhập giá bán"
                className="w-full border border-[#E5DED5] rounded-lg p-3 outline-none focus:border-[#8B6B54] focus:ring-2 focus:ring-[#F3EDE6] transition"
                required
              />
            </div>

            {/* CHỌN ẢNH */}
            <div>
              <label className="block text-sm font-medium text-[#5B4233] mb-2">
                Hình ảnh sản phẩm
              </label>

              <input
                type="file"
                accept="image/png, image/jpeg, image/webp"
                onChange={(e) => {
                  const file = e.target.files[0];

                  if (file) {
                    setImageFile(file);
                  }
                }}
                className="w-full border border-[#E5DED5] rounded-lg p-3 outline-none focus:border-[#8B6B54] transition file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-gray-100 file:text-gray-700 file:font-medium file:cursor-pointer"
              />

              <p className="text-xs text-gray-400 mt-2">
                JPG, PNG, WEBP - Tối đa 5MB.
              </p>
            </div>

            {/* DANH MỤC */}
            <div>
              <label className="block text-sm font-medium text-[#5B4233] mb-2">
                Danh mục
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-[#E5DED5] rounded-lg p-3 outline-none focus:border-[#8B6B54] focus:ring-2 focus:ring-[#F3EDE6] transition bg-white"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* MÔ TẢ */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-[#5B4233] mb-2">
                Mô tả
              </label>

              <textarea
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Nhập mô tả sản phẩm..."
                className="w-full border border-[#E5DED5] rounded-lg p-3 outline-none focus:border-[#8B6B54] focus:ring-2 focus:ring-[#F3EDE6] transition resize-none"
                required
              />
            </div>

            {/* XEM TRƯỚC ẢNH */}
            {imagePreview && (
              <div className="md:col-span-2">
                <p className="text-sm font-medium text-[#5B4233] mb-2">
                  Xem trước hình ảnh
                </p>

                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-32 h-32 rounded-xl object-cover border border-[#EAE5DE]"
                />
              </div>
            )}

            {/* BUTTON */}
            <div className="md:col-span-2 flex justify-end gap-3 pt-3 border-t border-[#F0ECE6]">
              <button
                type="button"
                onClick={resetForm}
                disabled={loading}
                className="px-5 py-2.5 border border-[#E5DED5] rounded-lg text-[#777777] hover:bg-[#F8F7F4] transition disabled:opacity-50"
              >
                Hủy
              </button>

              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 bg-[#634B3C] text-white rounded-lg hover:bg-[#513B2F] transition disabled:opacity-50"
              >
                {loading
                  ? "Đang xử lý..."
                  : editingId !== null
                    ? "Cập nhật"
                    : "Lưu sản phẩm"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SEARCH */}
      <div className="bg-white border border-[#EAE5DE] rounded-xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999999]" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm kiếm sản phẩm..."
              className="w-full border border-[#E5DED5] rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#8B6B54] transition"
            />
          </div>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="border border-[#E5DED5] rounded-lg px-4 py-3 outline-none focus:border-[#8B6B54] bg-white text-[#49372C]"
          >
            <option value="Tất cả">Tất cả danh mục</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* PRODUCT LIST */}
      <div className="bg-white border border-[#EAE5DE] rounded-xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-[#EAE5DE]">
          <h2 className="font-semibold text-[#5B4233]">
            Danh sách sản phẩm
            <span className="text-[#999999] font-normal ml-2">
              ({filteredProducts.length})
            </span>
          </h2>

          <p className="text-sm text-[#999999] mt-1">
            Thông tin các sản phẩm đang được quản lý.
          </p>
        </div>

        {fetching ? (
          <div className="py-16 text-center text-[#999999]">
            Đang tải sản phẩm...
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-16 text-center text-[#999999]">
            Không tìm thấy sản phẩm.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#FAF7F3] text-[#756B63]">
                <tr>
                  <th className="p-4 font-medium whitespace-nowrap">
                    Sản phẩm
                  </th>

                  <th className="p-4 font-medium whitespace-nowrap">
                    Danh mục
                  </th>

                  <th className="p-4 font-medium whitespace-nowrap">Giá bán</th>

                  <th className="p-4 font-medium">Mô tả</th>

                  <th className="p-4 text-center font-medium">Thao tác</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-t border-[#F0ECE6] hover:bg-[#FCFAF7] transition-colors"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3 min-w-[190px]">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 rounded-lg object-cover border border-[#EAE5DE]"
                        />

                        <span className="font-medium text-[#604735]">
                          {product.name}
                        </span>
                      </div>
                    </td>

                    <td className="p-4 text-[#777777] whitespace-nowrap">
                      {product.category}
                    </td>

                    <td className="p-4 font-semibold text-[#604735] whitespace-nowrap">
                      {money(product.price)}
                    </td>

                    <td className="p-4 text-[#888888] max-w-[220px]">
                      <p className="line-clamp-2">{product.description}</p>
                    </td>

                    <td className="p-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(product)}
                          className="p-2.5 bg-[#F3EDE6] text-[#755642] rounded-lg hover:bg-[#EAE0D6] transition"
                          title="Chỉnh sửa"
                        >
                          <FaEdit />
                        </button>

                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-2.5 bg-[#FCEAEA] text-[#B64A4A] rounded-lg hover:bg-[#F7DADA] transition"
                          title="Xóa"
                        >
                          <FaTrash />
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
