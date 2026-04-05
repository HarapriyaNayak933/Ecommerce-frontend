import { useState } from "react";

function Login({ setPage, setUser }) {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const found = users.find(
      (u) =>
        (u.email === form.email || u.phone === form.email) &&
        u.password === btoa(form.password) // basic encoding
    );

    if (found) {
      setUser(found.name);
      setPage("home");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 w-80 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>

        <input
          placeholder="Email or Phone"
          className="w-full border p-2 mb-3 rounded"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-3 rounded"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-black text-white py-2 rounded"
        >
          Login
        </button>

        <p
          onClick={() => setPage("forgot")}
          className="text-sm text-blue-500 mt-2 cursor-pointer text-center"
        >
          Forgot Password?
        </p>

        <p
          onClick={() => setPage("register")}
          className="text-sm mt-2 text-center cursor-pointer"
        >
          Create account
        </p>
      </div>
    </div>
  );
}

export default Login;