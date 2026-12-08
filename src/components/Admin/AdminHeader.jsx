import React from "react";
import { FaRegBell, FaUserCircle } from "react-icons/fa";

export function AdminHeader() {
  return (
    <header className="h-[76px] bg-white border-b border-[#E8E8E5] px-5 md:px-9 flex items-center justify-between">
      {/* Bên trái */}
      <div>
        <p className="text-[11px] tracking-[2px] text-[#999994]">
          BAKES <span className="mx-2">/</span> MANAGEMENT
        </p>

        <h2 className="text-sm font-semibold text-[#30302F] mt-1">
          Hệ thống quản trị
        </h2>
      </div>

      {/* Bên phải */}
      <div className="flex items-center gap-5">
        {/* Thông báo */}
        <button
          type="button"
          className="relative w-10 h-10 flex items-center justify-center rounded-full text-[#777772] hover:bg-[#F3F3F1] hover:text-[#30302F] transition"
          aria-label="Thông báo"
        >
          <FaRegBell size={17} />

          {/* Chấm thông báo */}
          <span className="absolute top-2 right-2 w-[6px] h-[6px] rounded-full bg-[#B89B7A]"></span>
        </button>

        {/* Thông tin quản trị viên */}
        <div className="flex items-center gap-3 border-l border-[#E8E8E5] pl-5">
          <div className="w-10 h-10 rounded-full bg-[#F3F3F1] flex items-center justify-center">
            <FaUserCircle size={25} className="text-[#777772]" />
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-medium text-[#30302F]">Administrator</p>

            <p className="text-xs text-[#999994] mt-1">Quản trị viên</p>
          </div>
        </div>
      </div>
    </header>
  );
}
