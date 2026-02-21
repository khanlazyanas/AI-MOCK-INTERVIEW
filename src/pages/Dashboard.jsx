import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";
import { Briefcase, TrendingUp, AlertCircle, Clock, Plus, Activity, BarChart2 } from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from "recharts";

// 📊 Mock Data for Charts (Jab backend ready ho toh isko real data se replace kar dena)
const performanceData = [
  { name: 'Int 1', score: 45 },
  { name: 'Int 2', score: 55 },
  { name: 'Int 3', score: 60 },
  { name: 'Int 4', score: 78 },
  { name: 'Int 5', score: 85 },
  { name: 'Int 6', score: 92 },
];

const skillsData = [
  { subject: 'React.js', score: 85 },
  { subject: 'Node.js', score: 60 },
  { subject: 'JavaScript', score: 90 },
  { subject: 'System Design', score: 45 },
];

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalInterviews: 0,
    avgScore: 0,
    pendingReviews: 0,
    weakAreas: [],
  });
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/api/dashboard/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStats(res.data);
      } catch (err) {
        // Silent fail for stats, to not disturb UI
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [token]);

  return (
    <div className="min-h-screen bg-[#070b14] text-white relative overflow-hidden">
      
      {/* 🌟 Premium Background Glow Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <Navbar />

      <div className="pt-[100px] max-w-7xl mx-auto px-6 pb-12 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2 flex items-center gap-3">
              Dashboard Overview
            </h1>
            <p className="text-gray-400 text-lg">Track your AI interview performance and analytics.</p>
          </div>
          
          <button 
            onClick={() => navigate('/resume-upload')}
            className="group flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_25px_rgba(37,99,235,0.5)] active:scale-95"
          >
            <Plus size={20} className="transition-transform group-hover:rotate-90 duration-300" />
            New Interview
          </button>
        </div>

        {/* ✅ STATS GRID */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-[#111827]/50 backdrop-blur-sm h-36 rounded-2xl animate-pulse border border-white/5 flex flex-col justify-between p-6"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total Interviews"
              value={stats.totalInterviews ?? 0}
              icon={<Briefcase size={22} className="text-blue-400" />}
              color="text-white"
              glowColor="bg-blue-500"
              onClick={() => navigate('/history')}
            />

            <StatCard
              title="Average Score"
              value={`${stats.avgScore ?? 0}%`}
              icon={<TrendingUp size={22} className="text-green-400" />}
              color="text-white"
              glowColor="bg-green-500"
            />

            <StatCard
              title="Top Weak Area"
              value={stats.weakAreas?.length > 0 ? stats.weakAreas[0] : "None"} 
              subtitle={stats.weakAreas?.length > 1 ? `+${stats.weakAreas.length - 1} more` : ""}
              icon={<AlertCircle size={22} className="text-yellow-400" />}
              color={stats.weakAreas?.length > 0 ? "text-yellow-400" : "text-gray-400"}
              glowColor="bg-yellow-500"
            />

            <StatCard
              title="Pending Reviews"
              value={stats.pendingReviews ?? 0}
              icon={<Clock size={22} className={stats.pendingReviews > 0 ? "text-red-400" : "text-gray-400"} />}
              color={stats.pendingReviews > 0 ? "text-red-400" : "text-white"}
              glowColor="bg-red-500"
              onClick={() => navigate('/feedback')}
              alert={stats.pendingReviews > 0}
            />
          </div>
        )}

        {/* 📈 CHARTS SECTION (The "Wow" Factor) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          
          {/* Main Performance Area Chart (Takes 2 columns on large screens) */}
          <div className="lg:col-span-2 bg-[#111827]/40 backdrop-blur-xl rounded-3xl border border-white/10 p-6 shadow-2xl">
            <div className="flex items-center gap-2 mb-6">
              <Activity className="text-blue-500" size={20} />
              <h2 className="text-xl font-bold">Performance Trend</h2>
            </div>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                  <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0b1020', borderColor: '#1f2937', borderRadius: '12px', color: '#fff' }}
                    itemStyle={{ color: '#3b82f6' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorScore)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Secondary Bar Chart (Skills Analysis) */}
          <div className="bg-[#111827]/40 backdrop-blur-xl rounded-3xl border border-white/10 p-6 shadow-2xl">
            <div className="flex items-center gap-2 mb-6">
              <BarChart2 className="text-purple-500" size={20} />
              <h2 className="text-xl font-bold">Skill Analysis</h2>
            </div>

            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={skillsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                  <XAxis dataKey="subject" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{fill: '#1f2937'}}
                    contentStyle={{ backgroundColor: '#0b1020', borderColor: '#1f2937', borderRadius: '12px' }}
                  />
                  <Bar dataKey="score" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// ✅ PROFESSIONAL STAT CARD COMPONENT
function StatCard({ title, value, subtitle, icon, color, onClick, alert, glowColor }) {
  return (
    <div 
      onClick={onClick}
      className={`group relative bg-[#111827]/60 backdrop-blur-md p-6 rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 
        ${onClick ? "hover:-translate-y-1 hover:border-white/20 cursor-pointer hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)]" : ""}
      `}
    >
      <div className={`absolute -top-10 -right-10 w-32 h-32 ${glowColor} opacity-0 group-hover:opacity-10 rounded-full blur-2xl transition-opacity duration-500`}></div>

      <div className="flex justify-between items-start mb-6">
        <div className="p-3 bg-[#0b1020] rounded-xl border border-white/5 shadow-inner">
          {icon}
        </div>
        
        {alert && (
          <span className="flex h-3 w-3 relative mt-1 mr-1">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
        )}
      </div>
      
      <div>
        <h3 className="text-gray-400 font-medium text-sm mb-1">{title}</h3>
        <div className="flex items-baseline gap-2">
          <p className={`text-3xl font-bold tracking-tight ${color} truncate`}>{value}</p>
          {subtitle && <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-white/5 text-gray-400">{subtitle}</span>}
        </div>
      </div>
    </div>
  );
}