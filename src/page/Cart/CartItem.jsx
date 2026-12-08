import React from "react";
import { Link } from "react-router-dom";

export function CartItem({
  item,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
}) {
  const formatPrice = (price) => Number(price).toLocaleString("vi-VN") + "đ";

  return (
    <div
      className="
        grid grid-cols-1
        md:grid-cols-[2.5fr_1fr_1.2fr_1fr]
        items-center
        gap-5 md:gap-4
        py-7
        border-b border-gray-200
      "
    >
      {/* THÔNG TIN SẢN PHẨM */}
      <div className="flex items-center gap-5">
        <Link
          to={`/productdetail/${item.id}`}
          className="
            w-24 h-24 md:w-32 md:h-32
            shrink-0 overflow-hidden
            bg-gray-100
          "
        >
          <img
            src={item.image}
            alt={item.name}
            className="
              w-full h-full object-cover
              transition-transform duration-700
              hover:scale-110
            "
          />
        </Link>

        <div>
          <Link to={`/productdetail/${item.id}`}>
            <h3
              className="
                text-base md:text-lg
                font-medium text-black
                hover:text-gray-500
                transition
              "
            >
              {item.name}
            </h3>
          </Link>

          <button
            type="button"
            onClick={() => removeFromCart(item.id)}
            className="
              mt-3 text-xs tracking-widest
              text-gray-500 border-b border-gray-300
              hover:text-black hover:border-black
              transition
            "
          >
            REMOVE
          </button>
        </div>
      </div>

      {/* ĐƠN GIÁ */}
      <div
        className="
          flex justify-between md:justify-center
          items-center text-sm md:text-base text-black
        "
      >
        <span className="md:hidden text-xs text-gray-500">ĐƠN GIÁ</span>

        {formatPrice(item.price)}
      </div>

      {/* SỐ LƯỢNG */}
      <div className="flex justify-between md:justify-center items-center">
        <span className="md:hidden text-xs text-gray-500">SỐ LƯỢNG</span>

        <div className="flex items-center border border-gray-200 bg-white">
          <button
            type="button"
            onClick={() => decreaseQuantity(item.id)}
            className="w-10 h-10 text-lg hover:bg-gray-100 transition"
          >
            −
          </button>

          <span className="w-10 text-center text-sm">{item.quantity}</span>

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
      <div
        className="
          flex justify-between md:justify-end
          items-center text-base font-medium text-black
        "
      >
        <span className="md:hidden text-xs text-gray-500">THÀNH TIỀN</span>

        {formatPrice(Number(item.price) * Number(item.quantity))}
      </div>
    </div>
  );
}
