import React from "react";

export function Footer() {
  return (
    <footer className="w-full font-sans text-[#252525]">
      {/* FOOTER TOP */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1.05fr]">
        {/* LEFT CONTENT */}
        <div className="bg-[#F3F3F1] px-7 md:px-9 pt-10 pb-10">
          {/* LOGO */}
          <h1
            className="
            text-5xl md:text-6xl
            font-semibold tracking-tight
            mb-16 md:mb-20
            text-[#252525]
          "
          >
            BAKES
          </h1>

          {/* INFORMATION */}
          <div
            className="
            grid grid-cols-1 md:grid-cols-3
            gap-8 lg:gap-10
            text-sm leading-[1.8]
            text-[#555555]
          "
          >
            {/* ABOUT */}
            <div>
              <h3
                className="
                text-xs font-semibold
                tracking-[0.16em]
                uppercase mb-5
                text-[#252525]
              "
              >
                VỀ BAKES
              </h3>

              <p>
                Một tiệm bánh ngọt Pháp. Bakes tin rằng bánh ngọt nên giống như
                tình yêu: thú vị, chu đáo và trung thực.
              </p>

              <p className="mt-4">Còn lại chỉ là bao bì.</p>
            </div>

            {/* CONTACT */}
            <div>
              <h3
                className="
                text-xs font-semibold
                tracking-[0.16em]
                uppercase mb-5
                text-[#252525]
              "
              >
                DỊCH VỤ KHÁCH HÀNG
              </h3>

              <p>Hotline: +84 902 77 42 44</p>
              <p>Đối tác thương hiệu: +84 909 55 88 49</p>
              <p>(Thứ 2 - Thứ 6, 09:00 - 18:00)</p>
              <p className="mt-2">Email: team@bakes-saigon.com</p>
            </div>

            {/* LOCATIONS */}
            <div>
              <h3
                className="
                text-xs font-semibold
                tracking-[0.16em]
                uppercase mb-5
                text-[#252525]
              "
              >
                ĐẾN THĂM BAKES
              </h3>

              <div className="mb-5">
                <p className="font-semibold text-[#252525]">Bakes Thảo Điền</p>
                <p>Tiệm Bánh Mặn, Ngọt, Bistro và Bar</p>
                <p>16 Thảo Điền, Quận 2, TP.HCM</p>
              </div>

              <div>
                <p className="font-semibold text-[#252525]">Bakes Hồ Con Rùa</p>
                <p>Tiệm Bánh Mặn và Ngọt</p>
                <p>47 Trần Cao Vân, Quận 3, TP.HCM</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT - BAKES CLUB */}
        <div
          className="
          bg-[#DFDFDC]
          text-[#303030]
          px-8 lg:px-10
          py-12 lg:py-16
          flex flex-col justify-center
          min-h-[380px]
        "
        >
          <p
            className="
            text-xs tracking-[0.25em]
            uppercase text-[#777777]
            mb-5
          "
          >
            BAKES COMMUNITY
          </p>

          <h2
            className="
            text-2xl md:text-3xl
            font-serif font-normal
            mb-7
          "
          >
            Tham Gia Bakes Club
          </h2>

          <p
            className="
            text-xl md:text-2xl
            lg:text-[32px]
            leading-[1.5]
            font-light
            text-[#454545]
          "
          >
            Đăng ký để nhận tin tức và ưu đãi đặc biệt chỉ dành cho thành viên
            câu lạc bộ của chúng tôi.
          </p>

          <div
            className="
            mt-10
            flex items-center
            border-b border-[#888888]
            pb-3
            max-w-md
          "
          >
            <input
              type="email"
              placeholder="Địa chỉ email của bạn"
              className="
                w-full bg-transparent
                outline-none
                text-sm text-[#252525]
                placeholder:text-[#777777]
              "
            />

            <button
              type="button"
              className="
                text-xs tracking-[0.15em]
                font-semibold
                text-[#252525]
                hover:text-[#777777]
                transition
                whitespace-nowrap
              "
            >
              ĐĂNG KÝ →
            </button>
          </div>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div
        className="
        bg-[#30302F]
        px-7 md:px-9
        py-6
        flex flex-col md:flex-row
        justify-between items-center
        gap-5
      "
      >
        {/* SOCIAL */}
        <div
          className="
          flex items-center gap-7
          text-[#F3F3F1] text-lg
        "
        >
          <a
            href="#"
            aria-label="Facebook"
            className="hover:text-[#BDBDB8] hover:-translate-y-1 transition duration-300"
          >
            <i className="fa-brands fa-facebook-f"></i>
          </a>

          <a
            href="#"
            aria-label="TikTok"
            className="hover:text-[#BDBDB8] hover:-translate-y-1 transition duration-300"
          >
            <i className="fa-brands fa-tiktok"></i>
          </a>

          <a
            href="#"
            aria-label="Instagram"
            className="hover:text-[#BDBDB8] hover:-translate-y-1 transition duration-300"
          >
            <i className="fa-brands fa-instagram"></i>
          </a>

          <a
            href="#"
            aria-label="YouTube"
            className="hover:text-[#BDBDB8] hover:-translate-y-1 transition duration-300"
          >
            <i className="fa-brands fa-youtube"></i>
          </a>
        </div>

        {/* COPYRIGHT */}
        <p
          className="
          text-[#D0D0CC]
          text-xs tracking-[0.15em]
        "
        >
          © BAKES SAIGON 2023.
        </p>
      </div>
    </footer>
  );
}

