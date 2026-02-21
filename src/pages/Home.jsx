import { Link } from "react-router-dom";
import { Bot, Sparkles, FileText, BarChart, ChevronRight, Mic, ShieldCheck, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#070b14] text-white selection:bg-blue-500/30 relative overflow-hidden">
      
      {/* 🌟 Background Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* ================= HERO SECTION ================= */}
      <section className="relative pt-32 pb-20 px-6 lg:pt-40 lg:pb-28 overflow-hidden flex flex-col items-center text-center z-10">
        
        {/* Floating Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8 animate-fade-in-up">
          <Sparkles size={16} />
          <span>The Future of Interview Prep is Here</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
          Ace Your Next Interview with <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 drop-shadow-[0_0_25px_rgba(59,130,246,0.3)]">
            AI-Powered Mocks
          </span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Upload your resume, choose your dream role, and practice with realistic AI voice interviews. Get instant feedback and actionable insights to land the job.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto">
          <Link
            to="/register"
            className="group relative flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold text-lg hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:-translate-y-1"
          >
            Start Practicing Free
            <ChevronRight size={20} className="transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            to="/login"
            className="flex items-center justify-center px-8 py-4 rounded-xl bg-[#111827]/80 backdrop-blur-md border border-white/10 text-white font-semibold text-lg hover:bg-white/5 hover:border-white/20 transition-all hover:-translate-y-1"
          >
            Login to Dashboard
          </Link>
        </div>

        {/* Mini Stats/Trust Indicators */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-wrap justify-center gap-8 text-gray-400 text-sm font-medium">
          <div className="flex items-center gap-2"><ShieldCheck size={18} className="text-green-400" /> 100% Privacy</div>
          <div className="flex items-center gap-2"><Zap size={18} className="text-yellow-400" /> Instant Feedback</div>
          <div className="flex items-center gap-2"><Mic size={18} className="text-blue-400" /> Voice Enabled</div>
        </div>
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Choose AI Prep?</h2>
          <p className="text-gray-400 text-lg">Everything you need to boost your confidence and crack the interview.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard 
            icon={<Bot size={32} className="text-blue-400" />}
            title="Smart AI Interviewer"
            desc="Experience realistic, dynamic questions tailored to your target role."
          />
          <FeatureCard 
            icon={<FileText size={32} className="text-purple-400" />}
            title="Resume-Based"
            desc="AI analyzes your resume to ask highly contextual and personalized questions."
          />
          <FeatureCard 
            icon={<Mic size={32} className="text-green-400" />}
            title="Speech Recognition"
            desc="Speak your answers naturally with our built-in voice-to-text technology."
          />
          <FeatureCard 
            icon={<BarChart size={32} className="text-yellow-400" />}
            title="Deep Analytics"
            desc="Get a detailed PDF report highlighting your strengths and weak areas."
          />
        </div>
      </section>

      {/* ================= HOW IT WORKS SECTION ================= */}
      <section className="py-24 px-6 md:px-12 bg-[#111827]/30 border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-400 text-lg">Three simple steps to interview mastery.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting Line (Desktop only) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[2px] bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0"></div>

            <StepCard 
              number="01"
              title="Upload Resume" 
              desc="Drop your latest resume so the AI knows your background and skills."
            />
            <StepCard 
              number="02"
              title="Set Target Role" 
              desc="Tell us the job you are applying for (e.g., Frontend Developer)."
            />
            <StepCard 
              number="03"
              title="Nail the Interview" 
              desc="Answer AI's questions using voice or text and get instant evaluation."
            />
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="py-32 px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-blue-900/40 to-purple-900/40 border border-blue-500/20 rounded-3xl p-10 md:p-16 backdrop-blur-xl shadow-2xl">
          <h2 className="text-4xl font-bold mb-6 text-white">Ready to Land Your Dream Job?</h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
            Stop stressing over interviews. Start practicing today and turn your anxiety into confidence.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-white text-black font-bold text-lg hover:bg-gray-200 transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            Create Free Account
          </Link>
        </div>
      </section>

    </div>
  );
}

// ✅ PROFESSIONAL COMPONENT FOR FEATURES
function FeatureCard({ icon, title, desc }) {
  return (
    <div className="group bg-[#111827]/50 backdrop-blur-md p-8 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(37,99,235,0.1)]">
      <div className="mb-6 p-4 bg-[#070b14] inline-block rounded-xl border border-white/5 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
      <p className="text-gray-400 leading-relaxed text-sm">
        {desc}
      </p>
    </div>
  );
}

// ✅ PROFESSIONAL COMPONENT FOR STEPS
function StepCard({ number, title, desc }) {
  return (
    <div className="relative bg-[#070b14] p-8 rounded-2xl border border-white/5 text-center flex flex-col items-center hover:border-white/10 transition-all z-10">
      <div className="w-16 h-16 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center text-2xl font-black mb-6 ring-4 ring-[#070b14] shadow-[0_0_15px_rgba(37,99,235,0.3)]">
        {number}
      </div>
      <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">
        {desc}
      </p>
    </div>
  );
}