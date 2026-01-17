export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0b1020] to-[#111936] text-white px-4">

      <div className="bg-[#141b3d] p-8 rounded-2xl shadow-xl w-full max-w-md">

        <h2 className="text-3xl font-bold mb-6 text-center">
          Welcome Back
        </h2>

        <p className="text-gray-400 text-center mb-8">
          Login to continue your AI interview prep
        </p>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded-lg bg-[#0b1020] border border-[#1b2350] outline-none focus:border-blue-500"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-6 rounded-lg bg-[#0b1020] border border-[#1b2350] outline-none focus:border-blue-500"
        />

        <button className="w-full bg-blue-500 hover:bg-blue-600 p-3 rounded-lg font-semibold shadow-lg">
          Login
        </button>

        <p className="text-center text-gray-400 mt-6">
          Don’t have an account?{" "}
          <a href="/register" className="text-blue-400 hover:underline">
            Register
          </a>
        </p>

      </div>
    </div>
  );
}
