import { FaMapMarkerAlt } from "react-icons/fa";
import { useState } from "react";

function Navbar({ cartCount, setCartOpen, setPage, search, setSearch, user }) {

  const [location, setLocation] = useState(""); // ✅ ADD THIS

  return (
    <div className="bg-black text-white px-6 py-3 flex items-center justify-between gap-4">

      {/* Logo */}
      <h1
        onClick={() => setPage("home")}
        className="text-2xl font-bold cursor-pointer"
      >
        ShopX
      </h1>

      {/* Search */}
      <div className="flex flex-1 max-w-xl">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for products..."
          className="w-full px-4 py-2 rounded-l text-black outline-none"
        />
        <button className="bg-yellow-400 px-4 rounded-r text-black">
          🔍
        </button>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {user ? (
          <span className="text-sm">Hi, {user}</span>
        ) : (
          <button onClick={() => setPage("login")}>Login</button>
        )}

        <button onClick={() => setPage("register")}>Register</button>

        <button onClick={() => setCartOpen(true)}>
          🛒 {cartCount}
        </button>

        {/* LOCATION */}
        <button
          onClick={() => {
            navigator.geolocation.getCurrentPosition((pos) => {
              setLocation(
                `${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)}`
              );
            });
          }}
          className="flex items-center gap-1 bg-white text-black px-2 py-1 rounded"
        >
          <FaMapMarkerAlt />
          <span className="text-xs">
            {location || "Set Location"}
          </span>
        </button>

      </div>
    </div>
  );
}

export default Navbar;