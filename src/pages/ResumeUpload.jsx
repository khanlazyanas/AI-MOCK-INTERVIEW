import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import api from "../services/api";
import { UploadCloud, Briefcase, FileText, Loader2, CheckCircle2 } from "lucide-react";

export default function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [role, setRole] = useState(""); 
  const [loading, setLoading] = useState(false);
  
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleUpload = async () => {
    if (!token) return toast.error("Please login first");
    if (!role.trim()) return toast.error("Please enter the job role"); 
    if (!file) return toast.error("Please select a resume file");

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      return toast.error("Only PDF or DOC files allowed");
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      setLoading(true);

      const res = await api.post("/api/resume/upload", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      localStorage.setItem("role", role);
      localStorage.setItem("resumeText", res.data?.resume?.extractedText || "React, Node, MongoDB developer"); 

      toast.success("Resume uploaded successfully 🚀");
      navigate("/interview");
    } catch (err) {
      console.error("Upload error:", err);
      toast.error(err.response?.data?.message || "Resume upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-white flex flex-col relative overflow-hidden">
      {/* 🌟 Background Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <Navbar />

      <div className="pt-[100px] flex-1 flex justify-center items-center px-4 pb-12 z-10">
        <div className="bg-[#111827]/60 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-3xl shadow-2xl w-full max-w-lg text-center relative overflow-hidden">
          
          <div className="w-16 h-16 bg-blue-500/10 text-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-blue-500/20 shadow-inner">
            <UploadCloud size={32} />
          </div>
          
          <h2 className="text-3xl font-extrabold mb-3 tracking-tight">Upload Resume</h2>
          <p className="text-gray-400 text-sm mb-8 leading-relaxed">
            Enter your target role and upload your resume. Our AI will analyze it to generate highly relevant interview questions.
          </p>

          <div className="text-left mb-6">
            <label className="text-gray-400 text-sm font-medium block mb-2">Target Role</label>
            <div className="relative">
              <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="text"
                placeholder="e.g. Frontend Developer"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#0b1020]/50 border border-white/10 text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Interactive Dropzone */}
          <div className="text-left mb-8">
            <label className="text-gray-400 text-sm font-medium block mb-2">Your Resume (PDF, DOC)</label>
            <div 
              onClick={() => fileInputRef.current.click()}
              className={`w-full border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                file ? 'border-blue-500 bg-blue-500/5' : 'border-white/10 bg-white/[0.02] hover:bg-white/5 hover:border-white/20'
              }`}
            >
              {file ? (
                <div className="flex flex-col items-center text-blue-400">
                  <CheckCircle2 size={40} className="mb-3" />
                  <p className="font-semibold text-center break-all">{file.name}</p>
                  <p className="text-xs text-gray-500 mt-1">Click to change file</p>
                </div>
              ) : (
                <div className="flex flex-col items-center text-gray-500">
                  <FileText size={40} className="mb-3 text-gray-400" />
                  <p className="font-medium text-gray-300">Click to browse files</p>
                  <p className="text-xs mt-1">PDF, DOCX up to 5MB</p>
                </div>
              )}
            </div>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              ref={fileInputRef}
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="hidden"
            />
          </div>

          <button
            onClick={handleUpload}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 py-4 rounded-xl font-bold shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all disabled:opacity-60 active:scale-95 text-lg"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Processing...
              </>
            ) : (
              "Upload & Start Interview"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}