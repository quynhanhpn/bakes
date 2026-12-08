import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { ROUTES } from "../../../../constant/routes";

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Kiểm tra định dạng email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isEmailValid = emailRegex.test(email.trim());

  // Kiểm tra mật khẩu tối thiểu 6 ký tự
  const isPasswordValid = password.length >= 6;

  // Chỉ cho phép đăng nhập khi cả hai hợp lệ
  const canLogin = isEmailValid && isPasswordValid && !loading;

  const handleLogin = async (e) => {
    e.preventDefault();

    // Kiểm tra lại trước khi gửi yêu cầu
    if (!canLogin) return;

    setError("");

    try {
      setLoading(true);

      const userRole = await login(email.trim(), password);

      alert("Đăng nhập thành công!");

      if (userRole === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError("Email hoặc mật khẩu không chính xác!");
    } finally {
      setLoading(false);
    }
  };

  // Style input
  const inputClass = `
    w-full bg-white
    border px-4 py-4
    text-sm text-black
    outline-none
    placeholder:text-gray-400
    transition duration-300
  `;

  return (
    <div
      className="
      min-h-screen
      bg-[#F3F3F1]
      flex items-center justify-center
      px-4 py-16
      font-sans
    "
    >
      <div
        className="
        w-full max-w-[1100px]
        grid grid-cols-1 md:grid-cols-2
        bg-white
        shadow-[0_10px_50px_rgba(0,0,0,0.06)]
      "
      >
        {/* LEFT - BRANDING */}
        <div
          className="
          hidden md:flex
          flex-col justify-between
          bg-[#DFDFDC]
          p-10 lg:p-14
          min-h-[620px]
        "
        >
          <div>
            <p
              className="
              text-xs tracking-[0.3em]
              text-[#777777] mb-8
            "
            >
              WELCOME TO
            </p>

            <h1
              className="
              text-6xl lg:text-7xl
              font-semibold tracking-tight
              text-[#252525]
            "
            >
              BAKES
            </h1>

            <div className="w-14 h-[1px] bg-[#777777] mt-8" />
          </div>

          <div>
            <p
              className="
              text-3xl lg:text-4xl
              font-serif leading-[1.4]
              text-[#30302F]
            "
            >
              A little sweetness makes life more beautiful.
            </p>

            <p
              className="
              text-sm text-[#777777]
              mt-6 leading-7
            "
            >
              Đăng nhập để tiếp tục khám phá những chiếc bánh và trải nghiệm
              ngọt ngào tại BAKES.
            </p>
          </div>

          <p
            className="
            text-xs tracking-[0.2em]
            text-[#777777]
          "
          >
            BAKES SAIGON
          </p>
        </div>

        {/* RIGHT - LOGIN FORM */}
        <div
          className="
          flex flex-col justify-center
          px-7 py-12 md:px-10
          lg:px-16 lg:py-16
        "
        >
          {/* MOBILE LOGO */}
          <div className="md:hidden text-center mb-10">
            <h1
              className="
              text-5xl font-semibold
              tracking-tight text-[#252525]
            "
            >
              BAKES
            </h1>

            <p
              className="
              text-xs tracking-[0.25em]
              text-gray-400 mt-3
            "
            >
              WELCOME TO BAKES
            </p>
          </div>

          {/* TITLE */}
          <div className="mb-10">
            <p
              className="
              text-xs tracking-[0.25em]
              text-gray-400 mb-4
            "
            >
              YOUR ACCOUNT
            </p>

            <h2
              className="
              text-3xl md:text-4xl
              font-serif font-normal
              text-[#252525]
            "
            >
              Welcome Back
            </h2>

            <p
              className="
              text-sm text-gray-500
              mt-4 leading-6
            "
            >
              Đăng nhập vào tài khoản BAKES của bạn.
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleLogin} className="space-y-7">
            {/* EMAIL */}
            <div>
              <label
                className="
                block text-sm font-medium
                text-[#303030] mb-3
              "
              >
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                placeholder="Nhập địa chỉ email"
                required
                className={`
                  ${inputClass}
                  ${
                    email.length > 0
                      ? isEmailValid
                        ? "border-gray-200 focus:border-black"
                        : "border-red-400 focus:border-red-500"
                      : "border-gray-200 focus:border-black"
                  }
                `}
              />

              {/* EMAIL VALIDATION */}
              {email.length > 0 && (
                <p
                  className={`
                  text-xs mt-2
                  ${isEmailValid ? "text-green-700" : "text-red-500"}
                `}
                >
                  {isEmailValid
                    ? "✓ Email hợp lệ"
                    : "Vui lòng nhập email đúng định dạng."}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div>
              <label
                className="
                block text-sm font-medium
                text-[#303030] mb-3
              "
              >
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
                  required
                  className={`
                    ${inputClass}
                    pr-16
                    ${
                      password.length > 0
                        ? isPasswordValid
                          ? "border-gray-200 focus:border-black"
                          : "border-red-400 focus:border-red-500"
                        : "border-gray-200 focus:border-black"
                    }
                  `}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="
                    absolute right-4 top-1/2
                    -translate-y-1/2
                    text-xs text-gray-500
                    hover:text-black transition
                  "
                >
                  {showPassword ? "ẨN" : "HIỆN"}
                </button>
              </div>

              {/* PASSWORD VALIDATION */}
              {password.length > 0 && (
                <p
                  className={`
                  text-xs mt-2
                  ${isPasswordValid ? "text-green-700" : "text-red-500"}
                `}
                >
                  {isPasswordValid
                    ? "✓ Mật khẩu hợp lệ"
                    : "Mật khẩu phải có ít nhất 6 ký tự."}
                </p>
              )}
            </div>

            {/* LOGIN ERROR FROM SUPABASE */}
            {error && (
              <div
                className="
                bg-[#F5F5F5]
                border border-gray-200
                px-4 py-3
                text-sm text-red-600
              "
              >
                {error}
              </div>
            )}

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={!canLogin}
              className={`
                w-full py-4
                text-sm tracking-[0.2em]
                font-medium
                transition-all duration-300
                ${
                  canLogin
                    ? "bg-[#30302F] text-white hover:bg-[#555552] hover:-translate-y-1 cursor-pointer"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }
              `}
            >
              {loading ? "ĐANG ĐĂNG NHẬP..." : "ĐĂNG NHẬP"}
            </button>
          </form>

          {/* REGISTER */}
          <div
            className="
            border-t border-gray-200
            mt-10 pt-7 text-center
          "
          >
            <p className="text-sm text-gray-500">Chưa có tài khoản?</p>

            <Link
              to={ROUTES.REGISTER}
              className="
                inline-block mt-3
                text-sm font-semibold
                text-[#252525]
                border-b border-[#252525]
                pb-1
                hover:text-gray-500
                hover:border-gray-400
                transition
              "
            >
              TẠO TÀI KHOẢN
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

