import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import { ShieldCheck, FileText, Cookie } from "lucide-react";

export default function Legal() {
  const location = useLocation(); // URL check karne ke liye ki konsa page khula hai

  // URL ke hisaab se content set karenge
  let title = "";
  let icon = null;
  let content = null;

  if (location.pathname === "/privacy") {
    title = "Privacy Policy";
    icon = <ShieldCheck className="text-blue-400" size={32} />;
    content = (
      <>
        <p>Your privacy is important to us. It is AI Prep's policy to respect your privacy regarding any information we may collect from you across our website.</p>
        <h3 className="text-xl font-bold mt-6 mb-2 text-white">1. Information We Collect</h3>
        <p>We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent.</p>
        <h3 className="text-xl font-bold mt-6 mb-2 text-white">2. Resume Data & AI</h3>
        <p>The resumes you upload are strictly used to generate mock interview questions. We do not sell your personal data or resume contents to third parties.</p>
      </>
    );
  } else if (location.pathname === "/terms") {
    title = "Terms of Service";
    icon = <FileText className="text-purple-400" size={32} />;
    content = (
      <>
        <p>By accessing the website at AI Prep, you are agreeing to be bound by these terms of service, all applicable laws and regulations.</p>
        <h3 className="text-xl font-bold mt-6 mb-2 text-white">1. Use License</h3>
        <p>Permission is granted to temporarily use the materials (information or software) on AI Prep's website for personal, non-commercial transitory viewing only.</p>
        <h3 className="text-xl font-bold mt-6 mb-2 text-white">2. Disclaimer</h3>
        <p>The materials on AI Prep's website are provided on an 'as is' basis. The AI feedback is for educational purposes and does not guarantee job placement.</p>
      </>
    );
  } else {
    title = "Cookie Policy";
    icon = <Cookie className="text-yellow-400" size={32} />;
    content = (
      <>
        <p>We use cookies to help improve your experience of our website. This cookie policy is part of AI Prep's privacy policy.</p>
        <h3 className="text-xl font-bold mt-6 mb-2 text-white">1. What Are Cookies?</h3>
        <p>A cookie is a small piece of data that our website stores on your computer, and accesses each time you visit, so we can understand how you use our site.</p>
        <h3 className="text-xl font-bold mt-6 mb-2 text-white">2. Essential Cookies</h3>
        <p>We use essential cookies for authentication (like keeping you logged in) and security purposes. These are necessary for the website to function.</p>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#070b14] text-gray-300 flex flex-col relative overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <Navbar />

      <div className="pt-[120px] flex-1 max-w-4xl mx-auto px-6 pb-20 z-10 w-full">
        <div className="bg-[#111827]/60 backdrop-blur-xl p-8 md:p-12 rounded-3xl shadow-2xl border border-white/10">
          
          <div className="flex items-center gap-4 border-b border-white/10 pb-6 mb-8">
            <div className="p-3 bg-[#0b1020] rounded-xl border border-white/5 shadow-inner">
              {icon}
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">{title}</h1>
          </div>

          {/* Legal Text Styling */}
          <div className="space-y-4 leading-relaxed text-sm md:text-base">
            <p className="text-gray-400 italic mb-8">Last updated: February 2026</p>
            {content}
          </div>

        </div>
      </div>
    </div>
  );
} 