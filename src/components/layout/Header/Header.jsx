import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../../constant";
import { FaShoppingCart, FaUser } from "react-icons/fa";

export function Header() {
  return (
    <header className="w-full h-[95px] bg-white">
      <nav className="w-full max-w-[1660px] h-full mx-auto flex items-center justify-between px-25">
        {/* Logo */}
        <Link
          to={ROUTES.HOME}
          className="text-[#a95740] text-[48px] font-light tracking-[12px] whitespace-nowrap"
        >
          BAKES
        </Link>

        {/* Danh sách menu */}
        <div className="flex items-center gap-9 text-[15px] font-normal tracking-[1px] text-[#a00000] whitespace-nowrap ">
          {/* <Link
            to={ROUTES.PRODUCT}
            className="hover:text-[#a95740] transition-colors"
          >
            QUÀ TẾT DOANH NGHIỆP
          </Link> */}

          <div className="relative group">
            <Link
              to={ROUTES.PRODUCT}
              className="hover:text-[#a95740] transition-colors"
            >
              BÁNH CHO MỌI DỊP
            </Link>

            <div className="bg-white hidden group-hover:block absolute top-full left-0 w-64 p-6 z-50">
              <div className="flex flex-col">
                <Link to={`${ROUTES.PRODUCT}?category=Bánh sinh nhật`}>
                  BÁNH SINH NHẬT
                </Link>
                <Link to={`${ROUTES.PRODUCT}?category= Bánh nướng`}>
                  BÁNH NƯỚNG MỖI NGÀY
                </Link>
              </div>
            </div>
          </div>

          {/* <Link
            to={ROUTES.PROFILE}
            className="hover:text-[#a95740] transition-colors"
          >
            THAM GIA BAKES CLUB
          </Link> */}

          <Link
            to={ROUTES.BLOG}
            className="hover:text-[#a95740] transition-colors"
          >
            BLOG
          </Link>

          <Link
            to={ROUTES.HOME}
            className="hover:text-[#a95740] transition-colors"
          >
            VỀ BAKES
          </Link>

          {/* Ngôn ngữ */}
          <Link to={ROUTES.HOME} className="hover:text-[#a95740]">
            VN
          </Link>

          <Link to={ROUTES.HOME} className="hover:text-[#a95740]">
            EN
          </Link>

          {/* Icon User */}
          <Link
            to={ROUTES.LOGIN}
            title="Đăng nhập"
            className="text-[#a95740] hover:text-[#8b0000] transition-colors"
          >
            <FaUser size={23} />
          </Link>

          {/* Icon Giỏ hàng */}
          <Link
            to={ROUTES.CART}
            title="Giỏ hàng"
            className="text-[#a95740] hover:text-[#8b0000] transition-colors"
          >
            <FaShoppingCart size={25} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
