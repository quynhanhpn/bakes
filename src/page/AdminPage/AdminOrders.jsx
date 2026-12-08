import React, { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";
import { FaSearch, FaEye, FaSyncAlt, FaShoppingBag } from "react-icons/fa";
console.log("SUPABASE:", supabase);
console.log("TYPE:", typeof supabase);
console.log("FROM:", typeof supabase?.from);
export function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const statusList = [
    { value: "pending", label: "Chờ xác nhận" },
    { value: "confirmed", label: "Đã xác nhận" },
    { value: "preparing", label: "Đang chuẩn bị" },
    { value: "delivering", label: "Đang giao" },
    { value: "completed", label: "Hoàn thành" },
    { value: "cancelled", label: "Đã hủy" },
  ];

  const statusColor = {
    pending: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-blue-100 text-blue-700",
    preparing: "bg-purple-100 text-purple-700",
    delivering: "bg-orange-100 text-orange-700",
    completed: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Lấy danh sách đơn hàng
  async function fetchOrders() {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setOrders(data || []);
    } catch (error) {
      console.log("Lỗi lấy đơn hàng:", error.message);
      alert("Không thể tải danh sách đơn hàng!");
    } finally {
      setLoading(false);
    }
  }

  // Cập nhật trạng thái đơn hàng
  async function updateStatus(orderId, newStatus) {
    try {
      setUpdatingId(orderId);

      const { error } = await supabase
        .from("orders")
        .update({ status: newStatus })
        .eq("id", orderId);

      if (error) throw error;

      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order,
        ),
      );

      if (selectedOrder?.id === orderId) {
        setSelectedOrder((prev) => ({
          ...prev,
          status: newStatus,
        }));
      }

      alert("Cập nhật trạng thái thành công!");
    } catch (error) {
      console.log("Lỗi cập nhật:", error.message);
      alert("Không thể cập nhật trạng thái đơn hàng!");
    } finally {
      setUpdatingId(null);
    }
  }

  const formatPrice = (price) => {
    return Number(price || 0).toLocaleString("vi-VN") + "đ";
  };

  const formatDate = (date) => {
    if (!date) return "--";

    return new Date(date).toLocaleString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Tìm kiếm và lọc đơn hàng
  const filteredOrders = orders.filter((order) => {
    const keyword = search.toLowerCase();

    const matchSearch =
      String(order.id).toLowerCase().includes(keyword) ||
      String(order.full_name || "")
        .toLowerCase()
        .includes(keyword) ||
      String(order.phone || "")
        .toLowerCase()
        .includes(keyword);

    const matchStatus = statusFilter === "all" || order.status === statusFilter;

    return matchSearch && matchStatus;
  });

  const countStatus = (status) => {
    return orders.filter((order) => order.status === status).length;
  };

  return (
    <div className="space-y-7">
      {/* Tiêu đề */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-sm text-[#a58d7c] mb-2">BAKES / ORDERS</p>

          <h1 className="text-3xl font-semibold text-[#553b2e]">
            Quản lý đơn hàng
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Theo dõi và quản lý các đơn hàng của cửa hàng.
          </p>
        </div>

        <button
          onClick={fetchOrders}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-[#684b3b] text-white rounded-lg hover:bg-[#553b2e] transition"
        >
          <FaSyncAlt />
          Làm mới
        </button>
      </div>

      {/* Thống kê trạng thái */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Tổng đơn hàng",
            value: orders.length,
            color: "text-[#684b3b]",
          },
          {
            label: "Chờ xác nhận",
            value: countStatus("pending"),
            color: "text-yellow-600",
          },
          {
            label: "Đang giao",
            value: countStatus("delivering"),
            color: "text-orange-600",
          },
          {
            label: "Hoàn thành",
            value: countStatus("completed"),
            color: "text-green-600",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-white border border-[#eee6df] rounded-xl p-5 shadow-sm"
          >
            <p className="text-sm text-gray-500">{item.label}</p>
            <h2 className={`text-2xl font-semibold mt-3 ${item.color}`}>
              {loading ? "..." : item.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Bảng đơn hàng */}
      <div className="bg-white border border-[#eee6df] rounded-xl shadow-sm">
        {/* Tìm kiếm và lọc */}
        <div className="p-5 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between border-b border-[#eee6df]">
          <div className="relative w-full lg:max-w-sm">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm mã đơn, tên khách hàng, số điện thoại..."
              className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-lg outline-none focus:border-[#a95740]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#a95740]"
          >
            <option value="all">Tất cả trạng thái</option>

            {statusList.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>

        {/* Nội dung bảng */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#faf7f4] text-gray-500">
              <tr>
                <th className="px-5 py-4 font-medium">Mã đơn</th>
                <th className="px-5 py-4 font-medium">Khách hàng</th>
                <th className="px-5 py-4 font-medium">Ngày đặt</th>
                <th className="px-5 py-4 font-medium">Tổng tiền</th>
                <th className="px-5 py-4 font-medium">Trạng thái</th>
                <th className="px-5 py-4 font-medium text-center">Thao tác</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-12 text-gray-400">
                    Đang tải đơn hàng...
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-12">
                    <FaShoppingBag className="mx-auto text-3xl text-gray-300 mb-3" />
                    <p className="text-gray-500">Không tìm thấy đơn hàng nào</p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t border-[#f1ece7] hover:bg-[#fdfaf8] transition"
                  >
                    <td className="px-5 py-4 font-semibold text-[#684b3b]">
                      #{order.id}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-700">
                        {order.full_name || "Khách hàng"}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {order.phone || "Chưa có số điện thoại"}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-500">
                      {formatDate(order.created_at)}
                    </td>

                    <td className="px-5 py-4 font-semibold text-[#684b3b]">
                      {formatPrice(order.total)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs ${
                          statusColor[order.status] ||
                          "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {statusList.find((item) => item.value === order.status)
                          ?.label ||
                          order.status ||
                          "Chưa có"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-3">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          title="Xem chi tiết"
                          className="text-[#684b3b] hover:text-[#a95740] text-lg"
                        >
                          <FaEye />
                        </button>

                        <select
                          value={order.status || "pending"}
                          disabled={updatingId === order.id}
                          onChange={(e) =>
                            updateStatus(order.id, e.target.value)
                          }
                          className="border border-gray-200 rounded-md px-2 py-2 text-xs outline-none focus:border-[#a95740] disabled:opacity-50"
                        >
                          {statusList.map((status) => (
                            <option key={status.value} value={status.value}>
                              {status.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-4 border-t border-[#eee6df] text-sm text-gray-500">
          Hiển thị {filteredOrders.length} / {orders.length} đơn hàng
        </div>
      </div>

      {/* Popup chi tiết đơn hàng */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="bg-white w-full max-w-lg rounded-xl shadow-xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-[#553b2e]">
                Chi tiết đơn hàng #{selectedOrder.id}
              </h2>

              <button
                onClick={() => setSelectedOrder(null)}
                className="text-gray-400 hover:text-gray-700 text-xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Khách hàng</span>
                <span className="font-medium text-right">
                  {selectedOrder.full_name || "Chưa có thông tin"}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Số điện thoại</span>
                <span className="font-medium text-right">
                  {selectedOrder.phone || "Chưa có thông tin"}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Địa chỉ</span>
                <span className="font-medium text-right max-w-[65%]">
                  {selectedOrder.address || "Chưa có thông tin"}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Ngày đặt</span>
                <span className="font-medium text-right">
                  {formatDate(selectedOrder.created_at)}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Phương thức thanh toán</span>
                <span className="font-medium text-right">
                  {selectedOrder.payment_method || "Chưa có thông tin"}
                </span>
              </div>

              <div className="border-t border-dashed border-gray-200 pt-4 flex justify-between">
                <span className="font-semibold text-gray-700">
                  Tổng thanh toán
                </span>
                <span className="font-semibold text-lg text-[#a95740]">
                  {formatPrice(selectedOrder.total)}
                </span>
              </div>
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="w-full mt-7 bg-[#684b3b] text-white py-3 rounded-lg hover:bg-[#553b2e] transition"
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
