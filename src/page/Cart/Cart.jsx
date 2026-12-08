import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../constant/CartContext";
import { supabase } from "../../supabaseClient";

export function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  } = useCart();

  const navigate = useNavigate();

  const [note, setNote] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [isSavingOrder, setIsSavingOrder] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [orderSuccess, setOrderSuccess] = useState("");

  const [customer, setCustomer] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    deliveryDate: "",
    paymentMethod: "cod",
  });

  // Tính tổng tiền
  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0,
  );

  // Định dạng tiền
  const formatPrice = (price) => Number(price).toLocaleString("vi-VN") + "đ";

  // Cập nhật thông tin khách hàng
  const handleCustomerChange = (e) => {
    const { name, value } = e.target;

    setCustomer((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Kiểm tra đăng nhập trước khi thanh toán
  const handleCheckout = async () => {
    try {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (error) throw error;

      // Nếu chưa đăng nhập
      if (!session) {
        navigate("/register", {
          state: {
            from: "/cart",
          },
        });

        return;
      }

      // Nếu đã đăng nhập
      setOrderError("");
      setOrderSuccess("");
      setCheckoutOpen(true);

      // Tự động điền email tài khoản
      setCustomer((prev) => ({
        ...prev,
        email: prev.email || session.user.email || "",
      }));
    } catch (error) {
      console.error("Lỗi kiểm tra tài khoản:", error);
      setOrderError("Không thể kiểm tra tài khoản. Vui lòng thử lại.");
    }
  };

  // Đặt hàng
  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      setOrderError("Giỏ hàng đang trống.");
      return;
    }

    if (isSavingOrder) return;

    setIsSavingOrder(true);
    setOrderError("");
    setOrderSuccess("");

    try {
      // Kiểm tra đăng nhập lần nữa
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) throw sessionError;

      if (!session) {
        setCheckoutOpen(false);

        navigate("/register", {
          state: {
            from: "/cart",
          },
        });

        return;
      }

      const orderId = crypto.randomUUID();
      const orderCode = `ORD-${Date.now().toString().slice(-8)}`;

      const orderData = {
        id: orderId,
        order_code: orderCode,
        full_name: customer.fullName.trim(),
        phone: customer.phone.trim(),
        email: customer.email.trim() || null,
        address: customer.address.trim(),
        delivery_date: customer.deliveryDate || null,
        payment_method: customer.paymentMethod,
        note: note.trim() || null,
        total: total,
      };

      // Lưu đơn hàng
      const { error: orderError } = await supabase
        .from("orders")
        .insert(orderData);

      if (orderError) throw orderError;

      // Lưu sản phẩm trong đơn hàng
      const orderItems = cart.map((item) => ({
        order_id: orderId,
        product_id: String(item.id),
        product_name: item.name,
        unit_price: Number(item.price),
        quantity: Number(item.quantity),
        line_total: Number(item.price) * Number(item.quantity),
      }));

      const { error: itemsError } = await supabase
        .from("order_items")
        .insert(orderItems);

      if (itemsError) throw itemsError;

      // Đặt hàng thành công
      setOrderSuccess(`Đặt hàng thành công! Mã đơn hàng: ${orderCode}`);

      clearCart();
      setNote("");

      setCustomer({
        fullName: "",
        phone: "",
        email: "",
        address: "",
        deliveryDate: "",
        paymentMethod: "cod",
      });

      setCheckoutOpen(false);
    } catch (error) {
      console.error("Lỗi đặt hàng:", error);

      setOrderError(error.message || "Đặt hàng thất bại. Vui lòng thử lại.");
    } finally {
      setIsSavingOrder(false);
    }
  };

  // Style input
  const inputClass = `
    w-full bg-white
    border border-gray-200
    px-4 py-3
    text-black
    outline-none
    focus:border-black
    transition duration-300
    placeholder:text-gray-400
  `;

  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans">
      {/* TIÊU ĐỀ */}
      <section className="w-[90%] max-w-[1500px] mx-auto pt-16 pb-10">
        <p className="text-xs tracking-[0.3em] text-gray-500 mb-5">
          BAKES / SHOPPING BAG
        </p>

        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
          <div>
            <h1 className="text-4xl md:text-6xl font-serif font-normal">
              Your Cart
            </h1>

            <p className="text-gray-500 mt-4 text-sm md:text-base">
              Những lựa chọn ngọt ngào dành cho bạn.
            </p>
          </div>

          <p className="text-sm tracking-widest text-gray-500">
            {cart.length} SẢN PHẨM
          </p>
        </div>

        <div className="border-b border-gray-200 mt-10" />
      </section>

      <div className="w-[90%] max-w-[1500px] mx-auto">
        {/* THÔNG BÁO THÀNH CÔNG */}
        {orderSuccess && (
          <div className="mb-8 p-5 bg-gray-50 border border-gray-200 text-black">
            <p className="text-base font-medium">{orderSuccess}</p>
          </div>
        )}

        {/* THÔNG BÁO LỖI */}
        {orderError && !checkoutOpen && (
          <div className="mb-8 p-4 bg-gray-50 border border-gray-300 text-black">
            {orderError}
          </div>
        )}

        {cart.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl font-serif mb-6">♡</div>

            <h2 className="text-3xl font-serif mb-4">Your Cart is Empty</h2>

            <p className="text-gray-500 mb-8">
              Bạn chưa có sản phẩm nào trong giỏ hàng.
            </p>

            <Link
              to="/products"
              className="inline-block px-10 py-4 bg-black text-white text-sm tracking-widest hover:bg-gray-700 transition duration-300"
            >
              TIẾP TỤC MUA SẮM
            </Link>
          </div>
        ) : (
          <>
            {/* HEADER DANH SÁCH */}
            <div className="hidden md:grid grid-cols-[2.5fr_1fr_1.2fr_1fr] items-center pb-5 border-b border-gray-200 text-xs tracking-[0.15em] text-gray-500">
              <div>SẢN PHẨM</div>
              <div className="text-center">ĐƠN GIÁ</div>
              <div className="text-center">SỐ LƯỢNG</div>
              <div className="text-right">THÀNH TIỀN</div>
            </div>

            {/* DANH SÁCH SẢN PHẨM */}
            {cart.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-[2.5fr_1fr_1.2fr_1fr] items-center gap-5 md:gap-4 py-7 border-b border-gray-200"
              >
                <div className="flex items-center gap-5">
                  <Link
                    to={`/productdetail/${item.id}`}
                    className="w-24 h-24 md:w-32 md:h-32 shrink-0 overflow-hidden bg-gray-100"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                  </Link>

                  <div>
                    <Link to={`/productdetail/${item.id}`}>
                      <h3 className="text-base md:text-lg font-medium text-black hover:text-gray-500 transition">
                        {item.name}
                      </h3>
                    </Link>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="mt-3 text-xs tracking-widest text-gray-500 border-b border-gray-300 hover:text-black hover:border-black transition"
                    >
                      REMOVE
                    </button>
                  </div>
                </div>

                {/* ĐƠN GIÁ */}
                <div className="flex justify-between md:justify-center items-center text-sm md:text-base text-black">
                  <span className="md:hidden text-xs text-gray-500">
                    ĐƠN GIÁ
                  </span>
                  {formatPrice(item.price)}
                </div>

                {/* SỐ LƯỢNG */}
                <div className="flex justify-between md:justify-center items-center">
                  <span className="md:hidden text-xs text-gray-500">
                    SỐ LƯỢNG
                  </span>

                  <div className="flex items-center border border-gray-200 bg-white">
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(item.id)}
                      className="w-10 h-10 text-lg hover:bg-gray-100 transition"
                    >
                      −
                    </button>

                    <span className="w-10 text-center text-sm">
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => increaseQuantity(item.id)}
                      className="w-10 h-10 text-lg hover:bg-gray-100 transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* THÀNH TIỀN */}
                <div className="flex justify-between md:justify-end items-center text-base font-medium text-black">
                  <span className="md:hidden text-xs text-gray-500">
                    THÀNH TIỀN
                  </span>

                  {formatPrice(Number(item.price) * Number(item.quantity))}
                </div>
              </div>
            ))}

            {/* GHI CHÚ VÀ TỔNG TIỀN */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mt-14 mb-20">
              {/* GHI CHÚ */}
              <div>
                <h3 className="text-2xl font-serif mb-5">Order Note</h3>

                <p className="text-sm text-gray-500 mb-4">
                  Bạn có yêu cầu đặc biệt nào dành cho BAKES không?
                </p>

                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ghi chú cho đơn hàng..."
                  className="w-full h-36 border border-gray-200 p-4 text-sm outline-none resize-y focus:border-black transition"
                />

                <Link
                  to="/products"
                  className="inline-block mt-8 text-sm tracking-widest text-black border-b border-black pb-1 hover:text-gray-500 hover:border-gray-500 transition"
                >
                  ← CONTINUE SHOPPING
                </Link>
              </div>

              {/* TỔNG TIỀN */}
              <div className="bg-[#F7F7F7] p-6 md:p-9 h-fit">
                <h3 className="text-2xl font-serif mb-7">Order Summary</h3>

                <div className="flex justify-between pb-5 border-b border-gray-200 text-sm">
                  <span className="text-gray-500">Tạm tính</span>
                  <span className="font-medium">{formatPrice(total)}</span>
                </div>

                <div className="flex justify-between gap-4 py-5 border-b border-gray-200 text-sm">
                  <span className="text-gray-500">Phí vận chuyển</span>
                  <span className="text-gray-500 text-right">
                    Tính khi xác nhận đơn hàng
                  </span>
                </div>

                <div className="flex justify-between items-center gap-4 py-7">
                  <span className="text-base">Tổng cộng</span>

                  <strong className="text-2xl md:text-3xl font-serif text-black">
                    {formatPrice(total)}
                  </strong>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full py-5 bg-black text-white text-sm tracking-[0.2em] hover:bg-gray-700 hover:-translate-y-1 transition-all duration-300"
                >
                  TIẾN HÀNH THANH TOÁN
                </button>

                <p className="text-center text-xs text-gray-400 mt-5">
                  Thank you for choosing BAKES.
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* MODAL THANH TOÁN */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white text-black w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-10 shadow-2xl">
            {/* HEADER */}
            <div className="flex justify-between items-center border-b border-gray-200 pb-5 mb-7">
              <div>
                <p className="text-xs tracking-[0.25em] text-gray-500 mb-2">
                  BAKES / CHECKOUT
                </p>

                <h2 className="text-3xl font-serif">Thông tin đặt hàng</h2>
              </div>

              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                className="text-3xl text-gray-400 hover:text-black transition"
              >
                ×
              </button>
            </div>

            {/* TỔNG ĐƠN HÀNG */}
            <div className="flex justify-between items-center bg-[#F7F7F7] p-5 mb-7">
              <span className="text-sm text-gray-500">Tổng đơn hàng</span>

              <strong className="text-xl font-serif">
                {formatPrice(total)}
              </strong>
            </div>

            {/* FORM */}
            <form onSubmit={handlePlaceOrder}>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm mb-2">Họ và tên *</label>

                  <input
                    type="text"
                    name="fullName"
                    value={customer.fullName}
                    onChange={handleCustomerChange}
                    required
                    className={inputClass}
                    placeholder="Nhập họ và tên"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">Số điện thoại *</label>

                  <input
                    type="tel"
                    name="phone"
                    value={customer.phone}
                    onChange={handleCustomerChange}
                    required
                    pattern="[0-9+\s()-]{9,15}"
                    className={inputClass}
                    placeholder="Nhập số điện thoại"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">Email</label>

                  <input
                    type="email"
                    name="email"
                    value={customer.email}
                    onChange={handleCustomerChange}
                    className={inputClass}
                    placeholder="Nhập email (không bắt buộc)"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">
                    Địa chỉ giao hàng *
                  </label>

                  <textarea
                    name="address"
                    value={customer.address}
                    onChange={handleCustomerChange}
                    required
                    rows={3}
                    className={inputClass}
                    placeholder="Số nhà, đường, phường/xã, tỉnh/thành..."
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">
                    Ngày muốn nhận hàng
                  </label>

                  <input
                    type="date"
                    name="deliveryDate"
                    value={customer.deliveryDate}
                    onChange={handleCustomerChange}
                    min={new Date().toISOString().split("T")[0]}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">
                    Phương thức thanh toán *
                  </label>

                  <select
                    name="paymentMethod"
                    value={customer.paymentMethod}
                    onChange={handleCustomerChange}
                    className={inputClass}
                  >
                    <option value="cod">Thanh toán khi nhận hàng (COD)</option>

                    <option value="bank">Chuyển khoản ngân hàng</option>
                  </select>
                </div>
              </div>

              {/* LỖI */}
              {orderError && (
                <div className="mt-5 p-4 bg-gray-100 border border-gray-300 text-black text-sm">
                  {orderError}
                </div>
              )}

              {/* BUTTON */}
              <div className="flex flex-col sm:flex-row gap-3 mt-9">
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  disabled={isSavingOrder}
                  className="flex-1 py-4 border border-black text-black hover:bg-gray-100 transition disabled:opacity-50"
                >
                  QUAY LẠI
                </button>

                <button
                  type="submit"
                  disabled={isSavingOrder}
                  className="flex-1 py-4 bg-black text-white hover:bg-gray-700 transition disabled:opacity-50"
                >
                  {isSavingOrder ? "ĐANG LƯU ĐƠN..." : "XÁC NHẬN ĐẶT HÀNG"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
