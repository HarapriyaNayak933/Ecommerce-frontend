import { useState, useEffect } from "react";
import products from "./data/product";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import ProductDetail from "./components/ProductDetail";
import Login from "./components/Login";
import Register from "./components/Register";
import Checkout from "./components/Checkout";
import ForgotPassword from "./components/ForgotPassword";

const categories = ["Electronics", "Men", "Women", "Home", "Grocery", "Beauty"];

function App() {
  const [page, setPage] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [user, setUser] = useState(null);

  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id, type) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              qty: type === "inc" ? item.qty + 1 : Math.max(1, item.qty - 1),
            }
          : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const filteredProducts = products.filter((p) => {
    return (
      (!selectedCategory || p.category === selectedCategory) &&
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  if (page === "login") {
    return <Login setPage={setPage} setUser={setUser} />;
  }

  if (page === "register") {
    return <Register setPage={setPage} />;
  }

  if (page === "checkout") {
    return <Checkout cart={cart} />;
  }

  if (page === "forgot") {
    return <ForgotPassword setPage={setPage} />;
  }

  const images = {
    Electronics: "/images/Electronics.jpg",
    Men: "/images/men.jpg",
    Women: "/images/women.jpg",
    Home: "/images/Home.jpg",
    Grocery: "/images/Grocery.jpg",
    Beauty: "/images/beauty.jpg",
  };

  return (
    <>
      <Navbar
        cartCount={cart.length}
        setCartOpen={setCartOpen}
        setPage={setPage}
        search={search}
        setSearch={setSearch}
        user={user}
      />

      {!selectedCategory && !selectedProduct && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-10 text-center text-black">
          <h1 className="text-3xl font-bold">Big Sale is Live 🔥</h1>
          <p className="mt-2">Up to 50% off on all categories</p>
        </div>
      )}

      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          setSelectedProduct={setSelectedProduct}
          addToCart={addToCart}
        />
      )}

      {!selectedCategory && !selectedProduct && !search && (
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-6 p-6">
          {categories.map((cat) => (
            <div
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className="cursor-pointer bg-white rounded-xl shadow hover:scale-105 transition"
            >
              <img
                src={images[cat]}
                alt={cat}
                className="h-40 w-full object-cover rounded-t-xl"
              />
              <div className="p-4 text-center">
                <h2 className="text-lg font-bold">{cat}</h2>
              </div>
            </div>
          ))}
        </div>
      )}

      {search && !selectedProduct && (
        <div className="p-4">
          <h2 className="text-xl font-bold mb-3">Search Results</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  addToCart={addToCart}
                  setSelectedProduct={setSelectedProduct}
                />
              ))
            ) : (
              <p>No products found</p>
            )}
          </div>
        </div>
      )}

      {selectedCategory && !selectedProduct && (
        <>
          <button
            onClick={() => setSelectedCategory(null)}
            className="m-4 px-4 py-2 bg-gray-200 rounded"
          >
            ← Back
          </button>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
            {filteredProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                addToCart={addToCart}
                setSelectedProduct={setSelectedProduct}
              />
            ))}
          </div>
        </>
      )}

      <CartDrawer
        cart={cart}
        removeFromCart={removeFromCart}
        updateQty={updateQty}
        open={cartOpen}
        setOpen={setCartOpen}
        setPage={setPage}
      />
    </>
  );
}

export default App;