import React, { createContext, useContext, useState, useEffect } from "react";

import { supabase } from "../../../supabaseClient";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  // Lấy quyền của người dùng từ bảng profiles
  const getUserRole = async (userId) => {
    const { data, error } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .single();

    if (error) {
      throw error;
    }

    return data.role;
  };

  // Kiểm tra đăng nhập và khôi phục session
  useEffect(() => {
    let active = true;

    const loadSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        const currentUser = data.session?.user ?? null;

        if (!active) return;

        setUser(currentUser);

        if (currentUser) {
          const userRole = await getUserRole(currentUser.id);

          if (active) {
            setRole(userRole);
          }
        } else {
          setRole(null);
        }
      } catch (error) {
        console.error("Lỗi kiểm tra đăng nhập:", error);
        if (active) {
          setRole(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadSession();

    // Theo dõi trạng thái đăng nhập
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      const currentUser = session?.user ?? null;

      setUser(currentUser);

      if (!currentUser) {
        setRole(null);
        setLoading(false);
        return;
      }

      // Lấy role sau callback để tránh giữ auth lock
      setTimeout(async () => {
        try {
          const userRole = await getUserRole(currentUser.id);

          if (active) {
            setRole(userRole);
          }
        } catch (error) {
          console.error("Không lấy được quyền:", error);
          if (active) setRole(null);
        } finally {
          if (active) setLoading(false);
        }
      }, 0);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  // Đăng ký
  const register = async (name, email, password) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
      },
    });

    if (error) throw error;

    // Hồ sơ profiles được tạo tự động bằng trigger Supabase
    return data;
  };

  // Đăng nhập
  const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    // Lấy quyền tài khoản
    const userRole = await getUserRole(data.user.id);

    setUser(data.user);
    setRole(userRole);

    return userRole;
  };

  // Đăng xuất
  const logout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;

    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        loading,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Sử dụng AuthContext
export function useAuth() {
  return useContext(AuthContext);
}
