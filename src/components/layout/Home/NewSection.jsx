import React, { useEffect, useState } from "react";
import { supabase } from "../../../supabaseClient";

export function NewsSection() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Lấy bài viết từ Supabase
  useEffect(() => {
    const fetchBlogs = async () => {
      const { data, error } = await supabase
        .from("Blogs")
        .select("*")
        .eq("status", "published")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Lỗi lấy tin tức:", error);
      } else {
        setBlogs(data || []);
      }

      setLoading(false);
    };

    fetchBlogs();
  }, []);

  return (
    <section className="py-16 overflow-hidden">
      {/* Tiêu đề */}
      <div className="px-6 md:px-10 mb-12">
        <h2 className="text-3xl md:text-5xl font-serif text-[#222]">
          Tin tức “nóng hổi”
        </h2>
      </div>

      {/* Danh sách bài viết */}
      {loading ? (
        <p className="px-6">Đang tải tin tức...</p>
      ) : blogs.length === 0 ? (
        <p className="px-6">Chưa có bài viết nào.</p>
      ) : (
        <div className="flex gap-5 overflow-x-auto px-6 md:px-10 pb-6 snap-x snap-mandatory scrollbar-hide">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="flex-shrink-0 w-[85%] sm:w-[65%] md:w-[40%] lg:w-[28%] snap-start"
            >
              {/* Ảnh */}
              <div className="w-full aspect-[1.7/1] overflow-hidden rounded-xl">
                <img
                  src={blog.image || "https://placehold.co/800x450"}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Nội dung */}
              <div className="mt-6">
                {blog.category && (
                  <p className="text-xs tracking-widest uppercase text-gray-500 mb-2">
                    {blog.category}
                  </p>
                )}

                <h3 className="font-serif text-xl md:text-2xl text-[#222] mb-4">
                  {blog.title}
                </h3>

                <p className="text-sm md:text-base text-gray-700 leading-relaxed line-clamp-3">
                  {blog.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
