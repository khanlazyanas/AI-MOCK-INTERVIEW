import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { LogOut, Menu, X } from "lucide-react";

const drawerVariants = {
  hidden: { x: "100%" },
  visible: { x: 0, transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } },
  exit: { x: "100%", transition: { duration: 0.3, ease: [0.4, 0, 1, 1] } },
};

const navVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const isLoggedIn = Boolean(localStorage.getItem("token"));
  const isActive = (path) => location.pathname === path;

  const links = [
    ["/", "Home"],
    ["/resume-upload", "Resume"],
    ["/interview", "Interview"],
    ["/feedback", "Feedback"],
    ["/profile", "My Profile"],
    ["/dashboard", "Dashboard"],
  ];

  // 🔥 Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🔐 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully 👋");
    navigate("/login");
  };

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [open]);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Desktop Navbar */}
      <div
        className={`
          relative border-b overflow-hidden transition-all duration-500
          ${
            scrolled
              ? "backdrop-blur-xl bg-[#070b14]/80 border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] py-1"
              : "bg-transparent border-transparent py-3"
          }
        `}
      >
        {/* Subtle top glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 h-[70px] flex items-center justify-between">
          
          {/* Logo */}
          <Link 
            to="/" 
            onClick={() => setOpen(false)} 
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <span className="text-white font-black text-sm">AI</span>
            </div>
            <span className="font-extrabold text-white text-xl tracking-tight">
              Prep<span className="text-blue-500">.</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map(([path, label]) => (
              <Link
                key={path}
                to={path}
                className="relative group py-2"
              >
                <span className={`text-[13px] tracking-widest uppercase font-semibold transition-colors duration-300 ${
                  isActive(path) ? "text-white" : "text-gray-400 group-hover:text-white"
                }`}>
                  {label}
                </span>
                
                {/* Active/Hover Indicator */}
                <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-blue-500 transition-all duration-300 ${
                  isActive(path) ? "w-full opacity-100" : "w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-50"
                }`}></span>
              </Link>
            ))}
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-semibold hover:bg-white/10 transition-all"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-500 transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)] hover:shadow-[0_0_20px_rgba(37,99,235,0.5)] hover:-translate-y-0.5 active:translate-y-0"
                >
                  Register
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="group flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-semibold hover:bg-red-500 hover:text-white transition-all shadow-lg active:scale-95"
              >
                <span>Logout</span>
                <LogOut size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
            )}
          </div>

          {/* Hamburger (Mobile/Tablet) */}
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden p-2 text-gray-300 hover:text-white bg-white/5 rounded-lg border border-white/10 transition-colors"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setOpen(false)}
            />

            {/* Drawer */}
            <motion.aside
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 z-50 h-[100dvh] w-[85%] max-w-[320px] bg-[#070b14] border-l border-white/10 flex flex-col lg:hidden shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/5">
                <span className="font-extrabold text-white text-xl tracking-tight">
                  AI Prep<span className="text-blue-500">.</span>
                </span>
                <button 
                  onClick={() => setOpen(false)}
                  className="p-2 text-gray-400 hover:text-white bg-white/5 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Links */}
              <div className="flex-1 overflow-y-auto py-8 px-6">
                <motion.nav
                  variants={navVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-col gap-6"
                >
                  {links.map(([path, label]) => (
                    <motion.div key={path} variants={itemVariants}>
                      <Link
                        to={path}
                        onClick={() => setOpen(false)}
                        className={`flex items-center justify-between text-lg font-medium tracking-wide pb-2 border-b border-white/5 ${
                          isActive(path)
                            ? "text-blue-400 border-blue-500/30"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        {label}
                        {isActive(path) && <div className="w-2 h-2 rounded-full bg-blue-500"></div>}
                      </Link>
                    </motion.div>
                  ))}
                </motion.nav>
              </div>

              {/* Drawer Footer (Auth Buttons) */}
              <div className="p-6 border-t border-white/5 bg-[#111827]/30">
                {!isLoggedIn ? (
                  <div className="flex flex-col gap-3">
                    <Link
                      to="/login"
                      onClick={() => setOpen(false)}
                      className="w-full text-center px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-colors"
                    >
                      Login
                    </Link>

                    <Link
                      to="/register"
                      onClick={() => setOpen(false)}
                      className="w-full text-center px-4 py-3.5 rounded-xl bg-blue-600 text-white font-bold shadow-[0_0_15px_rgba(37,99,235,0.3)] hover:bg-blue-500 transition-colors"
                    >
                      Register
                    </Link>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setOpen(false);
                      handleLogout();
                    }}
                    className="group w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 font-bold transition-all hover:bg-red-500 hover:text-white active:scale-[0.98]"
                  >
                    <span>Logout</span>
                    <LogOut size={18} className="transition-transform group-hover:translate-x-1" />
                  </button>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;