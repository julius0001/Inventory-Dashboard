function ProductList({ products, onDelete }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4 text-center text-blue-600">Product List</h2>

      {products.length === 0 ? (
        <p className="text-gray-500">No products found</p>
      ) : (
        <div className="space-y-2">
          <div className="hidden md:flex justify-between font-semibold text-gray-600 mb-2 px-2">
            <span className="w-1/5">Name</span>
            <span className="w-1/5">Category</span>
            <span className="w-1/5">Price</span>
            <span className="w-1/5">Quantity</span>
            <span className="w-1/5 text-right">Action</span>
        </div>
          {products.map((product, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-50 p-3 rounded-lg"
            >
              <div className="grid grid-cols-2 md:flex gap-4 w-full">
                <span className="w-1/5">
                <strong className="md:hidden">Name: </strong>
                {product.name}
                </span>
                <span className="w-1/5">
                <strong className="md:hidden">Category: </strong>
                {product.category}
                </span>
                <span className="w-1/5">
                <strong className="md:hidden">Price: </strong>
                ${product.price}
                </span>
                <span className="w-1/5">
                <strong className="md:hidden">Quantity: </strong>
                {product.quantity}
                </span>
              </div>

              <button
                onClick={() => onDelete(index)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition mt-2 md:mt-0"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;