import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Clock, CheckCircle, XCircle, ArrowRight, Briefcase } from "lucide-react";
import api from "../services/api";
import toast from "react-hot-toast";

export default function History() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await api.get("/api/interview/history", {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        setInterviews(res.data.interviews || []);
      } catch (error) {
        console.error("History fetch error:", error);
        toast.error("Failed to load history");
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchHistory();
  }, [token]);

  return (
    <div className="min-h-screen bg-[#0b1020] text-white flex flex-col">
      <Navbar />

      <div className="pt-[100px] max-w-5xl mx-auto px-6 pb-12 w-full flex-1">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 mb-2">
          Interview History 📚
        </h1>
        <p className="text-gray-400 mb-8">Review all your past AI mock interviews here.</p>

        {loading ? (
          <div className="space-y-4">
             {/* Loading Skeleton */}
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-[#141b3d] h-24 rounded-2xl animate-pulse border border-white/5"></div>
            ))}
          </div>
        ) : interviews.length === 0 ? (
          <div className="bg-[#141b3d] rounded-2xl border border-white/5 p-12 text-center shadow-xl flex flex-col items-center justify-center">
            <div className="p-4 bg-[#0b1020] rounded-full mb-4 border border-white/5 shadow-inner">
              <Clock size={40} className="text-blue-500/50" />
            </div>
            <h2 className="text-xl font-semibold mb-2">No History Yet</h2>
            <p className="text-gray-400 max-w-md mx-auto mb-6">
              You haven't taken any interviews yet. Start your first mock interview to see your performance here.
            </p>
            <button 
              onClick={() => navigate('/resume-upload')}
              className="bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded-lg font-medium transition-all"
            >
              Start New Interview
            </button>
          </div>
        ) : (
          <div className="grid gap-4">
            {interviews.map((interview) => (
              <div 
                key={interview._id} 
                className="bg-[#141b3d] p-5 rounded-2xl border border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between hover:border-blue-500/30 transition-all group"
              >
                <div className="flex items-center gap-4 mb-4 md:mb-0">
                  <div className="p-3 bg-[#0b1020] rounded-xl border border-white/5">
                    <Briefcase className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{interview.role || "Role Not Specified"}</h3>
                    <p className="text-sm text-gray-400 mt-1">
                      {new Date(interview.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                  <div className="text-right">
                    <p className="text-sm text-gray-400">Status</p>
                    {interview.isCompleted ? (
                       <span className="text-green-400 flex items-center gap-1 text-sm font-medium mt-1">
                         <CheckCircle size={14} /> Completed
                       </span>
                    ) : (
                      <span className="text-yellow-400 flex items-center gap-1 text-sm font-medium mt-1">
                         <Clock size={14} /> Incomplete
                       </span>
                    )}
                  </div>

                  {interview.isCompleted && (
                    <div className="text-right">
                      <p className="text-sm text-gray-400">Score</p>
                      <p className="text-lg font-bold text-white mt-0.5">{interview.overallScore}%</p>
                    </div>
                  )}

                  <button 
                    onClick={() => {
                      if(!interview.isCompleted) {
                         // Agar incomplete hai toh wahin se resume karega
                         localStorage.setItem("interviewId", interview._id);
                         navigate('/interview');
                      } else {
                         // Agar complete hai toh feedback page par bhejo
                         navigate(`/feedback/${interview._id}`);
                      }
                    }}
                    className="p-2 bg-blue-500/10 text-blue-400 rounded-lg hover:bg-blue-500 hover:text-white transition-all"
                  >
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}