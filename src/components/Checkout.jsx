import { useState } from "react";

function Checkout({ cart }) {
  const [address, setAddress] = useState("");

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setAddress(`Lat: ${pos.coords.latitude}, Lng: ${pos.coords.longitude}`);
      },
      () => {
        alert("Location permission denied");
      }
    );
  };

  const placeOrder = () => {
    if (!address) {
      alert("Please enter delivery address");
      return;
    }

    const order = {
      id: Date.now(),
      items: cart,
      total,
      address,
      date: new Date().toLocaleString(),
    };

    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    localStorage.setItem("orders", JSON.stringify([...existingOrders, order]));

    alert("Order placed successfully");
    localStorage.removeItem("cart");
    window.location.reload();
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-xl mb-4 font-semibold">Checkout</h2>

      <div className="mb-4 border p-3">
        <h3 className="font-semibold mb-2">Order Summary</h3>

        {cart.map((item) => (
          <div key={item.id} className="flex justify-between text-sm mb-1">
            <span>
              {item.name} x {item.qty}
            </span>
            <span>₹{item.price * item.qty}</span>
          </div>
        ))}

        <hr className="my-2" />

        <div className="flex justify-between font-semibold">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
      </div>

      <textarea
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Enter delivery address"
        className="w-full border p-2 mb-3"
      />

      <button onClick={getLocation} className="bg-gray-300 px-3 py-1 mb-3">
        Use Current Location
      </button>

      <button onClick={placeOrder} className="bg-black text-white px-4 py-2 w-full">
        Place Order
      </button>
    </div>
  );
}

export default Checkout;