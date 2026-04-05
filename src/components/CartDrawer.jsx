function CartDrawer({ cart, removeFromCart, updateQty, open, setOpen, setPage }) {
  return (
    <div className={`fixed right-0 top-0 w-80 h-full bg-white ${open ? "" : "translate-x-full"} transition`}>
      <div className="p-4 flex justify-between">
        <h2>Cart</h2>
        <button onClick={() => setOpen(false)}>X</button>
      </div>

      {cart.map((item) => (
        <div key={item.id} className="p-2 border-b">
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>

          <div className="flex gap-2 items-center">
            <button onClick={() => updateQty(item.id, "dec")}>-</button>
            <span>{item.qty}</span>
            <button onClick={() => updateQty(item.id, "inc")}>+</button>
          </div>

          <button onClick={() => removeFromCart(item.id)} className="text-red-500">
            Remove
          </button>
        </div>
      ))}

      <button
        onClick={() => setPage("checkout")}
        className="w-full bg-black text-white p-2 mt-4"
      >
        Checkout
      </button>
    </div>
  );
}
export default CartDrawer;