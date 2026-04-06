import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { FaHeart, FaArrowLeft } from "react-icons/fa";

function Wishlist({ setPage }) {
  const { wishlist, removeFromWishlist } = useContext(WishlistContext);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => setPage("home")}
          className="flex items-center gap-2 text-blue-500 mb-4"
        >
          <FaArrowLeft />
          <span>Back</span>
        </button>

        <h2 className="text-2xl font-bold mb-6">My Wishlist</h2>

        {wishlist.length === 0 ? (
          <p>No items in wishlist</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {wishlist.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded shadow">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-40 w-full object-cover rounded"
                />
                <h3 className="mt-2 font-medium">{item.name}</h3>

                <div className="flex items-center justify-between mt-2">
                  <p>₹{item.price}</p>
                  <FaHeart className="text-red-500" />
                </div>

                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="mt-3 w-full bg-red-500 text-white py-2 rounded"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;