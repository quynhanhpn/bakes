import React, { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaTimes,
  FaImage,
  FaNewspaper,
} from "react-icons/fa";

export function AdminBlog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Tin tức");
  const [status, setStatus] = useState("published");
  const [image, setImage] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");

  const categories = [
    "Tin tức",
    "Công thức làm bánh",
    "Kiến thức làm bánh",
    "Sự kiện",
    "Khuyến mãi",
  ];

  // Lấy danh sách bài viết
  useEffect(() => {
    fetchBlogs();
  }, []);

  async function fetchBlogs() {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("Blogs")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setBlogs(data || []);
    } catch (error) {
      console.log("Lỗi lấy bài blog:", error.message);
      alert("Không thể tải danh sách bài viết!");
    } finally {
      setLoading(false);
    }
  }

  // Chọn ảnh và xem trước
  function handleImageChange(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Vui lòng chọn file hình ảnh!");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Ảnh không được lớn hơn 5MB!");
      return;
    }

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  }

  // Đưa ảnh lên Supabase Storage
  async function uploadImage() {
    if (!imageFile) return image;

    const extension = imageFile.name.split(".").pop();
    const fileName = `${Date.now()}.${extension}`;
    const filePath = `blogs/${fileName}`;

    const { error } = await supabase.storage
      .from("blog-images")
      .upload(filePath, imageFile, {
        upsert: false,
      });

    if (error) throw error;

    const { data } = supabase.storage
      .from("blog-images")
      .getPublicUrl(filePath);

    return data.publicUrl;
  }

  // Reset form
  function resetForm() {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setContent("");
    setCategory("Tin tức");
    setStatus("published");
    setImage("");
    setImageFile(null);
    setPreview("");
  }

  // Mở form thêm
  function openCreateForm() {
    resetForm();
    setShowForm(true);
  }

  // Mở form sửa
  function openEditForm(blog) {
    setEditingId(blog.id);
    setTitle(blog.title || "");
    setDescription(blog.description || "");
    setContent(blog.content || "");
    setCategory(blog.category || "Tin tức");
    setStatus(blog.status || "published");
    setImage(blog.image || "");
    setPreview(blog.image || "");
    setImageFile(null);
    setShowForm(true);
  }

  // Thêm hoặc cập nhật bài viết
  async function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Vui lòng nhập tiêu đề và nội dung bài viết!");
      return;
    }

    try {
      setSaving(true);

      const imageUrl = await uploadImage();

      const blogData = {
        title: title.trim(),
        description: description.trim(),
        content: content.trim(),
        category,
        image: imageUrl,
        status,
      };

      let error;

      if (editingId !== null) {
        const result = await supabase
          .from("Blogs")
          .update(blogData)
          .eq("id", editingId);

        error = result.error;
      } else {
        const result = await supabase.from("Blogs").insert([blogData]);

        error = result.error;
      }

      if (error) throw error;

      alert(
        editingId !== null
          ? "Cập nhật bài viết thành công!"
          : "Thêm bài viết thành công!",
      );

      setShowForm(false);
      resetForm();
      await fetchBlogs();
    } catch (error) {
      console.log("Lỗi lưu bài viết:", error.message);
      alert("Không thể lưu bài viết: " + error.message);
    } finally {
      setSaving(false);
    }
  }

  // Xóa bài viết
  async function handleDelete(id) {
    const confirmed = window.confirm("Bạn có chắc chắn muốn xóa bài viết này?");

    if (!confirmed) return;

    try {
      const { error } = await supabase.from("Blogs").delete().eq("id", id);

      if (error) throw error;

      setBlogs((prev) => prev.filter((blog) => blog.id !== id));
      alert("Đã xóa bài viết!");
    } catch (error) {
      console.log("Lỗi xóa bài viết:", error.message);
      alert("Không thể xóa bài viết!");
    }
  }

  // Tìm kiếm bài viết
  const filteredBlogs = blogs.filter((blog) =>
    String(blog.title || "")
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-[#F8F7F4] p-5 md:p-8 space-y-7 text-[#49372C]">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-sm text-[#A18C7E] mb-2">BAKES / BLOG</p>

          <h1 className="text-3xl font-semibold text-[#5B4233]">
            Quản lý Blog
          </h1>

          <p className="text-sm text-[#777777] mt-2">
            Tạo và quản lý các bài viết trên website BAKES.
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-[#634B3C] text-white rounded-xl hover:bg-[#513B2F] transition-all duration-300 shadow-sm"
        >
          <FaPlus size={13} />
          Thêm bài viết
        </button>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-xl p-6 border border-[#EAE5DE] shadow-sm">
          <p className="text-sm text-[#777777]">Tổng bài viết</p>

          <h2 className="text-3xl font-semibold text-[#604735] mt-3">
            {loading ? "..." : blogs.length}
          </h2>
        </div>

        <div className="bg-white rounded-xl p-6 border border-[#EAE5DE] shadow-sm">
          <p className="text-sm text-[#777777]">Đã đăng</p>

          <h2 className="text-3xl font-semibold text-[#188344] mt-3">
            {loading
              ? "..."
              : blogs.filter((blog) => blog.status === "published").length}
          </h2>
        </div>

        <div className="bg-white rounded-xl p-6 border border-[#EAE5DE] shadow-sm">
          <p className="text-sm text-[#777777]">Bản nháp</p>

          <h2 className="text-3xl font-semibold text-[#987000] mt-3">
            {loading
              ? "..."
              : blogs.filter((blog) => blog.status === "draft").length}
          </h2>
        </div>
      </div>

      {/* BLOG LIST */}
      <div className="bg-white rounded-xl border border-[#EAE5DE] shadow-sm overflow-hidden">
        <div className="p-5 border-b border-[#EAE5DE]">
          <div className="relative w-full md:max-w-sm">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999999]" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm kiếm bài viết..."
              className="w-full pl-11 pr-4 py-3 border border-[#E5DED5] rounded-lg outline-none focus:border-[#8B6B54] focus:ring-2 focus:ring-[#F3EDE6] transition"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FAF7F3] text-[#756B63]">
              <tr>
                <th className="px-5 py-4 font-medium">Bài viết</th>
                <th className="px-5 py-4 font-medium">Danh mục</th>
                <th className="px-5 py-4 font-medium whitespace-nowrap">
                  Ngày tạo
                </th>
                <th className="px-5 py-4 font-medium">Trạng thái</th>
                <th className="px-5 py-4 text-center font-medium">Thao tác</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-12 text-[#999999]">
                    Đang tải bài viết...
                  </td>
                </tr>
              ) : filteredBlogs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-12 text-[#999999]">
                    <FaNewspaper className="mx-auto text-3xl mb-3" />
                    Chưa có bài viết nào
                  </td>
                </tr>
              ) : (
                filteredBlogs.map((blog) => (
                  <tr
                    key={blog.id}
                    className="border-t border-[#F0ECE6] hover:bg-[#FCFAF7] transition-colors"
                  >
                    <td className="px-5 py-4 min-w-[260px]">
                      <div className="flex items-center gap-3">
                        {blog.image ? (
                          <img
                            src={blog.image}
                            alt={blog.title}
                            className="w-16 h-14 object-cover rounded-lg border border-[#EAE5DE]"
                          />
                        ) : (
                          <div className="w-16 h-14 bg-[#F3EDE6] rounded-lg flex items-center justify-center text-[#755642]">
                            <FaImage />
                          </div>
                        )}

                        <div>
                          <p className="font-medium text-[#604735] line-clamp-2">
                            {blog.title}
                          </p>

                          <p className="text-xs text-[#999999] mt-1 line-clamp-1">
                            {blog.description}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-[#777777] whitespace-nowrap">
                      {blog.category}
                    </td>

                    <td className="px-5 py-4 text-[#777777] whitespace-nowrap">
                      {blog.created_at
                        ? new Date(blog.created_at).toLocaleDateString("vi-VN")
                        : "--"}
                    </td>

                    {/* TRẠNG THÁI */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center justify-center whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium leading-5 ${
                          blog.status === "published"
                            ? "bg-[#E2F4E8] text-[#188344]"
                            : "bg-[#FFF5CC] text-[#987000]"
                        }`}
                      >
                        {blog.status === "published" ? "Đã đăng" : "Bản nháp"}
                      </span>
                    </td>

                    {/* THAO TÁC */}
                    <td className="px-5 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => openEditForm(blog)}
                          className="w-9 h-9 flex items-center justify-center bg-[#F3EDE6] text-[#755642] rounded-lg hover:bg-[#EAE0D6] transition"
                          title="Chỉnh sửa"
                        >
                          <FaEdit size={15} />
                        </button>

                        <button
                          onClick={() => handleDelete(blog.id)}
                          className="w-9 h-9 flex items-center justify-center bg-[#FCEAEA] text-[#B64A4A] rounded-lg hover:bg-[#F7DADA] transition"
                          title="Xóa"
                        >
                          <FaTrash size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-4 border-t border-[#EAE5DE] text-sm text-[#888888]">
          Hiển thị {filteredBlogs.length} / {blogs.length} bài viết
        </div>
      </div>

      {/* FORM THÊM / SỬA */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-xl border border-[#EAE5DE]">
            {/* FORM HEADER */}
            <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-5 border-b border-[#EAE5DE]">
              <div>
                <h2 className="text-xl font-semibold text-[#5B4233]">
                  {editingId !== null
                    ? "Chỉnh sửa bài viết"
                    : "Thêm bài viết mới"}
                </h2>

                <p className="text-sm text-[#999999] mt-1">
                  Nhập thông tin bài viết bên dưới.
                </p>
              </div>

              <button
                onClick={() => {
                  setShowForm(false);
                  resetForm();
                }}
                className="w-9 h-9 rounded-lg bg-[#F5F0EA] text-[#755642] flex items-center justify-center hover:bg-[#EAE0D6] transition"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* TIÊU ĐỀ */}
              <div>
                <label className="block text-sm font-medium text-[#5B4233] mb-2">
                  Tiêu đề bài viết *
                </label>

                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Nhập tiêu đề bài viết..."
                  className="w-full border border-[#E5DED5] rounded-lg px-4 py-3 outline-none focus:border-[#8B6B54] focus:ring-2 focus:ring-[#F3EDE6] transition"
                  required
                />
              </div>

              {/* MÔ TẢ */}
              <div>
                <label className="block text-sm font-medium text-[#5B4233] mb-2">
                  Mô tả ngắn
                </label>

                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="3"
                  placeholder="Nhập mô tả bài viết..."
                  className="w-full border border-[#E5DED5] rounded-lg px-4 py-3 outline-none focus:border-[#8B6B54] focus:ring-2 focus:ring-[#F3EDE6] transition resize-none"
                />
              </div>

              {/* DANH MỤC VÀ TRẠNG THÁI */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5B4233] mb-2">
                    Danh mục
                  </label>

                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-[#E5DED5] rounded-lg px-4 py-3 outline-none focus:border-[#8B6B54] bg-white transition"
                  >
                    {categories.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#5B4233] mb-2">
                    Trạng thái
                  </label>

                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full border border-[#E5DED5] rounded-lg px-4 py-3 outline-none focus:border-[#8B6B54] bg-white transition"
                  >
                    <option value="published">Đăng bài</option>
                    <option value="draft">Lưu bản nháp</option>
                  </select>
                </div>
              </div>

              {/* ẢNH BÌA */}
              <div>
                <label className="block text-sm font-medium text-[#5B4233] mb-2">
                  Ảnh bìa
                </label>

                <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#DED5CB] rounded-xl p-6 cursor-pointer hover:border-[#8B6B54] hover:bg-[#FCFAF7] transition">
                  <FaImage className="text-3xl text-[#755642] mb-3" />

                  <span className="text-sm text-[#777777]">
                    Nhấn để chọn ảnh (tối đa 5MB)
                  </span>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>

                {preview && (
                  <div className="mt-4">
                    <img
                      src={preview}
                      alt="Ảnh xem trước"
                      className="w-full max-h-64 object-cover rounded-xl border border-[#EAE5DE]"
                    />
                  </div>
                )}
              </div>

              {/* NỘI DUNG */}
              <div>
                <label className="block text-sm font-medium text-[#5B4233] mb-2">
                  Nội dung bài viết *
                </label>

                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows="10"
                  placeholder="Nhập nội dung bài viết..."
                  className="w-full border border-[#E5DED5] rounded-lg px-4 py-3 outline-none focus:border-[#8B6B54] focus:ring-2 focus:ring-[#F3EDE6] transition resize-y"
                  required
                />
              </div>

              {/* BUTTON */}
              <div className="flex justify-end gap-3 pt-4 border-t border-[#EAE5DE]">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    resetForm();
                  }}
                  className="px-5 py-3 border border-[#E5DED5] rounded-lg text-[#777777] hover:bg-[#F8F7F4] transition"
                >
                  Hủy
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-3 bg-[#634B3C] text-white rounded-lg hover:bg-[#513B2F] transition disabled:opacity-50"
                >
                  {saving
                    ? "Đang lưu..."
                    : editingId !== null
                      ? "Lưu thay đổi"
                      : "Lưu bài viết"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
