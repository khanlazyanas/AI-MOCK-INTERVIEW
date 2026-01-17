import { useState } from "react";
import Navbar from "../components/Navbar";

export default function ResumeUpload() {
  const [file, setFile] = useState(null);

  const handleUpload = () => {
    if (!file) {
      alert("Please select a resume file");
      return;
    }
    alert("Resume uploaded successfully (Demo)");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b1020] via-[#111936] to-[#0b1020] text-white flex flex-col relative overflow-hidden">

      {/* Glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl"></div>

      <Navbar />

      <div className="pt-[76px] flex-1 flex flex-col md:flex-row overflow-hidden relative">

        <main className="flex-1 p-4 md:p-8 overflow-auto flex justify-center items-center">
          <div className="bg-[#141b3d]/80 backdrop-blur-md border border-white/10 p-6 md:p-8 rounded-2xl shadow-xl w-full max-w-md text-center">

            <h2 className="text-2xl font-bold mb-4">
              Upload Your Resume
            </h2>

            <p className="text-gray-400 text-sm mb-6">
              Upload your resume to generate AI-based interview questions.
            </p>

            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setFile(e.target.files[0])}
              className="w-full mb-4 rounded-xl bg-[#0b1020] border border-white/10 p-2 text-white focus:outline-none focus:border-blue-500"
            />

            <button
              onClick={handleUpload}
              className="w-full bg-blue-500 hover:bg-blue-600 py-3 rounded-xl font-semibold shadow-lg transition"
            >
              Upload Resume
            </button>

          </div>
        </main>

      </div>
    </div>
  );
}
