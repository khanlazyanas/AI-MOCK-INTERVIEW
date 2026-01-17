export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b1020] via-[#111936] to-[#0b1020] text-white flex flex-col md:flex-row relative overflow-hidden">

      {/* Glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl"></div>

      {/* Main Content */}
      <main className="relative flex-1 p-4 md:p-8 overflow-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 md:gap-0">
          <h1 className="text-2xl md:text-3xl font-bold">
            Welcome Back, Anas Khan!
          </h1>

          <input
            type="text"
            placeholder="Search..."
            className="bg-[#141b3d]/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-lg outline-none w-full md:w-64 text-white placeholder-gray-400"
          />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
          <StatCard title="Interviews Taken" value="5" color="text-blue-400" />
          <StatCard title="Average Score" value="78%" color="text-green-400" />
          <StatCard title="Weak Areas" value="JavaScript, DSA" color="text-yellow-400" />
          <StatCard title="Pending Reviews" value="2" color="text-red-400" />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">

          {/* Performance Chart */}
          <div className="lg:col-span-2 bg-[#141b3d]/80 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/10">
            <h2 className="text-xl font-semibold mb-4">
              Performance Overview
            </h2>

            <div className="h-48 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center text-gray-400 border border-white/10">
              Chart Placeholder
            </div>
          </div>

          {/* Progress */}
          <div className="bg-[#141b3d]/80 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/10">
            <h2 className="text-xl font-semibold mb-4">
              Interview Progress
            </h2>

            <ProgressBar label="Frontend" value={72} color="bg-blue-500" />
            <ProgressBar label="Backend" value={45} color="bg-purple-500" />
            <ProgressBar label="DSA" value={60} color="bg-cyan-500" />
            <ProgressBar label="System Design" value={85} color="bg-pink-500" />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 md:mt-10 flex flex-col md:flex-row gap-4">
          <a
            href="/resume-upload"
            className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-xl font-semibold shadow-lg text-center transition"
          >
            Upload Resume
          </a>

          <a
            href="/interview"
            className="bg-[#141b3d]/80 border border-white/10 hover:bg-[#1b2350] px-6 py-3 rounded-xl font-semibold shadow-lg text-center transition"
          >
            Start Interview
          </a>
        </div>

      </main>
    </div>
  );
}

/* Reusable Components */

function StatCard({ title, value, color }) {
  return (
    <div className="bg-[#141b3d]/80 backdrop-blur-md p-4 md:p-6 rounded-2xl shadow-xl border border-white/10 hover:border-blue-500/30 transition">
      <h3 className="text-gray-400">{title}</h3>
      <p className={`text-2xl md:text-3xl font-bold mt-2 ${color}`}>
        {value}
      </p>
    </div>
  );
}

function ProgressBar({ label, value, color }) {
  return (
    <div className="mb-3 md:mb-4">
      <div className="flex justify-between text-sm mb-1 text-gray-300">
        <span>{label}</span>
        <span>{value}%</span>
      </div>

      <div className="w-full bg-[#0b1020] rounded-full h-2 border border-white/10">
        <div
          className={`${color} h-2 rounded-full`}
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
}
