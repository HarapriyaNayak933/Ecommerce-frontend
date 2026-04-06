import { useState, useEffect } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaMoon,
  FaSun,
  FaArrowLeft,
} from "react-icons/fa";

function Settings({ setPage }) {
  const [address, setAddress] = useState("");
  const [contact, setContact] = useState("");
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    const savedProfile = JSON.parse(localStorage.getItem("profile")) || {};
    setAddress(savedProfile.address || "");
    setContact(savedProfile.contact || "");
  }, []);

  const saveSettings = () => {
    const oldProfile = JSON.parse(localStorage.getItem("profile")) || {};

    localStorage.setItem(
      "profile",
      JSON.stringify({
        ...oldProfile,
        address,
        contact,
      })
    );

    localStorage.setItem("theme", theme);
    alert("Settings saved");
    setPage("home");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow p-6">
        <button
          onClick={() => setPage("home")}
          className="flex items-center gap-2 text-blue-500 mb-6"
        >
          <FaArrowLeft />
          <span>Back</span>
        </button>

        <h2 className="text-2xl font-bold mb-6">Settings</h2>

        <div className="space-y-5">
          <div className="border rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <FaMapMarkerAlt />
              <h3 className="font-semibold">Address</h3>
            </div>

            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Add or change address"
              className="w-full border p-3 rounded"
            />
          </div>

          <div className="border rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <FaPhoneAlt />
              <h3 className="font-semibold">Contact Number</h3>
            </div>

            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Enter contact number"
              className="w-full border p-3 rounded"
            />
          </div>

          <div className="border rounded-xl p-4">
            <h3 className="font-semibold mb-3">Appearance</h3>

            <div className="flex gap-3">
              <button
                onClick={() => setTheme("light")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                  theme === "light"
                    ? "bg-black text-white"
                    : "bg-white text-black"
                }`}
              >
                <FaSun />
                <span>Light</span>
              </button>

              <button
                onClick={() => setTheme("dark")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                  theme === "dark"
                    ? "bg-black text-white"
                    : "bg-white text-black"
                }`}
              >
                <FaMoon />
                <span>Dark</span>
              </button>
            </div>
          </div>

          <button
            onClick={saveSettings}
            className="w-full bg-black text-white py-3 rounded-xl"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;