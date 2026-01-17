import { Routes, Route } from "react-router-dom"
import Home from "../pages/Home"
import Login from "../pages/Login"
import Register from "../pages/Register"
import Dashboard from "../pages/Dashboard"
import Interview from "../pages/Interview"
import ResumeUpload from "../pages/ResumeUpload"
import Feedback from "../pages/Feedback"
import Profile from "../pages/Profile"


export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/resume-upload" element={<ResumeUpload />} />
            <Route path="/interview" element={<Interview />} />
            <Route path="/feedback" element={<Feedback/>} />
            <Route path="/profile" element={<Profile/>} />
        </Routes>
    )
}