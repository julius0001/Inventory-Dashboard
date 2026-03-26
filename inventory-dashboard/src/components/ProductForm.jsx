/** @format */

import { useState } from "react";

function ProductForm({ onAdd }) {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.price || !formData.quantity) return;

    onAdd({
      ...formData,
      price: Number(formData.price),
      quantity: Number(formData.quantity),
    });

    setFormData({
      name: "",
      category: "",
      price: "",
      quantity: "",
    });
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4 text-center text-blue-600">Add Product</h2>

      <div className="grid md:grid-cols-2 gap-4">
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 rounded"
          placeholder="Product Name"
        />
        <input
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="border p-2 rounded"
          placeholder="Category"
        />
        <input
          name="price"
          value={formData.price}
          onChange={handleChange}
          className="border p-2 rounded"
          placeholder="Price"
        />
        <input
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          className="border p-2 rounded"
          placeholder="Quantity"
        />
      </div>
       <div className="flex justify-center">
      <button onClick={handleSubmit} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition mt-4 ">
        Add Product
      </button>
      </div>
    </div>
  );
}

export default ProductForm;
