import { useEffect, useState } from "react";

function Account({ user, setPage }) {
  const [profile, setProfile] = useState({
    address: "",
    contact: "",
  });

  useEffect(() => {
    const savedProfile = JSON.parse(localStorage.getItem("profile")) || {};
    setProfile({
      address: savedProfile.address || "",
      contact: savedProfile.contact || "",
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow">
        <button
          onClick={() => setPage("home")}
          className="mb-4 text-blue-500"
        >
          ← Back
        </button>

        <h2 className="text-2xl font-bold mb-4">My Account</h2>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500">Name</p>
            <p className="font-medium">{user || "Guest User"}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Address</p>
            <p className="font-medium">
              {profile.address || "No address added yet"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Contact Number</p>
            <p className="font-medium">
              {profile.contact || "No contact number added yet"}
            </p>
          </div>
        </div>

        <button
          onClick={() => setPage("settings")}
          className="mt-6 w-full bg-black text-white py-3 rounded"
        >
          Go to Settings
        </button>
      </div>
    </div>
  );
}

export default Account;