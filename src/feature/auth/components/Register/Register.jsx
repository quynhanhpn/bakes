import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

export function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Kiểm tra định dạng email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const isNameValid = name.trim().length >= 2;
  const isEmailValid = emailRegex.test(email.trim());
  const isPasswordValid = password.length >= 6;

  // Chỉ cho phép đăng ký khi tất cả thông tin hợp lệ
  const canRegister =
    isNameValid && isEmailValid && isPasswordValid && !loading;

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!canRegister) return;

    setError("");

    try {
      setLoading(true);

      await register(name.trim(), email.trim(), password);

      alert(
        "Đăng ký thành công! Hãy kiểm tra email nếu Supabase yêu cầu xác nhận.",
      );

      navigate("/login");
    } catch (err) {
      setError(err.message || "Đăng ký thất bại!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F3F1] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 bg-white shadow-xl overflow-hidden">
        {/* Phần giới thiệu BAKES */}
        <div className="hidden md:flex flex-col justify-center items-center bg-[#DFDFDC] px-12 py-16 text-center">
          <p className="text-sm tracking-[6px] text-[#777] mb-8">WELCOME TO</p>

          <h1 className="text-6xl font-serif tracking-[12px] text-[#30302F]">
            BAKES
          </h1>

          <div className="w-16 h-[1px] bg-[#888] my-8"></div>

          <p className="text-[#555] text-sm leading-7 max-w-sm">
            Nơi những chiếc bánh ngọt được tạo nên bằng sự tỉ mỉ, tinh tế và
            tình yêu dành cho từng hương vị.
          </p>

          <p className="mt-12 text-xs tracking-[3px] text-[#777]">
            MADE WITH LOVE
          </p>
        </div>

        {/* Form đăng ký */}
        <div className="flex flex-col justify-center px-6 py-12 sm:px-12 md:px-14">
          <div className="max-w-md w-full mx-auto">
            <h2 className="text-3xl font-serif text-[#252525] mb-3">
              Create Account
            </h2>

            <p className="text-sm text-[#777] mb-9">
              Tạo tài khoản để trải nghiệm cùng BAKES
            </p>

            <form onSubmit={handleRegister} className="space-y-6">
              {/* Họ và tên */}
              <div>
                <label className="block text-sm font-medium text-[#333] mb-2">
                  Họ và tên
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError("");
                  }}
                  placeholder="Nhập họ và tên"
                  className="w-full border border-[#ddd] px-4 py-3 text-sm text-[#252525] outline-none transition focus:border-[#555]"
                />

                {name.length > 0 && (
                  <p
                    className={`text-xs mt-2 ${
                      isNameValid ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {isNameValid
                      ? "✓ Họ tên hợp lệ"
                      : "Họ tên phải có ít nhất 2 ký tự"}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-[#333] mb-2">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="Nhập email"
                  className="w-full border border-[#ddd] px-4 py-3 text-sm text-[#252525] outline-none transition focus:border-[#555]"
                />

                {email.length > 0 && (
                  <p
                    className={`text-xs mt-2 ${
                      isEmailValid ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {isEmailValid
                      ? "✓ Email hợp lệ"
                      : "Vui lòng nhập email đúng định dạng"}
                  </p>
                )}
              </div>

              {/* Mật khẩu */}
              <div>
                <label className="block text-sm font-medium text-[#333] mb-2">
                  Mật khẩu
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    placeholder="Nhập mật khẩu"
                    className="w-full border border-[#ddd] px-4 py-3 pr-16 text-sm text-[#252525] outline-none transition focus:border-[#555]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#777] hover:text-[#252525]"
                  >
                    {showPassword ? "ẨN" : "HIỆN"}
                  </button>
                </div>

                {password.length > 0 && (
                  <p
                    className={`text-xs mt-2 ${
                      isPasswordValid ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {isPasswordValid
                      ? "✓ Mật khẩu hợp lệ"
                      : "Mật khẩu phải có ít nhất 6 ký tự"}
                  </p>
                )}
              </div>

              {/* Thông báo lỗi từ Supabase */}
              {error && <p className="text-red-600 text-sm">{error}</p>}

              {/* Nút đăng ký */}
              <button
                type="submit"
                disabled={!canRegister}
                className={`w-full py-3 text-sm font-medium tracking-[2px] transition duration-300 ${
                  canRegister
                    ? "bg-[#30302F] text-white hover:-translate-y-1 hover:shadow-lg"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                {loading ? "ĐANG ĐĂNG KÝ..." : "ĐĂNG KÝ"}
              </button>
            </form>

            <p className="text-center text-sm text-[#777] mt-8">
              Đã có tài khoản?{" "}
              <Link
                to="/login"
                className="font-semibold text-[#30302F] hover:underline"
              >
                Đăng nhập ngay
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
