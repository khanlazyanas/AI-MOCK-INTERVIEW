import React from "react";
import { Link } from "react-router-dom";
import { Github, Linkedin, Twitter, Mail, ArrowRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#070b14] border-t border-white/5 pt-16 pb-8 overflow-hidden z-10">
      
      {/* 🌟 Background Ambient Glows (Matches Navbar/Hero Theme) */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & About */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block font-extrabold text-white text-2xl tracking-tight mb-4">
              AI Prep<span className="text-blue-500">.</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 pr-4">
              AI-powered mock interviews to help you crack your dream job with confidence. Practice, analyze, and succeed.
            </p>
            <div className="flex items-center gap-4">
              <SocialLink href="#" icon={<Github size={18} />} />
              <SocialLink href="#" icon={<Linkedin size={18} />} />
              <SocialLink href="#" icon={<Twitter size={18} />} />
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-5 tracking-wide uppercase text-sm">Quick Links</h3>
            <ul className="space-y-3">
              <FooterLink to="/" label="Home" />
              <FooterLink to="/dashboard" label="Dashboard" />
              <FooterLink to="/interview" label="Start Interview" />
              <FooterLink to="/resume-upload" label="Upload Resume" />
              <FooterLink to="/history" label="History" />
            </ul>
          </div>

          {/* Column 3: Legal & Support */}
          <div>
  <h3 className="text-white font-semibold mb-5 tracking-wide uppercase text-sm">Legal & Support</h3>
  <ul className="space-y-3">
    <FooterLink to="/privacy" label="Privacy Policy" />
    <FooterLink to="/terms" label="Terms of Service" />
    <FooterLink to="/cookies" label="Cookie Policy" />
    <FooterLink to="/contact" label="Contact Support" />
  </ul>
</div>
          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-5 tracking-wide uppercase text-sm">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">
              Get interview tips and product updates straight to your inbox.
            </p>
            <form className="relative flex items-center group" onSubmit={(e) => e.preventDefault()}>
              <Mail className="absolute left-3 text-gray-500 group-focus-within:text-blue-400 transition-colors" size={16} />
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-[#111827]/80 border border-white/10 rounded-xl py-3 pl-10 pr-12 text-sm text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-600"
              />
              <button 
                type="submit"
                className="absolute right-2 p-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-white transition-colors"
              >
                <ArrowRight size={16} />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>
            &copy; {currentYear} AI Prep. All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            Developed with <span className="text-red-500 animate-pulse">❤️</span> by <span className="text-blue-400 font-medium">ANAS KHAN</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ✅ Reusable Small Components for consistency
function FooterLink({ to, label }) {
  return (
    <li>
      <Link 
        to={to} 
        className="text-gray-400 hover:text-blue-400 text-sm transition-colors flex items-center gap-2 group"
      >
        <span className="w-1 h-1 rounded-full bg-blue-500/0 group-hover:bg-blue-500 transition-all"></span>
        {label}
      </Link>
    </li>
  );
}

function SocialLink({ href, icon }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="p-2 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-blue-500/10 hover:border-blue-500/30 transition-all"
    >
      {icon}
    </a>
  );
}