import React, { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";
import {
  FaShoppingBag,
  FaBoxOpen,
  FaUsers,
  FaMoneyBillWave,
  FaArrowUp,
  FaClock,
} from "react-icons/fa";

export function Dashboard() {
  const [stats, setStats] = useState({
    orders: 0,
    products: 0,
    customers: 0,
    revenue: 0,
  });

  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  async function fetchDashboard() {
    try {
      setLoading(true);

      const { count: orderCount, error: orderError } = await supabase
        .from("orders")
        .select("*", { count: "exact", head: true });

      if (orderError) throw orderError;

      const { count: productCount, error: productError } = await supabase
        .from("Products")
        .select("*", { count: "exact", head: true });

      if (productError) throw productError;

      const { count: customerCount, error: customerError } = await supabase
        .from("profiles")
        .select("*", { count: "exact", head: true });

      if (customerError) throw customerError;

      const { data: orders, error: revenueError } = await supabase
        .from("orders")
        .select("total, status");

      if (revenueError) throw revenueError;

      const revenue = (orders || [])
        .filter((order) => order.status === "completed")
        .reduce((sum, order) => sum + Number(order.total || 0), 0);

      const { data: latestOrders, error: latestError } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(5);

      if (latestError) throw latestError;

      setStats({
        orders: orderCount || 0,
        products: productCount || 0,
        customers: customerCount || 0,
        revenue,
      });

      setRecentOrders(latestOrders || []);
    } catch (error) {
      console.log("Lỗi lấy dữ liệu Dashboard:", error.message);
    } finally {
      setLoading(false);
    }
  }

  const formatPrice = (price) => {
    return Number(price || 0).toLocaleString("vi-VN") + "đ";
  };

  const formatDate = (date) => {
    if (!date) return "--";
    return new Date(date).toLocaleDateString("vi-VN");
  };

  const statusText = {
    pending: "Chờ xác nhận",
    confirmed: "Đã xác nhận",
    preparing: "Đang chuẩn bị",
    delivering: "Đang giao",
    completed: "Hoàn thành",
    cancelled: "Đã hủy",
  };

  const statusColor = {
    pending: "bg-[#FFF5CC] text-[#987000]",
    confirmed: "bg-[#F1E8D9] text-[#795A3F]",
    preparing: "bg-[#F1E6FA] text-[#8739B5]",
    delivering: "bg-[#FCE9DC] text-[#B65A27]",
    completed: "bg-[#E2F4E8] text-[#188344]",
    cancelled: "bg-[#FCE4E4] text-[#B83D3D]",
  };

  const statCards = [
    {
      title: "Tổng đơn hàng",
      value: stats.orders,
      icon: <FaShoppingBag />,
    },
    {
      title: "Sản phẩm",
      value: stats.products,
      icon: <FaBoxOpen />,
    },
    {
      title: "Khách hàng",
      value: stats.customers,
      icon: <FaUsers />,
    },
    {
      title: "Doanh thu",
      value: formatPrice(stats.revenue),
      icon: <FaMoneyBillWave />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7F4] p-5 md:p-8 space-y-7 text-[#49372C]">
      {/* Tiêu đề */}
      <div>
        <p className="text-sm text-[#A18C7E] mb-2">BAKES / DASHBOARD</p>

        <h1 className="text-3xl font-semibold text-[#5B4233]">Tổng quan</h1>

        <p className="text-sm text-[#777777] mt-2">
          Chào mừng bạn đến với trang quản trị BAKES.
        </p>
      </div>

      {/* Thống kê */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {statCards.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 border border-[#EAE5DE] shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#777777]">{item.title}</p>

                <h2 className="text-2xl font-semibold text-[#604735] mt-3">
                  {loading ? "..." : item.value}
                </h2>
              </div>

              <div className="w-12 h-12 rounded-xl bg-[#F3EDE6] text-[#755642] flex items-center justify-center text-xl">
                {item.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Nội dung bên dưới */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Đơn hàng gần đây */}
        <div className="xl:col-span-2 bg-white rounded-xl border border-[#EAE5DE] shadow-sm overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-[#EAE5DE]">
            <div>
              <h2 className="text-lg font-semibold text-[#5B4233]">
                Đơn hàng gần đây
              </h2>

              <p className="text-sm text-[#888888] mt-1">
                Danh sách 5 đơn hàng mới nhất
              </p>
            </div>

            <div className="w-10 h-10 rounded-full bg-[#F5F0EA] flex items-center justify-center">
              <FaClock className="text-[#755642] text-lg" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#FAF7F3] text-[#756B63]">
                <tr>
                  <th className="px-6 py-4 font-medium whitespace-nowrap">
                    Mã đơn
                  </th>

                  <th className="px-6 py-4 font-medium whitespace-nowrap">
                    Ngày đặt
                  </th>

                  <th className="px-6 py-4 font-medium whitespace-nowrap">
                    Tổng tiền
                  </th>

                  <th className="px-6 py-4 font-medium whitespace-nowrap">
                    Trạng thái
                  </th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="4" className="text-center py-8 text-[#999999]">
                      Đang tải dữ liệu...
                    </td>
                  </tr>
                ) : recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-8 text-[#999999]">
                      Chưa có đơn hàng nào
                    </td>
                  </tr>
                ) : (
                  recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-t border-[#F0ECE6] hover:bg-[#FCFAF7] transition-colors"
                    >
                      <td className="px-6 py-4 font-medium text-[#604735] whitespace-nowrap">
                        #{order.id}
                      </td>

                      <td className="px-6 py-4 text-[#777777] whitespace-nowrap">
                        {formatDate(order.created_at)}
                      </td>

                      <td className="px-6 py-4 font-semibold text-[#604735] whitespace-nowrap">
                        {formatPrice(order.total)}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
                            statusColor[order.status] ||
                            "bg-[#F3EDE6] text-[#755642]"
                          }`}
                        >
                          {statusText[order.status] ||
                            order.status ||
                            "Chưa có"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Giới thiệu */}
        <div className="bg-[#634B3C] rounded-xl p-7 text-white flex flex-col justify-between min-h-[260px] shadow-sm">
          <div>
            <p className="text-sm text-[#D6C5B8] tracking-widest">
              BAKES ADMIN
            </p>

            <h2 className="text-2xl font-semibold mt-4 leading-relaxed">
              Quản lý cửa hàng bánh của bạn
            </h2>

            <p className="text-sm text-[#E2D7CF] mt-3 leading-6">
              Theo dõi đơn hàng, sản phẩm, khách hàng và hoạt động kinh doanh
              tại một nơi.
            </p>
          </div>

          <div className="flex items-center gap-2 mt-8 text-sm text-[#F5EDE6]">
            <FaArrowUp />
            <span>Không gian quản trị BAKES</span>
          </div>
        </div>
      </div>
    </div>
  );
}
