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

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      await register(name, email, password);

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
    <div className="min-h-screen flex items-center justify-center bg-[#fffafa] px-4 py-10">
      <div className="w-full max-w-md bg-white p-8 shadow-lg rounded-lg">
        <h1 className="text-3xl font-bold text-center text-[#8b0000] mb-2">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Đăng ký tài khoản Sweet Cake
        </p>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="block mb-2 font-medium">Họ và tên</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nhập họ và tên"
              required
              className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-[#8b0000]"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Nhập email"
              required
              className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-[#8b0000]"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Mật khẩu</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu"
              minLength={6}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-[#8b0000]"
            />
          </div>

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#8b0000] text-white py-3 rounded-md font-semibold hover:bg-[#600000] transition disabled:opacity-50"
          >
            {loading ? "Đang đăng ký..." : "ĐĂNG KÝ"}
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Đã có tài khoản?{" "}
          <Link
            to="/login"
            className="text-[#8b0000] font-semibold hover:underline"
          >
            Đăng nhập ngay
          </Link>
        </p>
      </div>
    </div>
  );
}
