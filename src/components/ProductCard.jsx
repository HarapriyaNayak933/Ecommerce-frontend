function ProductCard({ product, addToCart, setSelectedProduct }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <img
        src={product.image}
        className="h-40 w-full object-cover cursor-pointer"
        onClick={() => setSelectedProduct(product)}
      />
      <h2>{product.name}</h2>
      <p>₹{product.price}</p>

      <button
        onClick={() => addToCart(product)}
        className="bg-black text-white w-full mt-2 py-1"
      >
        Add to Cart
      </button>
    </div>
  );
}
export default ProductCard;