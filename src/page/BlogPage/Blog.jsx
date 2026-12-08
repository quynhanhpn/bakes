import React, { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";

export function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBlogs();
  }, []);

  async function getBlogs() {
    setLoading(true);

    const { data, error } = await supabase
      .from("Blogs")
      .select("*")
      .eq("status", "published")
      .order("created_at", { ascending: false });

    if (error) {
      console.log("Lỗi lấy bài viết:", error.message);
    } else {
      setBlogs(data || []);
    }

    setLoading(false);
  }

  if (loading) {
    return <div className="text-center py-20">Đang tải bài viết...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-center mb-4">BAKES BLOG</h1>

      <p className="text-center text-gray-500 mb-12">
        Khám phá những câu chuyện và bí quyết làm bánh
      </p>

      {blogs.length === 0 ? (
        <p className="text-center text-gray-500">Chưa có bài viết nào.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              <img
                src={blog.image || "https://placehold.co/600x400"}
                alt={blog.title}
                className="w-full h-64 object-cover"
              />

              <div className="p-5">
                
                <p className="text-sm text-[#a95740] mb-2">{blog.category}</p>

                <h2 className="text-xl font-semibold mb-3">{blog.title}</h2>

                <p className="text-gray-500 line-clamp-3">{blog.description}</p>

                <p className="text-xs text-gray-400 mt-4">
                  {blog.created_at
                    ? new Date(blog.created_at).toLocaleDateString("vi-VN")
                    : ""}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
