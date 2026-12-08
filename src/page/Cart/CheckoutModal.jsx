import React from "react";

export function CheckoutModal({
  total,
  customer,
  setCustomer,
  handlePlaceOrder,
  orderError,
  isSavingOrder,
  onClose,
}) {
  const formatPrice = (price) => Number(price).toLocaleString("vi-VN") + "đ";

  const handleCustomerChange = (e) => {
    const { name, value } = e.target;

    setCustomer((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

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
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/50 backdrop-blur-sm p-4
      "
    >
      <div
        className="
          bg-white text-black
          w-full max-w-2xl
          max-h-[90vh] overflow-y-auto
          p-6 md:p-10 shadow-2xl
        "
      >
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
            onClick={onClose}
            disabled={isSavingOrder}
            className="text-3xl text-gray-400 hover:text-black transition"
          >
            ×
          </button>
        </div>

        {/* TỔNG ĐƠN HÀNG */}
        <div className="flex justify-between items-center bg-[#F7F7F7] p-5 mb-7">
          <span className="text-sm text-gray-500">Tổng đơn hàng</span>

          <strong className="text-xl font-serif">{formatPrice(total)}</strong>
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
              <label className="block text-sm mb-2">Địa chỉ giao hàng *</label>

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
              <label className="block text-sm mb-2">Ngày muốn nhận hàng</label>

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
              onClick={onClose}
              disabled={isSavingOrder}
              className="
                flex-1 py-4 border border-black
                text-black hover:bg-gray-100
                transition disabled:opacity-50
              "
            >
              QUAY LẠI
            </button>

            <button
              type="submit"
              disabled={isSavingOrder}
              className="
                flex-1 py-4 bg-black text-white
                hover:bg-gray-700 transition
                disabled:opacity-50
              "
            >
              {isSavingOrder ? "ĐANG LƯU ĐƠN..." : "XÁC NHẬN ĐẶT HÀNG"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
