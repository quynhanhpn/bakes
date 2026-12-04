import React from 'react'

export function AboutSection({
  variant,
  title,
  columns,
  description,
  image,
  className = "",
}) {
  return (
    <section className={`py-16 ${className}`}>
      {/* Giao diện 1: Hai cột văn bản */}
      {variant === "text" && (
        <div>
          <h2 className="text-xl text-[#a95740] mb-10">{title}</h2>

          <div className="grid grid-cols-2 gap-10">
            {columns.map((column, index) => (
              <div key={index} className="space-y-6">
                {column.map((paragraph, i) => (
                  <p key={i} className="text-lg text-[#a95740]">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Giao diện 2: Văn bản + hình ảnh */}
      {variant === "image-right" && (
        <div className="flex items-center gap-12">
          <div className="w-1/2">
            <h2 className="text-2xl text-[#a95740] mb-8">{title}</h2>

            <p className="text-lg text-[#a95740] leading-relaxed">
              {description}
            </p>
          </div>

          <div className="w-1/2">
            <img
              src={image}
              alt={title}
              className="w-full h-[595px] object-cover"
            />
          </div>
        </div>
      )}

      {/* Giao diện 3: Hình bên trái, chữ bên phải */}
      {variant === "image-left" && (
        <div className="flex items-center gap-12">
          {/* Hình ảnh bên trái */}
          <div className="w-1/2">
            <img
              src={image}
              alt={title}
              className="w-full h-[595px] object-cover"
            />
          </div>

          {/* Nội dung bên phải */}
          <div className="w-1/2">
            <h2 className="text-2xl text-[#a95740] mb-8">{title}</h2>

            <p className="text-lg text-[#a95740] leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

