import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../../constant";

import {
  FaShoppingCart,
  FaUser,
  FaSignOutAlt,
  FaChevronDown,
} from "react-icons/fa";

import { useAuth } from "../../../feature/auth/components/AuthContext";

export function Header() {
  const { user, logout, loading } = useAuth();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const menuClass =
    "relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#404040] after:transition-all after:duration-500 hover:after:w-full";

  // Đóng dropdown khi nhấn bên ngoài
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Đóng dropdown nếu người dùng đăng xuất
  useEffect(() => {
    if (!user) {
      setDropdownOpen(false);
    }
  }, [user]);

  // Xử lý đăng xuất
  const handleLogout = async () => {
    try {
      await logout();
      setDropdownOpen(false);
    } catch (error) {
      console.error("Lỗi đăng xuất:", error);
      alert("Đăng xuất thất bại. Vui lòng thử lại!");
    }
  };

  // Lấy tên người dùng
  const displayName =
    user?.user_metadata?.full_name || user?.email || "Khách hàng";

  return (
    <header className="w-full h-[95px] bg-white sticky top-0 z-50 shadow-sm">
      <nav className="w-full max-w-[1660px] h-full mx-auto grid grid-cols-[1fr_auto_1fr] items-center px-25">
        {/* LOGO */}
        <Link
          to={ROUTES.HOME}
          className="text-[50px] font-light tracking-[12px] whitespace-nowrap flex items-center h-full"
        >
          BAKES
        </Link>

        {/* DANH SÁCH MENU */}
        <div className="col-start-3 flex items-center justify-end gap-9 text-[15px] font-normal tracking-[1px] whitespace-nowrap">
          {/* BÁNH CHO MỌI DỊP */}
          <div className="relative group">
            <Link to={ROUTES.PRODUCT} className={menuClass}>
              BÁNH CHO MỌI DỊP
            </Link>

            <div className="bg-white hidden group-hover:block absolute top-full left-0 w-62 p-6 z-50 shadow-md">
              <div className="h-full flex flex-col justify-center items-start gap-3">
                <Link to={`${ROUTES.PRODUCT}?category=Bánh ngọt`}>
                  BÁNH NGỌT
                </Link>

                <Link to={`${ROUTES.PRODUCT}?category=Bánh sinh nhật`}>
                  BÁNH SINH NHẬT
                </Link>

                <Link to={`${ROUTES.PRODUCT}?category=Bánh nướng`}>
                  BÁNH NƯỚNG MỖI NGÀY
                </Link>
              </div>
            </div>
          </div>

          {/* BLOG */}
          <div>
            <Link to={ROUTES.BLOG} className={menuClass}>
              BLOG
            </Link>
          </div>

          {/* VỀ BAKES */}
          <div>
            <Link to={ROUTES.ABOUT} className={menuClass}>
              VỀ BAKES
            </Link>
          </div>

         

          {/* TÀI KHOẢN USER */}
          <div className="relative pb-0.5" ref={dropdownRef}>
            {loading ? (
              <FaUser size={23} className="text-gray-400" />
            ) : !user ? (
              <Link to={ROUTES.LOGIN} title="Đăng nhập">
                <FaUser size={23} className="hover:text-gray-500 transition" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex items-center gap-2 hover:text-gray-500 transition"
                title="Tài khoản"
              >
                <FaUser size={23} />

                <FaChevronDown
                  size={11}
                  className={`transition-transform duration-300 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            )}

            {/* DROPDOWN */}
            {!loading && user && dropdownOpen && (
              <div className="absolute right-0 top-full mt-4 w-[290px] bg-white border border-gray-100 rounded-xl shadow-xl z-[100] overflow-hidden tracking-normal">
                {/* THÔNG TIN TÀI KHOẢN */}
                <div className="px-5 py-5 bg-gray-50 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-white border border-gray-200 flex items-center justify-center">
                      <FaUser size={19} className="text-gray-600" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">
                        {displayName}
                      </p>

                      <p className="text-xs text-gray-400 mt-1">
                        Tài khoản BAKES
                      </p>
                    </div>
                  </div>
                </div>

                {/* NỘI DUNG DROPDOWN */}
                <div className="p-2">
                  {/* EMAIL */}
                  <div className="px-3 py-3 flex items-center gap-3 text-sm text-gray-600">
                    <FaUser size={15} className="text-gray-400" />
                    <span className="truncate">{user.email}</span>
                  </div>

                  <div className="border-t border-gray-100 my-1" />

                  {/* ĐĂNG XUẤT */}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-3 text-sm text-gray-600 hover:bg-gray-100 hover:text-black rounded-lg transition duration-200"
                  >
                    <FaSignOutAlt size={16} />
                    <span className="font-medium">Đăng xuất</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* GIỎ HÀNG */}
          <div className="pb-0.5">
            <Link to={ROUTES.CART} title="Giỏ hàng">
              <FaShoppingCart
                size={25}
                className="hover:text-gray-500 transition"
              />
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
