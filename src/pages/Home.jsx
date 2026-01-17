import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b1020] to-[#111936] text-white">

      {/* Hero */}
      <section className="text-center py-28 px-6 relative overflow-hidden">

        {/* Glow */}
        <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl"></div>

        <h1 className="relative text-4xl md:text-6xl font-bold mb-4 text-white drop-shadow-[0_0_25px_rgba(59,130,246,0.45)]">
  Ace Your Interviews with AI
</h1>


        <p className="relative text-gray-300 max-w-xl mx-auto mb-10">
          Practice real interview questions, get instant feedback,
          and improve your confidence with AI-powered mock interviews.
        </p>

        <div className="relative flex justify-center gap-4">
          <Link
            to="/dashboard"
            className="px-8 py-4 rounded-xl bg-blue-500 text-white font-semibold hover:bg-blue-600 transition"
          >
            Start Mock Interview
          </Link>

          <Link
            to="/register"
            className="px-8 py-4 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-4 gap-6 px-8 pb-24">
        {[
          "AI Interviewer",
          "Instant Feedback",
          "Skill Analysis",
          "Resume-Based Questions",
        ].map((feature) => (
          <div
            key={feature}
            className="bg-[#141b3d]/80 backdrop-blur-md p-6 rounded-xl text-center shadow-lg border border-white/10 hover:border-blue-500/30 transition"
          >
            <h3 className="font-semibold">{feature}</h3>
          </div>
        ))}
      </section>

      {/* How It Works */}
      <section className="text-center px-8 pb-24">
        <h2 className="text-3xl font-bold mb-12">How It Works</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <Step title="Upload Resume" />
          <Step title="Choose Role" />
          <Step title="Start Interview" />
        </div>
      </section>

      {/* CTA */}
      <section className="text-center pb-20">
        <h2 className="text-3xl font-bold mb-6">
          Ready to Practice?
        </h2>

        <div className="flex justify-center gap-4">
          <Link
            to="/interview"
            className="px-8 py-4 rounded-xl bg-blue-500 text-white font-semibold hover:bg-blue-600 transition"
          >
            Start Interview Now
          </Link>

          <Link
            to="/login"
            className="px-8 py-4 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition"
          >
            Login
          </Link>
        </div>
      </section>

    </div>
  );
}

function Step({ title }) {
  return (
    <div className="bg-[#141b3d]/80 backdrop-blur-md p-6 rounded-xl shadow border border-white/10 hover:border-blue-500/30 transition">
      <h3 className="font-semibold">{title}</h3>
    </div>
  );
}
