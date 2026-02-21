import { useState } from "react";
import Navbar from "../components/Navbar";
import { Mail, User, MessageSquare, Send } from "lucide-react";
import toast from "react-hot-toast";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Fake API Delay
    setTimeout(() => {
      setLoading(false);
      toast.success("Message sent! Our support team will contact you soon. 🚀");
      e.target.reset(); // Form clear kar dega
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-white flex flex-col relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <Navbar />

      <div className="pt-[100px] flex-1 flex items-center justify-center px-4 py-12 z-10">
        <div className="bg-[#111827]/60 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-2xl border border-white/10 w-full max-w-lg">
          
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold tracking-tight mb-2">Contact Support</h2>
            <p className="text-gray-400 text-sm">Have a question or facing an issue? Let us know!</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <User className="absolute left-4 top-4 text-gray-500" size={18} />
              <input required type="text" placeholder="Your Name" className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#0b1020]/50 border border-white/10 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
            </div>

            <div className="relative">
              <Mail className="absolute left-4 top-4 text-gray-500" size={18} />
              <input required type="email" placeholder="Your Email" className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#0b1020]/50 border border-white/10 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
            </div>

            <div className="relative">
              <MessageSquare className="absolute left-4 top-4 text-gray-500" size={18} />
              <textarea required rows="4" placeholder="How can we help you?" className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#0b1020]/50 border border-white/10 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"></textarea>
            </div>

            <button disabled={loading} type="submit" className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 p-4 rounded-xl font-bold shadow-lg transition-all disabled:opacity-60 active:scale-95">
              {loading ? "Sending..." : <><Send size={18} /> Send Message</>}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}