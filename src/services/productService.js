import { supabase } from "../supabaseClient";

// Lấy danh sách tất cả sản phẩm
export async function getProducts() {
  const { data, error } = await supabase.from("Products").select("*");

  if (error) {
    console.log("Lỗi lấy sản phẩm:", error.message);
    throw error;
  }

  return data || [];
}
