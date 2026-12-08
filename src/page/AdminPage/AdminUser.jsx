import React, { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";
import {
  FaSearch,
  FaUsers,
  FaUser,
  FaUserShield,
  FaSyncAlt,
} from "react-icons/fa";

export function AdminUser() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  // Lấy danh sách tài khoản
  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("email", { ascending: true });

      if (error) throw error;

      setUsers(data || []);
    } catch (error) {
      console.log("Lỗi lấy danh sách khách hàng:", error.message);
      alert("Không thể tải danh sách khách hàng!");
    } finally {
      setLoading(false);
    }
  }

  // Lọc và tìm kiếm
  const filteredUsers = users.filter((user) => {
    const keyword = search.toLowerCase();

    const matchSearch =
      String(user.email || "")
        .toLowerCase()
        .includes(keyword) ||
      String(user.id || "")
        .toLowerCase()
        .includes(keyword);

    const matchRole = roleFilter === "all" || user.role === roleFilter;

    return matchSearch && matchRole;
  });

  // Thống kê
  const totalUsers = users.filter((user) => user.role === "user").length;

  const totalAdmins = users.filter((user) => user.role === "admin").length;

  return (
    <div className="space-y-7">
      {/* Tiêu đề */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-sm text-[#a58d7c] mb-2">BAKES / CUSTOMERS</p>

          <h1 className="text-3xl font-semibold text-[#553b2e]">
            Quản lý khách hàng
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Theo dõi danh sách tài khoản trên hệ thống BAKES.
          </p>
        </div>

        <button
          onClick={fetchUsers}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-[#684b3b] text-white rounded-lg hover:bg-[#553b2e] transition"
        >
          <FaSyncAlt />
          Làm mới
        </button>
      </div>

      {/* Thống kê */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-xl p-6 border border-[#eee6df] shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Tổng tài khoản</p>
              <h2 className="text-3xl font-semibold text-[#553b2e] mt-3">
                {loading ? "..." : users.length}
              </h2>
            </div>

            <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center text-xl">
              <FaUsers />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-[#eee6df] shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Khách hàng</p>
              <h2 className="text-3xl font-semibold text-[#553b2e] mt-3">
                {loading ? "..." : totalUsers}
              </h2>
            </div>

            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xl">
              <FaUser />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-[#eee6df] shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Quản trị viên</p>
              <h2 className="text-3xl font-semibold text-[#553b2e] mt-3">
                {loading ? "..." : totalAdmins}
              </h2>
            </div>

            <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-xl">
              <FaUserShield />
            </div>
          </div>
        </div>
      </div>

      {/* Danh sách tài khoản */}
      <div className="bg-white rounded-xl border border-[#eee6df] shadow-sm">
        {/* Tìm kiếm và lọc */}
        <div className="p-5 flex flex-col md:flex-row gap-4 md:items-center md:justify-between border-b border-[#eee6df]">
          <div className="relative w-full md:max-w-sm">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm kiếm email hoặc ID..."
              className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-lg outline-none focus:border-[#a95740]"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#a95740]"
          >
            <option value="all">Tất cả tài khoản</option>
            <option value="user">Khách hàng</option>
            <option value="admin">Quản trị viên</option>
          </select>
        </div>

        {/* Bảng */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#faf7f4] text-gray-500">
              <tr>
                <th className="px-6 py-4 font-medium">STT</th>
                <th className="px-6 py-4 font-medium">Tài khoản</th>
                <th className="px-6 py-4 font-medium">ID người dùng</th>
                <th className="px-6 py-4 font-medium">Vai trò</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4" className="text-center py-12 text-gray-400">
                    Đang tải dữ liệu...
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-12 text-gray-400">
                    Không tìm thấy tài khoản nào
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user, index) => (
                  <tr
                    key={user.id}
                    className="border-t border-[#f1ece7] hover:bg-[#fdfaf8] transition"
                  >
                    <td className="px-6 py-4 text-gray-500">{index + 1}</td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#f2e8df] text-[#684b3b] flex items-center justify-center">
                          <FaUser />
                        </div>

                        <span className="font-medium text-gray-700">
                          {user.email || "Chưa có email"}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-gray-400">
                      <span className="block max-w-[180px] truncate">
                        {user.id}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      {user.role === "admin" ? (
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs">
                          <FaUserShield />
                          Quản trị viên
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs">
                          <FaUser />
                          Khách hàng
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#eee6df] text-sm text-gray-500">
          Hiển thị {filteredUsers.length} / {users.length} tài khoản
        </div>
      </div>
    </div>
  );
}
