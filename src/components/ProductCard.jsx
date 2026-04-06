import { useContext } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { WishlistContext } from "../context/WishlistContext";

function ProductCard({ product, addToCart, setSelectedProduct }) {
  const {
    wishlist = [],
    addToWishlist,
    removeFromWishlist,
  } = useContext(WishlistContext);

  const isInWishlist = wishlist.some((item) => item.id === product.id);

  const toggleWishlist = (e) => {
    e.stopPropagation();

    if (isInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 w-full object-cover cursor-pointer rounded"
        onClick={() => setSelectedProduct(product)}
      />

      <h2 className="mt-2 font-medium text-black">{product.name}</h2>

      <div className="flex items-center justify-between mt-1">
        <p className="font-semibold text-black">₹{product.price}</p>

        <button onClick={toggleWishlist} className="text-red-500 text-lg">
          {isInWishlist ? <FaHeart /> : <FaRegHeart />}
        </button>
      </div>

      <button
        onClick={() => addToCart(product)}
        className="bg-black text-white w-full mt-2 py-1 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;