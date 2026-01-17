import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Profile() {
  const [name, setName] = useState("Anas Khan");
  const [email, setEmail] = useState("anaskhan995620@gmail.com");
  const [role, setRole] = useState("User");

  const handleSave = () => alert("Profile updated successfully (Demo)");

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b1020] via-[#111936] to-[#0b1020] text-white flex flex-col relative overflow-hidden">

      {/* Glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl"></div>

      {/* Navbar */}
      <Navbar />

      <div className="pt-[76px] flex-1 flex flex-col md:flex-row overflow-hidden relative">

        
        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-auto flex justify-center">
          <div className="bg-[#141b3d]/80 backdrop-blur-md border border-white/10 p-6 md:p-8 rounded-2xl shadow-xl w-full max-w-2xl">

            <h2 className="text-2xl font-bold mb-6">
              Profile Information
            </h2>

            <div className="flex flex-col gap-6">

              {/* Avatar */}
              <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
                <div className="w-24 h-24 rounded-full bg-blue-500 flex items-center justify-center text-3xl font-bold">
                  {name.charAt(0)}
                </div>

                <div className="text-center md:text-left">
                  <p className="text-gray-300">
                    Change Profile Picture
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    className="mt-2 text-gray-300"
                  />
                </div>
              </div>

              {/* Form */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">

                <div>
                  <label className="text-gray-300 mb-1 block">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[#0b1020] border border-gray-700 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-gray-300 mb-1 block">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[#0b1020] border border-gray-700 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-gray-300 mb-1 block">Role</label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[#0b1020] border border-gray-700 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-gray-300 mb-1 block">Password</label>
                  <input
                    type="password"
                    placeholder="Enter new password"
                    className="w-full p-3 rounded-xl bg-[#0b1020] border border-gray-700 text-white outline-none"
                  />
                </div>
              </div>

              {/* Save Button */}
              <button
                onClick={handleSave}
                className="mt-6 w-full bg-blue-500 hover:bg-blue-600 py-3 rounded-xl font-semibold shadow-lg transition"
              >
                Save Changes
              </button>

            </div>
          </div>
        </main>

      </div>
    </div>
  );
}
