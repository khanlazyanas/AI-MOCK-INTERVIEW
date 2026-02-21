import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import api from "../services/api";
import { Download, Linkedin, ChevronLeft, CheckCircle, Target, Briefcase } from "lucide-react";
import html2pdf from "html2pdf.js";

export default function Feedback() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  // 1️⃣ Backend se Data Fetch karne ka Sahi Logic ✅
  useEffect(() => {
    const fetchFeedbackData = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        if (id) {
          // 👉 Agar URL mein ID hai (History se aaye ho)
          const res = await api.get(`/api/interview/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setInterview(res.data.interview);
        } else {
          // 🔥 PRO FEATURE: Agar Navbar se aaye ho, toh sabse LATEST interview dikhao
          const res = await api.get(`/api/interview/history`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          
          if (res.data.interviews && res.data.interviews.length > 0) {
            setInterview(res.data.interviews[0]); // Array ka pehla (latest) element
          } else {
            setInterview(null); // Agar koi history nahi hai
          }
        }
      } catch (error) {
        console.error("Fetch error:", error);
        toast.error("Failed to load feedback");
      } finally {
        setLoading(false); // ✅ Loader yahan 100% ruk jayega!
      }
    };

    fetchFeedbackData();
  }, [id, token]);

  // 2️⃣ Download PDF Logic
  const handleDownloadPDF = () => {
    const element = document.getElementById('report-content');
    const opt = {
      margin:       0.5,
      filename:     `AI_Interview_Report_${interview?.role || 'Role'}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, backgroundColor: '#0b1020' }, 
      jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    toast.success("Generating PDF... Please wait ⏳");
    html2pdf().set(opt).from(element).save();
  };

  // 3️⃣ LinkedIn Share Logic
  const handleLinkedInShare = () => {
    const score = interview?.overallScore || 0;
    const role = interview?.role || "my dream job";
    const text = `I just scored ${score}% in my AI Mock Interview for the ${role} role on AI Prep! 🚀 Try it out and level up your interview skills!`;
    const url = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b1020] text-white flex items-center justify-center">
        <div className="animate-spin w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!interview) {
    return (
      <div className="min-h-screen bg-[#0b1020] text-white flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">No Interview History Found ❌</h2>
        <p className="text-gray-400 mb-6">Take an interview first to see your feedback report.</p>
        <button onClick={() => navigate('/resume-upload')} className="bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded-lg transition-all shadow-lg shadow-blue-500/30">
          Start New Interview
        </button>
      </div>
    );
  }

  const score = interview.overallScore || 0;
  const isGoodScore = score >= 70;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b1020] via-[#111936] to-[#0b1020] text-white flex flex-col relative overflow-hidden pb-12">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl"></div>
      <Navbar />

      <div className="pt-[100px] max-w-5xl mx-auto px-4 md:px-6 w-full relative z-10">
        
        {/* Top Action Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft size={20} /> Back to Dashboard
          </button>

          <div className="flex gap-3 w-full md:w-auto">
            <button 
              onClick={handleLinkedInShare}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#0A66C2] hover:bg-[#004182] px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg"
            >
              <Linkedin size={18} /> Share Score
            </button>
            <button 
              onClick={handleDownloadPDF}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-blue-500/20"
            >
              <Download size={18} /> Download PDF
            </button>
          </div>
        </div>

        {/* 📄 PDF Content Div */}
        <div id="report-content" className="bg-[#141b3d]/90 backdrop-blur-md border border-white/10 rounded-3xl shadow-2xl overflow-hidden p-6 md:p-10">
          
          {/* Header Section */}
          <div className="flex flex-col md:flex-row items-center gap-8 mb-10 pb-8 border-b border-white/10">
            {/* Circular Progress Bar */}
            <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#0b1020" strokeWidth="8" />
                <circle 
                  cx="50" cy="50" r="40" fill="transparent" 
                  stroke={isGoodScore ? "#22c55e" : "#f59e0b"} 
                  strokeWidth="8" 
                  strokeDasharray={`${2 * Math.PI * 40}`} 
                  strokeDashoffset={`${2 * Math.PI * 40 - (score / 100) * (2 * Math.PI * 40)}`}
                  className="transition-all duration-1000 ease-out"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-4xl font-bold">{score}%</span>
                <span className="text-xs text-gray-400 mt-1">Overall Score</span>
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-white mb-2">Performance Report</h1>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-gray-400 mt-4">
                <span className="flex items-center gap-1.5 bg-[#0b1020] px-3 py-1 rounded-md border border-white/5">
                  <Briefcase size={16} className="text-blue-400"/> {interview.role || "Candidate"}
                </span>
                <span className="flex items-center gap-1.5 bg-[#0b1020] px-3 py-1 rounded-md border border-white/5">
                  <Target size={16} className="text-blue-400"/> {interview.answers?.length || 0} Questions Attempted
                </span>
              </div>
            </div>
          </div>

          {/* Q&A Section */}
          <div>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="bg-blue-600 w-2 h-6 rounded-full inline-block"></span>
              Detailed Analysis
            </h2>

            <div className="space-y-6">
              {/* ✅ THE FIX: Yahan ab interview.answers par map chal raha hai */}
              {interview.answers && interview.answers.length > 0 ? (
                interview.answers.map((item, index) => (
                  <div key={index} className="bg-[#0b1020] rounded-2xl p-6 border border-white/5 relative overflow-hidden">
                    
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-semibold text-lg text-white pr-12">
                        <span className="text-blue-400 mr-2">Q{index + 1}.</span> 
                        {item.question?.question || item.question} 
                      </h3>
                      <div className={`absolute top-0 right-0 px-4 py-2 rounded-bl-2xl font-bold text-sm border-b border-l ${
                        item.score >= 7 ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                      }`}>
                        {item.score}/10
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm text-gray-500 font-medium mb-1">Your Answer:</p>
                      <p className="text-gray-300 bg-white/5 p-3 rounded-xl text-sm leading-relaxed">
                        {item.answer || "No answer provided."}
                      </p>
                    </div>

                    <div className="bg-blue-500/5 border border-blue-500/10 p-4 rounded-xl">
                      <p className="text-sm flex items-center gap-2 text-blue-400 font-medium mb-1">
                        <CheckCircle size={16} /> AI Feedback & Suggestion:
                      </p>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {item.feedback || "Good attempt, but could be more detailed."}
                      </p>
                    </div>

                  </div>
                ))
              ) : (
                <div className="text-gray-400 text-center p-6 bg-[#0b1020] rounded-2xl border border-white/5">
                  Interview is not completed yet. Answers and feedback will appear here once submitted.
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}