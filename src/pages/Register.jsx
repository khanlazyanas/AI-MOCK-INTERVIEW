import Navbar from "../components/Navbar";

export default function Register() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#0b1020] to-[#111936] text-white px-4">
      {/* Navbar */}
      <Navbar />

      {/* Main content with padding-top */}
      <div className="pt-[76px] flex-1 flex items-center justify-center">
        <div className="bg-[#141b3d] p-8 rounded-2xl shadow-xl w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6 text-center">Create Account</h2>
          <p className="text-gray-400 text-center mb-8">Start your AI mock interview journey</p>

          <input type="text" placeholder="Full Name" className="w-full p-3 mb-4 rounded-lg bg-[#0b1020] border border-[#1b2350] outline-none focus:border-green-500" />
          <input type="email" placeholder="Email" className="w-full p-3 mb-4 rounded-lg bg-[#0b1020] border border-[#1b2350] outline-none focus:border-green-500" />
          <input type="password" placeholder="Password" className="w-full p-3 mb-6 rounded-lg bg-[#0b1020] border border-[#1b2350] outline-none focus:border-green-500" />

          <button className="w-full bg-blue-500 hover:bg-blue-600 p-3 rounded-lg font-semibold shadow-lg">Register</button>

          <p className="text-center text-gray-400 mt-6">
            Already have an account? <a href="/login" className="text-green-400 hover:underline">Login</a>
          </p>
        </div>
      </div>
    </div>
  );
}
