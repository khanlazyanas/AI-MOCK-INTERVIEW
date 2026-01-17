import Navbar from "../components/Navbar";

export default function Feedback() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b1020] via-[#111936] to-[#0b1020] text-white flex flex-col relative overflow-hidden">

      {/* Glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl"></div>

      {/* Navbar */}
      <Navbar />

      <div className="pt-[76px] flex-1 flex flex-col md:flex-row overflow-hidden relative">

        
        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-auto flex justify-center items-center">
          <div className="bg-[#141b3d]/80 backdrop-blur-md border border-white/10 p-6 md:p-8 rounded-2xl shadow-xl w-full max-w-xl text-white">

            <h2 className="text-2xl font-bold mb-4">
              AI Feedback
            </h2>

            <p className="mb-4 text-gray-300">
              Your answer was good, but you should explain the Virtual DOM more clearly.
            </p>

            <p className="font-semibold text-green-400 mb-6">
              Score: 75%
            </p>

            <a
              href="/dashboard"
              className="block text-center bg-blue-500 hover:bg-blue-600 py-3 rounded-xl font-semibold shadow-lg transition"
            >
              Back to Dashboard
            </a>

          </div>
        </main>

      </div>
    </div>
  );
}
