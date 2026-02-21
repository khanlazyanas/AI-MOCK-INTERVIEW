import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Interview from "../pages/Interview";
import ResumeUpload from "../pages/ResumeUpload";
import Feedback from "../pages/Feedback";
import Profile from "../pages/Profile";
import History from "../pages/History";
import Contact from "../pages/Contact";
import Legal from "../pages/Legal";

export default function AppRoutes() {
  return (
    <>
      {/* 🔥 ONE TIME TOASTER FOR WHOLE APP */}
      <Toaster position="top-right" reverseOrder={false} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/resume-upload" element={<ResumeUpload />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/feedback/:id" element={<Feedback />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/history" element={<History />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Legal />} />
        <Route path="/terms" element={<Legal />} />
        <Route path="/cookies" element={<Legal />} />
      </Routes>
    </>
  );
}
