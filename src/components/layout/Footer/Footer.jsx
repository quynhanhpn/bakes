import React from "react";

export function Footer() {
  return (
    <footer className="w-full font-sans text-[#a84f38]">
      {/* FOOTER TOP */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1.05fr]">
        {/* LEFT CONTENT */}
        <div className="bg-[#f7f2ef] px-7 md:px-9 pt-10 pb-6">
          {/* LOGO */}
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight mb-20">
            BAKES
          </h1>

          {/* INFORMATION */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 text-sm leading-[1.65]">
            {/* ABOUT */}
            <div>
              <h3 className="text-xs font-medium uppercase mb-4">VỀ BAKES</h3>

              <p>
                Một tiệm bánh ngọt Pháp. Bakes tin rằng bánh ngọt nên giống như
                tình yêu: thú vị, chu đáo và trung thực.
              </p>

              <p className="mt-4">Còn lại chỉ là bao bì.</p>
            </div>

            {/* CONTACT */}
            <div>
              <h3 className="text-xs font-medium uppercase mb-4">
                DỊCH VỤ KHÁCH HÀNG
              </h3>

              <p>Hotline: +84 902 77 42 44</p>
              <p>Đối tác thương hiệu: +84 909 55 88 49</p>
              <p>(Thứ 2 - Thứ 6, 09:00 - 18:00)</p>
              <p>Email: team@bakes-saigon.com</p>
            </div>

            {/* LOCATIONS */}
            <div>
              <h3 className="text-xs font-medium uppercase mb-4">
                ĐẾN THĂM BAKES
              </h3>

              <div className="mb-5">
                <p className="font-medium">Bakes Thảo Điền</p>
                <p>Tiệm Bánh Mặn, Ngọt, Bistro và Bar</p>
                <p>16 Thảo Điền, Quận 2, TP.HCM</p>
              </div>

              <div>
                <p className="font-medium">Bakes Hồ Con Rùa</p>
                <p>Tiệm Bánh Mặn và Ngọt</p>
                <p>47 Trần Cao Vân, Quận 3, TP.HCM</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT - BAKES CLUB */}
        <div className="bg-[#ad4425] text-white px-8 lg:px-9 py-12 lg:py-16 flex flex-col justify-center min-h-[380px]">
          <h2 className="text-2xl md:text-3xl font-semibold mb-7">
            Tham Gia Bakes Club
          </h2>

          <p className="text-xl md:text-2xl lg:text-[34px] leading-[1.5] font-light">
            Đăng ký để nhận tin tức và ưu đãi đặc biệt chỉ dành cho thành viên
            câu lạc bộ của chúng tôi.
          </p>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="bg-[#eeecec] px-7 md:px-9 py-5 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* SOCIAL */}
        <div className="flex items-center gap-6 text-[#858585] text-lg">
          <a href="#" aria-label="Facebook" className="hover:text-[#ad4425]">
            <i className="fa-brands fa-facebook-f"></i>
          </a>

          <a href="#" aria-label="TikTok" className="hover:text-[#ad4425]">
            <i className="fa-brands fa-tiktok"></i>
          </a>

          <a href="#" aria-label="Instagram" className="hover:text-[#ad4425]">
            <i className="fa-brands fa-instagram"></i>
          </a>

          <a href="#" aria-label="YouTube" className="hover:text-[#ad4425]">
            <i className="fa-brands fa-youtube"></i>
          </a>
        </div>

        {/* COPYRIGHT */}
        <p className="text-[#858585] text-sm tracking-wide">
          © BAKES SAIGON 2023.
        </p>
      </div>
    </footer>
  );
}
