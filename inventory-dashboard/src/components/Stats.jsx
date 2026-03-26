/** @format */

function Stats({ totalProducts, totalQuantity }) {
  return (
    <div className="flex justify-between text-sm md:text-base">
      <p>Total Product: {totalProducts}</p>
      <p>Total Quantity: {totalQuantity}</p>
    </div>
  );
}

export default Stats;
