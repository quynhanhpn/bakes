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

// Lấy chi tiết một sản phẩm theo ID
export async function getProductById(id) {
  const { data, error } = await supabase
    .from("Products")
    .select("*")
    .eq("id", Number(id))
    .single();

  if (error) {
    console.log("Lỗi lấy chi tiết sản phẩm:", error.message);
    throw error;
  }

  return data;
}
