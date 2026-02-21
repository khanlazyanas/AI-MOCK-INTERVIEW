import { useEffect, useState, useRef } from "react";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import api from "../services/api";
import { Camera, Eye, X, User, Mail, Briefcase, Save, Loader2 } from "lucide-react";

export default function Profile() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [profilePic, setProfilePic] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [initialFetch, setInitialFetch] = useState(true); // Skeleton loader ke liye
  const [isViewingPic, setIsViewingPic] = useState(false); 
  
  const fileInputRef = useRef(null);
  const token = localStorage.getItem("token");

  // 🔥 Fetch profile
  const fetchProfile = async () => {
    if (!token) return toast.error("Please login first");
    
    try {
      const res = await api.get("/api/auth/me", {
        headers: { Authorization: `Bearer ${token}` }
      });

      const user = res.data.user || res.data;

      setName(user.name || "");
      setEmail(user.email || "");
      setRole(user.role || "");
      setProfilePic(user.profilePicture || ""); 
    } catch (error) {
      console.error("Profile Fetch Error:", error);
      toast.error("Failed to load profile ❌");
    } finally {
      setInitialFetch(false);
    }
  };

  useEffect(() => {
    fetchProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 📸 Handle Image Selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        return toast.error("Image size should be less than 2MB");
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result); 
      };
      reader.readAsDataURL(file);
    }
  };

  // 🔐 Update profile
  const handleSave = async () => {
    if (!name || !role) {
      return toast.error("Name and role are required");
    }

    try {
      setLoading(true);

      await api.put(
        "/api/auth/update", 
        { name, role, profilePicture: profilePic },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Profile updated successfully ✅");
    } catch (error) {
      console.error("Profile Update Error:", error);
      toast.error("Profile update failed ❌");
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

      <div className="pt-[100px] flex-1 flex justify-center px-4 py-12 z-10 relative">
        <div className="bg-[#111827]/60 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-3xl shadow-2xl w-full max-w-3xl relative overflow-hidden">
          
          {/* Subtle Card Glow */}
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="mb-8 border-b border-white/5 pb-6">
            <h2 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
              Personal Profile
            </h2>
            <p className="text-gray-400 mt-2 text-sm">Update your photo and personal details here.</p>
          </div>

          {initialFetch ? (
            // ⏳ SKELETON LOADER
            <div className="animate-pulse flex flex-col gap-8">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 bg-white/5 rounded-full"></div>
                <div className="space-y-3">
                  <div className="h-4 w-32 bg-white/5 rounded"></div>
                  <div className="h-8 w-48 bg-white/5 rounded"></div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="h-12 bg-white/5 rounded-xl"></div>
                <div className="h-12 bg-white/5 rounded-xl"></div>
                <div className="md:col-span-2 h-12 bg-white/5 rounded-xl"></div>
              </div>
            </div>
          ) : (
            // ✅ ACTUAL PROFILE FORM
            <div className="flex flex-col gap-8">
              
              {/* Avatar Section */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 bg-white/[0.02] p-6 rounded-2xl border border-white/5">
                
                {/* Image Container with Hover Overlay */}
                <div className="relative group cursor-pointer" onClick={() => fileInputRef.current.click()}>
                  <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-5xl font-bold border-4 border-[#070b14] shadow-[0_0_20px_rgba(37,99,235,0.3)] overflow-hidden shrink-0 transition-transform group-hover:scale-105">
                    {profilePic ? (
                      <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      name?.charAt(0)?.toUpperCase() || "U"
                    )}
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                    <Camera className="text-white" size={28} />
                  </div>

                  {/* Edit Badge */}
                  <div className="absolute bottom-0 right-0 p-2 bg-blue-600 rounded-full border-4 border-[#070b14] text-white shadow-lg">
                    <Camera size={14} />
                  </div>
                </div>
                
                <div className="text-center sm:text-left flex-1">
                  <h3 className="text-lg font-semibold text-white mb-1">Profile Photo</h3>
                  <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                    We recommend an image of at least 300x300. Max size 2MB.
                  </p>
                  
                  <div className="flex flex-wrap justify-center sm:justify-start gap-3">
                    <button 
                      onClick={() => fileInputRef.current.click()}
                      className="px-5 py-2.5 bg-blue-600/10 text-blue-400 border border-blue-500/20 rounded-xl text-sm font-medium hover:bg-blue-600 hover:text-white hover:border-blue-500 transition-all shadow-sm"
                    >
                      {profilePic ? "Change Photo" : "Upload Photo"}
                    </button>

                    {profilePic && (
                      <button 
                        onClick={() => setIsViewingPic(true)}
                        className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm font-medium hover:bg-white/10 text-gray-300 transition-all flex items-center gap-2"
                      >
                        <Eye size={16} /> View
                      </button>
                    )}
                  </div>
                  
                  <input 
                    type="file" 
                    accept="image/png, image/jpeg, image/jpg" 
                    ref={fileInputRef}
                    onChange={handleImageChange}
                    className="hidden" 
                  />
                </div>
              </div>

              {/* Form Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div>
                  <label className="text-gray-400 text-sm font-medium block mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#0b1020]/50 border border-white/10 text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-gray-600"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="text-gray-400 text-sm font-medium block mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                    <input
                      type="email"
                      value={email}
                      disabled
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/5 border border-transparent text-gray-500 cursor-not-allowed select-none"
                    />
                  </div>
                </div>

                {/* Target Role */}
                <div className="md:col-span-2">
                  <label className="text-gray-400 text-sm font-medium block mb-2">Target Role / Designation</label>
                  <div className="relative">
                    <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="e.g. Frontend Developer, Data Scientist..."
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#0b1020]/50 border border-white/10 text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-gray-600"
                    />
                  </div>
                </div>
              </div>

              {/* Save Button */}
              <div className="mt-4 pt-6 border-t border-white/5 flex justify-end">
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 w-full md:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-xl font-bold text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all disabled:opacity-60 active:scale-95"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>

            </div>
          )}
        </div>
      </div>

      {/* ✅ Full Screen Image Viewer Modal */}
      {isViewingPic && profilePic && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="relative max-w-2xl w-full flex flex-col items-center animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setIsViewingPic(false)}
              className="absolute -top-14 right-0 text-white/60 hover:text-white transition-colors bg-white/10 p-2.5 rounded-full hover:bg-white/20 hover:rotate-90 duration-300"
            >
              <X size={24} />
            </button>
            <img 
              src={profilePic} 
              alt="Full Profile" 
              className="w-full h-auto max-h-[85vh] object-cover rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10" 
            />
          </div>
        </div>
      )}

    </div>
  );
}