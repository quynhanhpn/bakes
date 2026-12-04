import React, { useState } from "react";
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

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0,
  );

  const formatPrice = (price) => Number(price).toLocaleString("vi-VN") + "đ";

  const handleCustomerChange = (e) => {
    const { name, value } = e.target;

    setCustomer((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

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

      // Lưu thông tin đơn hàng vào Supabase
      const { error: orderError } = await supabase
        .from("orders")
        .insert(orderData);

      if (orderError) {
        throw orderError;
      }

      // Chuẩn bị danh sách sản phẩm trong đơn
      const orderItems = cart.map((item) => ({
        order_id: orderId,
        product_id: String(item.id),
        product_name: item.name,
        unit_price: Number(item.price),
        quantity: Number(item.quantity),
        line_total: Number(item.price) * Number(item.quantity),
      }));

      // Lưu các sản phẩm vào bảng order_items
      const { error: itemsError } = await supabase
        .from("order_items")
        .insert(orderItems);

      if (itemsError) {
        throw itemsError;
      }

      // Đặt hàng thành công
      setOrderSuccess(`Đặt hàng thành công! Mã đơn hàng: ${orderCode}`);

      // Xóa giỏ hàng sau khi lưu thành công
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

  return (
    <div className="w-[90%] max-w-[1600px] mx-auto my-10 text-[#8b0000] font-sans">
      <h1 className="text-5xl font-normal mb-10">Your Cart</h1>

      {/* Thông báo đặt hàng thành công */}
      {orderSuccess && (
        <div className="mb-8 p-5 bg-green-50 border border-green-200 text-green-800">
          <p className="text-lg font-semibold">{orderSuccess}</p>
        </div>
      )}

      {/* Thông báo lỗi */}
      {orderError && !checkoutOpen && (
        <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-700">
          {orderError}
        </div>
      )}

      {cart.length === 0 ? (
        <p className="text-xl">Giỏ hàng đang trống!</p>
      ) : (
        <>
          {/* Header */}
          <div className="grid grid-cols-[2.5fr_1.2fr_1.3fr_1fr] items-center pb-4 border-b border-[#edcaca] text-center text-lg font-semibold tracking-wider">
            <div className="text-left">
              <span className="text-3xl mr-3">‹</span>
              Tiếp tục mua
            </div>

            <div>PRICE</div>
            <div>QUANTITY</div>
            <div>TOTAL</div>
          </div>

          {/* Danh sách sản phẩm */}
          {cart.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-[2.5fr_1.2fr_1.3fr_1fr] items-center py-6 border-b border-[#edcaca] text-center"
            >
              {/* Thông tin sản phẩm */}
              <div className="flex items-center gap-6 text-left">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-cover"
                />

                <div>
                  <h3 className="text-xl font-semibold text-black mb-2">
                    {item.name}
                  </h3>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="bg-[#f8eeee] text-[#8b0000] px-3 py-2 text-sm font-bold tracking-wider hover:bg-[#8b0000] hover:text-white transition"
                  >
                    REMOVE
                  </button>
                </div>
              </div>

              {/* Giá */}
              <div className="text-xl text-[#b94444]">
                {formatPrice(item.price)}
              </div>

              {/* Số lượng */}
              <div className="flex justify-center">
                <div className="flex items-center gap-5 border border-[#edcaca] px-4 py-3">
                  <button
                    type="button"
                    onClick={() => decreaseQuantity(item.id)}
                    className="text-xl hover:text-red-700"
                  >
                    −
                  </button>

                  <span className="text-xl text-black">{item.quantity}</span>

                  <button
                    type="button"
                    onClick={() => increaseQuantity(item.id)}
                    className="text-xl hover:text-red-700"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Thành tiền */}
              <div className="text-xl text-[#b94444]">
                {formatPrice(Number(item.price) * Number(item.quantity))}
              </div>
            </div>
          ))}

          {/* Phần dưới giỏ hàng */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
            {/* Ghi chú */}
            <div>
              <label className="block text-xl mb-2">
                Note for Bakes (special instructions, writings, etc.)
              </label>

              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ghi chú cho đơn hàng..."
                className="w-full h-32 border border-[#edcaca] p-3 outline-none focus:border-[#8b0000] resize-y"
              />
            </div>

            {/* Tổng tiền */}
            <div className="text-right">
              <p className="flex flex-wrap justify-end items-center gap-3 text-xl tracking-wide">
                SUBTOTAL
                <strong className="text-4xl text-[#8b0000]">
                  {total.toLocaleString("vi-VN")} VND
                </strong>
              </p>

              <p className="text-xl italic text-[#c94d4d] mt-4">
                Shipping & taxes calculated at checkout
              </p>

              <div className="flex justify-end mt-12">
                <button
                  type="button"
                  onClick={() => {
                    setOrderError("");
                    setCheckoutOpen(true);
                  }}
                  className="w-full md:w-[375px] h-20 bg-[#8b0000] text-white text-lg tracking-widest hover:bg-[#600000] transition"
                >
                  THANH TOÁN
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Modal thông tin đặt hàng */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white text-[#8b0000] w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-semibold">Thông tin đặt hàng</h2>

              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                className="text-3xl text-gray-500 hover:text-black"
              >
                ×
              </button>
            </div>

            <p className="text-lg mb-6">
              Tổng đơn hàng:{" "}
              <strong>{total.toLocaleString("vi-VN")} VND</strong>
            </p>

            <form onSubmit={handlePlaceOrder}>
              <div className="space-y-4">
                {/* Họ tên */}
                <div>
                  <label className="block mb-1 font-medium">Họ và tên *</label>

                  <input
                    type="text"
                    name="fullName"
                    value={customer.fullName}
                    onChange={handleCustomerChange}
                    required
                    className="w-full border border-[#edcaca] p-3 outline-none focus:border-[#8b0000]"
                    placeholder="Nhập họ và tên"
                  />
                </div>

                {/* Số điện thoại */}
                <div>
                  <label className="block mb-1 font-medium">
                    Số điện thoại *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={customer.phone}
                    onChange={handleCustomerChange}
                    required
                    pattern="[0-9+\s()-]{9,15}"
                    className="w-full border border-[#edcaca] p-3 outline-none focus:border-[#8b0000]"
                    placeholder="Nhập số điện thoại"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block mb-1 font-medium">Email</label>

                  <input
                    type="email"
                    name="email"
                    value={customer.email}
                    onChange={handleCustomerChange}
                    className="w-full border border-[#edcaca] p-3 outline-none focus:border-[#8b0000]"
                    placeholder="Nhập email (không bắt buộc)"
                  />
                </div>

                {/* Địa chỉ */}
                <div>
                  <label className="block mb-1 font-medium">
                    Địa chỉ giao hàng *
                  </label>

                  <textarea
                    name="address"
                    value={customer.address}
                    onChange={handleCustomerChange}
                    required
                    rows={3}
                    className="w-full border border-[#edcaca] p-3 outline-none focus:border-[#8b0000]"
                    placeholder="Số nhà, đường, phường/xã, tỉnh/thành..."
                  />
                </div>

                {/* Ngày giao */}
                <div>
                  <label className="block mb-1 font-medium">
                    Ngày muốn nhận hàng
                  </label>

                  <input
                    type="date"
                    name="deliveryDate"
                    value={customer.deliveryDate}
                    onChange={handleCustomerChange}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full border border-[#edcaca] p-3 outline-none focus:border-[#8b0000]"
                  />
                </div>

                {/* Phương thức thanh toán */}
                <div>
                  <label className="block mb-1 font-medium">
                    Phương thức thanh toán *
                  </label>

                  <select
                    name="paymentMethod"
                    value={customer.paymentMethod}
                    onChange={handleCustomerChange}
                    className="w-full border border-[#edcaca] p-3 outline-none focus:border-[#8b0000]"
                  >
                    <option value="cod">Thanh toán khi nhận hàng (COD)</option>

                    <option value="bank">Chuyển khoản ngân hàng</option>
                  </select>
                </div>
              </div>

              {/* Lỗi trong form */}
              {orderError && (
                <div className="mt-5 p-3 bg-red-50 border border-red-200 text-red-700">
                  {orderError}
                </div>
              )}

              {/* Nút */}
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  disabled={isSavingOrder}
                  className="flex-1 border border-[#8b0000] py-4 hover:bg-[#f8eeee] disabled:opacity-50"
                >
                  Quay lại
                </button>

                <button
                  type="submit"
                  disabled={isSavingOrder}
                  className="flex-1 bg-[#8b0000] text-white py-4 hover:bg-[#600000] disabled:opacity-50"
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

export default Cart;
