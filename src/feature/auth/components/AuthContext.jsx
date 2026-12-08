import React, { createContext, useContext, useState, useEffect } from "react";

import { supabase } from "../../../supabaseClient";

const AuthContext = createContext();

// Provider quản lý trạng thái đăng nhập toàn ứng dụng
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  // Lấy quyền người dùng từ bảng profiles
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

  // Kiểm tra session và theo dõi trạng thái đăng nhập
  useEffect(() => {
    let active = true;

    // Lấy session hiện tại
    const loadSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        const currentUser = data.session?.user ?? null;

        if (!active) return;

        setUser(currentUser);

        if (currentUser) {
          try {
            const userRole = await getUserRole(currentUser.id);

            if (active) {
              setRole(userRole);
            }
          } catch (error) {
            console.error("Không lấy được quyền:", error);

            if (active) {
              setRole(null);
            }
          }
        } else {
          setRole(null);
        }
      } catch (error) {
        console.error("Lỗi kiểm tra đăng nhập:", error);

        if (active) {
          setUser(null);
          setRole(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadSession();

    // Theo dõi đăng nhập và đăng xuất từ Supabase
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      const currentUser = session?.user ?? null;

      if (!active) return;

      setUser(currentUser);

      // Khi đăng xuất
      if (!currentUser) {
        setRole(null);
        setLoading(false);
        return;
      }

      // Lấy quyền người dùng
      Promise.resolve().then(async () => {
        try {
          const userRole = await getUserRole(currentUser.id);

          if (active) {
            setRole(userRole);
          }
        } catch (error) {
          console.error("Không lấy được quyền:", error);

          if (active) {
            setRole(null);
          }
        } finally {
          if (active) {
            setLoading(false);
          }
        }
      });
    });

    // Hủy theo dõi khi component bị gỡ
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  // ĐĂNG KÝ
  const register = async (name, email, password) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        },
      },
    });

    if (error) throw error;

    return data;
  };

  // ĐĂNG NHẬP
  const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    const userRole = await getUserRole(data.user.id);

    setUser(data.user);
    setRole(userRole);

    return userRole;
  };

  // ĐĂNG XUẤT
  const logout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw error;
    }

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

// Hook sử dụng AuthContext ở các component khác
export function useAuth() {
  return useContext(AuthContext);
}
