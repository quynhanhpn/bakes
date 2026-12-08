import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaBox,
  FaShoppingBag,
  FaUsers,
  FaSignOutAlt,
  FaNewspaper,
} from "react-icons/fa";

export function AdminSidebar() {
  const navigate = useNavigate();

  const menus = [
    { name: "Tổng quan", path: "/admin", icon: <FaHome /> },
    { name: "Sản phẩm", path: "/admin/products", icon: <FaBox /> },
    { name: "Đơn hàng", path: "/admin/orders", icon: <FaShoppingBag /> },
    { name: "Khách hàng", path: "/admin/user", icon: <FaUsers /> },
    { name: "Quản lý Blog", path: "/admin/blog", icon: <FaNewspaper /> },
  ];

  return (
    <aside className="w-64 min-h-screen bg-[#F3F3F1] border-r border-[#DFDFDC] flex flex-col shrink-0">
      {/* Logo */}
      <div className="px-7 py-9 border-b border-[#DFDFDC]">
        <h1 className="text-3xl tracking-[10px] font-serif text-[#252525]">
          BAKES
        </h1>

        <div className="w-10 h-[1px] bg-[#A9A9A2] my-4"></div>

        <p className="text-[10px] tracking-[3px] text-[#777777]">
          ADMINISTRATION
        </p>
      </div>

      {/* Menu */}
      <div className="px-5 pt-9 flex-1">
        <p className="text-[10px] font-semibold tracking-[2px] text-[#999994] mb-5 px-3">
          MANAGEMENT
        </p>

        <nav className="space-y-2">
          {menus.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                `group relative flex items-center gap-4 px-4 py-3.5 text-sm transition-all duration-300 ${
                  isActive
                    ? "bg-[#DFDFDC] text-[#252525] font-semibold"
                    : "text-[#555555] hover:bg-[#E9E9E6] hover:text-[#252525]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#777772]"></span>
                  )}

                  <span
                    className={`text-base transition-colors ${
                      isActive
                        ? "text-[#30302F]"
                        : "text-[#777777] group-hover:text-[#30302F]"
                    }`}
                  >
                    {item.icon}
                  </span>

                  {item.name}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Quay lại website */}
      <div className="p-5 border-t border-[#DFDFDC]">
        <button
          onClick={() => navigate("/")}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#555555] hover:bg-[#DFDFDC] hover:text-[#252525] transition-all duration-300"
        >
          <FaSignOutAlt />
          Quay lại website
        </button>
      </div>

      {/* Footer Sidebar */}
      <div className="px-7 py-5 bg-[#DFDFDC]">
        <p className="text-[10px] tracking-[2px] text-[#777777]">
          BAKES MANAGEMENT
        </p>
        <p className="text-xs text-[#555555] mt-1">Crafted with care.</p>
      </div>
    </aside>
  );
}
