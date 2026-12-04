import { useState } from "react";
import { addProduct } from "../services/productService";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const product = {
        name: name,
        price: Number(price),
        description: description,
        image: image,
      };

      await addProduct(product);

      alert("Thêm sản phẩm thành công!");

      // Xóa dữ liệu trong form
      setName("");
      setPrice("");
      setDescription("");
      setImage("");
    } catch (error) {
      alert("Thêm sản phẩm thất bại!");
    }
  };

  return (
    <div>
      <h2>Thêm sản phẩm</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Tên sản phẩm"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Giá sản phẩm"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <textarea
          placeholder="Mô tả sản phẩm"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="text"
          placeholder="Link hình ảnh"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <button type="submit">Thêm sản phẩm</button>
      </form>
    </div>
  );
}
