import { Mail, Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-r from-[#0b1020] to-[#111936] text-gray-300 px-8 py-12 mt-0 overflow-hidden">

      {/* Glow Effect */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="relative grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">AI Prep</h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            AI-powered mock interviews to help you crack your dream job with confidence.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/dashboard" className="hover:text-white">Dashboard</a></li>
            <li><a href="/interview" className="hover:text-white">Interview</a></li>
            <li><a href="/resume-upload" className="hover:text-white">Resume</a></li>
            <li><a href="/feedback" className="hover:text-white">Feedback</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="font-semibold text-white mb-4">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="/terms" className="hover:text-white">Terms & Conditions</a></li>
            <li><a href="/contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Newsletter + Social */}
        <div>
          <h3 className="font-semibold text-white mb-4">Stay Updated</h3>

          <div className="flex items-center bg-[#141b3d]/80 backdrop-blur-md rounded-lg overflow-hidden mb-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent px-4 py-2 outline-none flex-1 text-sm"
            />
            <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2">
              <Mail size={18} />
            </button>
          </div>

          <div className="flex gap-4 text-gray-400">
            <a href="#" className="hover:text-white"><Github /></a>
            <a href="#" className="hover:text-white"><Linkedin /></a>
            <a href="#" className="hover:text-white"><Twitter /></a>
          </div>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-400 flex flex-col md:flex-row justify-center items-center gap-2">
        <span>© 2026 AI Prep. All rights reserved.</span>
        <span>• Developed by <a href="https://portfolio-frontend-bxnf.vercel.app" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-500">Anas Khan</a></span>
      </div>

    </footer>
  );
}
