function ProductDetail({ product, setSelectedProduct, addToCart }) {
  return (
    <div className="p-6">
      <button onClick={() => setSelectedProduct(null)}>← Back</button>

      <div className="grid md:grid-cols-2 gap-6 mt-4">
        <img src={product.image} className="w-full h-80 object-cover" />

        <div>
          <h1 className="text-xl font-bold">{product.name}</h1>
          <p className="text-lg mt-2">₹{product.price}</p>

          <button
            onClick={() => addToCart(product)}
            className="bg-black text-white px-4 py-2 mt-4"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
export default ProductDetail;