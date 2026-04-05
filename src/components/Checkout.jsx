import { useState } from "react";

function Checkout({ cart }) {
  const [address, setAddress] = useState("");

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setAddress(
          `Lat: ${pos.coords.latitude}, Lng: ${pos.coords.longitude}`
        );
      },
      () => {
        alert("Location permission denied");
      }
    );
  };

  return (
    <div className="p-6">
      <h2 className="text-xl mb-3">Checkout</h2>

      <textarea
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Enter delivery address"
        className="w-full border p-2 mb-3"
      />

      <button
        onClick={getLocation}
        className="bg-gray-300 px-3 py-1 mb-3"
      >
        Use Current Location
      </button>

      <button
        onClick={() => alert("Order placed")}
        className="bg-black text-white px-4 py-2"
      >
        Place Order
      </button>
    </div>
  );
}

export default Checkout;