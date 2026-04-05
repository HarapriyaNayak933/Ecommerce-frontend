import { useState } from "react";

function Register({ setPage }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });

  const handleRegister = () => {
    if (form.password !== form.confirm) {
      alert("Passwords do not match");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    users.push({
      name: form.name,
      email: form.email,
      phone: form.phone,
      password: btoa(form.password),
    });

    localStorage.setItem("users", JSON.stringify(users));
    alert("Registered successfully");
    setPage("login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 w-80 rounded-xl shadow-lg">
        <h2 className="text-xl font-bold mb-4 text-center">
          Create Account
        </h2>

        <input
          placeholder="Name"
          className="w-full border p-2 mb-2 rounded"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Email"
          className="w-full border p-2 mb-2 rounded"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          placeholder="Phone"
          className="w-full border p-2 mb-2 rounded"
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-2 rounded"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full border p-2 mb-3 rounded"
          onChange={(e) => setForm({ ...form, confirm: e.target.value })}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
        >
          Register
        </button>

        <p
          onClick={() => setPage("login")}
          className="text-center mt-3 text-blue-500 cursor-pointer"
        >
          Already have account?
        </p>
      </div>
    </div>
  );
}

export default Register;