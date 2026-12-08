import React from "react";
import { Link } from "react-router-dom";

export function CartSummary({ total, note, setNote, onCheckout }) {
  const formatPrice = (price) => Number(price).toLocaleString("vi-VN") + "đ";

  return (
    <div
      className="
        grid grid-cols-1 lg:grid-cols-2
        gap-12 lg:gap-20
        mt-14 mb-20
      "
    >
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
          className="
            w-full h-36
            border border-gray-200
            p-4 text-sm outline-none resize-y
            focus:border-black transition
          "
        />

        <Link
          to="/products"
          className="
            inline-block mt-8
            text-sm tracking-widest text-black
            border-b border-black pb-1
            hover:text-gray-500 hover:border-gray-500
            transition
          "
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
          onClick={onCheckout}
          className="
            w-full py-5
            bg-black text-white
            text-sm tracking-[0.2em]
            hover:bg-gray-700 hover:-translate-y-1
            transition-all duration-300
          "
        >
          TIẾN HÀNH THANH TOÁN
        </button>

        <p className="text-center text-xs text-gray-400 mt-5">
          Thank you for choosing BAKES.
        </p>
      </div>
    </div>
  );
}
