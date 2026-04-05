import { useState } from "react";

function ForgotPassword({ setPage }) {
  const [email, setEmail] = useState("");

  const handleReset = () => {
    alert("Reset link sent (demo)");
    setPage("login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-6 shadow rounded">
        <h2 className="text-lg mb-3">Reset Password</h2>

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
          className="border p-2 mb-3 w-full"
        />

        <button
          onClick={handleReset}
          className="bg-black text-white p-2 w-full"
        >
          Send Link
        </button>
      </div>
    </div>
  );
}

export default ForgotPassword;