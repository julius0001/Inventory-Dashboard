/** @format */

import { useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import SearchBar from "./components/SearchBar";
import Stats from "./components/Stats";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const handleAddProduct = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  const handleDelete = (index) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );

  const totalProducts = products.length;

  const totalQuantity = products.reduce(
    (sum, product) => sum + Number(product.quantity),
    0,
  );

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="w-full max-w-5xl space-y-6">
        <h1 className="text-3xl font-bold text-center text-blue-800">
          Product Inventory Dashboard
        </h1>

        <ProductForm onAdd={handleAddProduct} />

        <div className="bg-white p-6 rounded-xl shadow space-y-6">
          <SearchBar search={search} setSearch={setSearch} />
          <Stats totalProducts={totalProducts} totalQuantity={totalQuantity} />
        </div>

        <ProductList products={filteredProducts} onDelete={handleDelete} />
      </div>
    </div>
  );
}

export default App;
