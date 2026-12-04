import { supabase } from "../../../supabaseClient";

// Hàm lấy danh sách sản phẩm
export const getProducts = async () => {
  const { data, error } = await supabase
    .from("Products")
    .select("*");

  if (error) {
    console.log("Lỗi lấy sản phẩm:", error.message);
    throw error;
  }

  return data;
};
