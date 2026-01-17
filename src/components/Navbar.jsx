import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const drawerVariants = {
  hidden: { x: "100%" },
  visible: { x: 0, transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } },
  exit: { x: "100%", transition: { duration: 0.3, ease: [0.4, 0, 1, 1] } },
};

const navVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const links = [
    ["/", "Home"],
    ["/resume-upload", "Resume"],
    ["/interview", "Interview"],
    ["/feedback", "Feedback"],
    ["/profile", "My-Profile"],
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

  return (
    <header className="fixed top-0 left-0 w-full z-50">

      {/* Desktop Navbar */}
      <div
        className={`
          relative border-b border-white/5 overflow-hidden transition-all duration-300
          ${
            scrolled
              ? "backdrop-blur-xl bg-[#0b1020]/70 shadow-lg"
              : "bg-gradient-to-r from-[#0b1020] to-[#111936]"
          }
        `}
      >
        {/* Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 h-[76px] flex items-center justify-between">

          {/* Logo */}
          <Link to="/" onClick={() => setOpen(false)} className="font-bold text-white text-xl">
            AI Prep
          </Link>

          {/* Desktop Links */}
          <nav className="hidden md:flex gap-12 text-[13px] tracking-[0.18em] uppercase">
            {links.map(([path, label]) => (
              <Link
                key={path}
                to={path}
                className={
                  isActive(path)
                    ? "text-white"
                    : "text-gray-400 hover:text-white transition"
                }
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/login"
              className="px-4 py-2 rounded-lg bg-[#141b3d]/80 border border-white/10 text-white hover:bg-[#1b2350] transition"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="px-4 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition"
            >
              Register
            </Link>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-gray-300 hover:text-white"
          >
            <div className="space-y-2">
              <span className="block w-6 h-[2px] bg-white rounded-full" />
              <span className="block w-4 h-[2px] bg-white/70 rounded-full" />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setOpen(false)}
            />

            <motion.aside
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 z-50 h-full w-[85%] max-w-sm backdrop-blur-[18px] bg-gradient-to-b from-[#0b1020] to-[#111936] px-10 pt-28 overflow-auto"
            >
              <motion.nav
                variants={navVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-10"
              >
                {links.map(([path, label]) => (
                  <motion.div
                    key={path}
                    variants={itemVariants}
                    onClick={() => setOpen(false)}
                  >
                    <Link
                      to={path}
                      className={`text-2xl tracking-wide ${
                        isActive(path)
                          ? "text-white"
                          : "text-gray-400 hover:text-white transition"
                      }`}
                    >
                      {label}
                    </Link>
                  </motion.div>
                ))}

                {/* Mobile Auth */}
                <motion.div variants={itemVariants} className="flex flex-col gap-4 pt-8">
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="w-full text-center px-4 py-3 rounded-lg bg-[#141b3d]/80 border border-white/10 text-white hover:bg-[#1b2350] transition"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={() => setOpen(false)}
                    className="w-full text-center px-4 py-3 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition"
                  >
                    Register
                  </Link>
                </motion.div>
              </motion.nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
