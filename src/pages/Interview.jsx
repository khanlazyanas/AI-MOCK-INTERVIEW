import { useEffect, useState, useRef } from "react";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import api from "../services/api";
import { Mic, MicOff, Send, Timer, Volume2, VolumeX, Video, VideoOff, Play } from "lucide-react"; 

export default function Interview() {
  // ✅ Naya State: UI ko control karne ke liye ki Interview start hua hai ya nahi
  const [hasStarted, setHasStarted] = useState(false);
  const [isReadyingUp, setIsReadyingUp] = useState(false);

  const [question, setQuestion] = useState(null);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(false); // Ab initial false rahega
  
  const [timeLeft, setTimeLeft] = useState(120); 

  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [interviewId, setInterviewId] = useState(
    localStorage.getItem("interviewId") || null
  );

  const token = localStorage.getItem("token");

  // ==========================================
  // 📸 CAMERA LOGIC
  // ==========================================
  useEffect(() => {
    if (isCameraOn) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then((stream) => {
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch((err) => {
          console.error("Camera error:", err);
          toast.error("Camera access denied or not found");
          setIsCameraOn(false);
        });
    } else {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
    }

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [isCameraOn]);

  // ==========================================
  // 🗣️ TEXT TO SPEECH (AI Voice) LOGIC
  // ==========================================
  const speakQuestion = (text) => {
    if (!isAudioOn || !text || text.includes("Completed") || text.includes("Error")) return;
    
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95; 
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    // Sirf tabhi bolo jab interview start ho chuka ho
    if (hasStarted && question && !initialLoading) {
      speakQuestion(question);
    }
  }, [question, initialLoading, hasStarted]);

  useEffect(() => {
    return () => window.speechSynthesis.cancel();
  }, []);

  // ==========================================
  // API & INTERVIEW LOGIC
  // ==========================================
  const fetchQuestion = async (id) => {
    if (!token) return toast.error("Login first");
    try {
      const res = await api.get(`/api/interview/${id}/question`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setQuestion(res.data.question || "No question received");
      setTimeLeft(120); 
    } catch (err) {
      console.error("Fetch question error:", err);
      if (err.response?.status === 400 && err.response?.data?.message === "Interview completed") {
          toast.success("Interview Already Completed 🎉");
          setQuestion("Interview Completed 🎉");
          localStorage.removeItem("interviewId");
      } else {
          toast.error("Failed to load question");
      }
    }
  };

  const startInterview = async () => {
    const role = localStorage.getItem("role");
    const resumeText = localStorage.getItem("resumeText");

    if (!role || !resumeText) {
      toast.error("Role & Resume data missing! Upload resume first.");
      setInitialLoading(false);
      return false; // return false on fail
    }

    try {
      const res = await api.post(
        "/api/interview/start",
        { role, resumeText },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const newInterviewId = res.data.interviewId;
      if (!newInterviewId) {
        toast.error("Interview ID not received");
        setInitialLoading(false);
        return false;
      }

      localStorage.setItem("interviewId", newInterviewId);
      setInterviewId(newInterviewId);
      await fetchQuestion(newInterviewId);
      return true; // return true on success
      
    } catch (err) {
      console.error("Start interview error:", err);
      toast.error("Failed to start interview");
      return false;
    } finally {
      setInitialLoading(false);
    }
  };

  // ✅ USER CLICKS "START INTERVIEW" BUTTON
  const handleStartClick = async () => {
    setIsReadyingUp(true);
    setInitialLoading(true);

    let success = false;
    const currentInterviewId = localStorage.getItem("interviewId");
    
    // Agar pehle se koi interview pending hai toh usko resume karo
    if (currentInterviewId) {
      await fetchQuestion(currentInterviewId);
      success = true;
      setInitialLoading(false);
    } else {
      // Warna naya start karo
      success = await startInterview();
    }

    if (success) {
      setHasStarted(true);
    } else {
      setIsReadyingUp(false);
    }
  };

  // ⏳ Timer Logic (Ab timer sirf hasStarted hone par chalega)
  useEffect(() => {
    if (!hasStarted || loading || initialLoading || !question || question.includes("Completed")) return;

    const timerInterval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerInterval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [hasStarted, loading, initialLoading, question]);

  // 🚨 Time Up hone par Auto-Submit
  useEffect(() => {
    if (hasStarted && timeLeft === 0 && !loading && question && !question.includes("Completed")) {
      toast.error("⏳ Time's up! Auto-submitting...");
      
      if (isListening) {
        recognitionRef.current?.stop();
        setIsListening(false);
      }
      
      const autoAns = answer.trim() ? answer : "Time out. No answer provided by user.";
      handleSubmit(autoAns);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, hasStarted]);

  // 🎙️ Voice to Text Logic
  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      toast("Recording stopped", { icon: '🛑' });
    } else {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) return toast.error("Browser doesn't support voice input. Use Chrome/Edge.");

      window.speechSynthesis.cancel(); 

      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onresult = (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) finalTranscript += event.results[i][0].transcript;
        }
        if (finalTranscript) setAnswer((prev) => prev + (prev ? " " : "") + finalTranscript.trim());
      };

      recognition.onerror = (event) => {
        console.error("Speech error", event);
        setIsListening(false);
      };

      recognition.onend = () => setIsListening(false);

      recognition.start();
      recognitionRef.current = recognition;
      setIsListening(true);
      toast.success("Listening... Speak now! 🎙️");
    }
  };

  const handleSubmit = async (autoSubmitText = null) => {
    const finalAnswer = typeof autoSubmitText === "string" ? autoSubmitText : answer;

    if (!finalAnswer.trim()) return toast.error("Write or speak your answer first");
    if (!interviewId) return toast.error("Interview not started");

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    }
    window.speechSynthesis.cancel(); 

    try {
      setLoading(true);
      const res = await api.post(
        "/api/interview/answer",
        { interviewId, answer: finalAnswer },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.isCompleted) {
        toast.success("Interview Completed 🎉");
        setQuestion("Interview Completed 🎉");
        localStorage.removeItem("interviewId");
        setInterviewId(null);
      } else {
        await fetchQuestion(interviewId);
      }

      setAnswer("");
    } catch (err) {
      console.error("Submit answer error:", err);
      toast.error("Submit failed");
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="min-h-screen bg-[#0b1020] text-white flex flex-col">
      <Navbar />

      <div className="flex-1 flex justify-center items-center px-4 pt-[80px] pb-12">
        <div className="bg-[#141b3d] p-6 md:p-8 rounded-2xl w-full max-w-4xl border border-white/5 shadow-2xl relative overflow-hidden transition-all duration-500">
          
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>

          {/* Header with Title and Controls */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2">
              <span className="bg-blue-600 w-2 h-6 rounded-full inline-block"></span>
              AI Interviewer
            </h2>

            <div className="flex items-center gap-3">
              {/* Media Controls */}
              <div className="flex bg-[#0b1020] rounded-lg border border-white/10 p-1">
                <button 
                  onClick={() => setIsAudioOn(!isAudioOn)}
                  className={`p-2 rounded-md transition-all ${isAudioOn ? 'text-blue-400 hover:bg-white/5' : 'text-gray-500 hover:bg-white/5'}`}
                  title={isAudioOn ? "Mute AI" : "Unmute AI"}
                >
                  {isAudioOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
                </button>
                <button 
                  onClick={() => setIsCameraOn(!isCameraOn)}
                  className={`p-2 rounded-md transition-all ${isCameraOn ? 'text-blue-400 hover:bg-white/5' : 'text-gray-500 hover:bg-white/5'}`}
                  title={isCameraOn ? "Turn off Camera" : "Turn on Camera"}
                >
                  {isCameraOn ? <Video size={18} /> : <VideoOff size={18} />}
                </button>
              </div>

              {/* ⏳ Timer UI (Sirf tab dikhega jab interview start ho jayega) */}
              {hasStarted && !initialLoading && question && !question.includes("Completed") && (
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${
                  timeLeft <= 30 
                    ? 'text-red-400 border-red-500/30 bg-red-500/10 animate-pulse' 
                    : 'text-blue-400 border-blue-500/30 bg-blue-500/10'
                }`}>
                  <Timer size={18} />
                  <span className="font-mono font-bold text-lg">{formatTime(timeLeft)}</span>
                </div>
              )}
            </div>
          </div>

          {/* ⏳ Progress Bar */}
          {hasStarted && !initialLoading && question && !question.includes("Completed") && (
            <div className="w-full h-1.5 bg-[#0b1020] rounded-full mb-6 overflow-hidden border border-white/5">
              <div
                className={`h-full transition-all duration-1000 ease-linear ${
                  timeLeft <= 30 ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]' : 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]'
                }`}
                style={{ width: `${(timeLeft / 120) * 100}%` }}
              ></div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            
            {/* Left Column: Pre-check Room OR Question Area */}
            <div className="md:col-span-2 bg-[#0b1020] p-5 md:p-6 rounded-xl border border-white/10 shadow-inner flex flex-col justify-center min-h-[160px] relative overflow-hidden">
              
              {!hasStarted ? (
                // ✅ WAITING ROOM UI
                <div className="text-center flex flex-col items-center justify-center h-full py-4">
                  <h3 className="text-xl font-bold text-white mb-2">Ready for your Interview?</h3>
                  <p className="text-gray-400 text-sm mb-6 max-w-sm">Please check your camera and microphone settings before starting the AI mock interview.</p>
                  
                  <button 
                    onClick={handleStartClick}
                    disabled={isReadyingUp}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-8 py-3 rounded-xl font-bold text-white transition-all shadow-lg shadow-blue-500/30 hover:-translate-y-1 active:scale-95 disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    {isReadyingUp ? (
                       <span className="flex items-center gap-2">
                         <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                         Starting...
                       </span>
                    ) : (
                      <>
                        <Play size={18} fill="currentColor" />
                        Start Interview
                      </>
                    )}
                  </button>
                </div>
              ) : (
                // 📝 QUESTION UI (Jab interview shuru ho jaye)
                initialLoading ? (
                  <div className="flex flex-col gap-3 text-gray-400 w-full animate-pulse">
                    <div className="h-3 bg-white/10 rounded w-full"></div>
                    <div className="h-3 bg-white/10 rounded w-full"></div>
                    <div className="h-3 bg-white/10 rounded w-3/4"></div>
                  </div>
                ) : (
                  <p className="text-gray-200 text-lg md:text-xl leading-relaxed font-medium">
                    {question ? question : "Error loading question. Please refresh."}
                  </p>
                )
              )}
            </div>

            {/* Right Column: Live Camera 📸 */}
            <div className={`bg-[#0b1020] rounded-xl border shadow-inner overflow-hidden flex items-center justify-center relative min-h-[160px] transition-all duration-300
              ${!hasStarted ? 'border-blue-500/30 ring-4 ring-blue-500/10' : 'border-white/10'}
            `}>
              {isCameraOn ? (
                <video 
                  ref={videoRef} 
                  autoPlay 
                  playsInline 
                  muted 
                  className="w-full h-full object-cover transform -scale-x-100" 
                />
              ) : (
                <div className="flex flex-col items-center text-gray-500">
                  <VideoOff size={32} className="mb-2 opacity-50" />
                  <span className="text-sm">Camera Off</span>
                </div>
              )}
              {isCameraOn && (
                <div className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm px-2 py-1 rounded text-[10px] text-white flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full bg-green-500 ${!hasStarted ? '' : 'animate-pulse'}`}></span>
                  Live {hasStarted ? "" : "Preview"}
                </div>
              )}
            </div>
          </div>

          {/* Answer Area (Sirf tab khulega jab start ho jayega) */}
          <div className={`transition-all duration-500 overflow-hidden ${hasStarted ? 'max-h-[500px] opacity-100 mt-0' : 'max-h-0 opacity-0 -mt-6'}`}>
            <div className="relative mb-6">
              <textarea
                rows="6"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                disabled={!question || question.includes("Completed") || loading || !hasStarted}
                className={`w-full p-4 rounded-xl bg-[#0b1020] border text-white focus:outline-none transition-all resize-none disabled:opacity-50 text-lg
                  ${isListening ? 'border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.1)]' : 'border-white/10 focus:border-blue-500'}
                `}
                placeholder="Type your answer here or click the mic to speak..."
              />
              
              {isListening && (
                <div className="absolute top-4 right-4 flex items-center gap-2 text-red-500 text-xs font-bold animate-pulse bg-red-500/10 px-2 py-1 rounded-md border border-red-500/20">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span>
                  RECORDING
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={toggleListening}
                disabled={loading || !question || question.includes("Completed")}
                className={`p-3 md:px-6 md:py-4 rounded-xl flex items-center justify-center transition-all disabled:opacity-50 border
                  ${isListening 
                    ? 'bg-red-500/20 text-red-500 border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)] hover:bg-red-500/30' 
                    : 'bg-[#0b1020] border-white/10 text-gray-400 hover:text-white hover:border-white/30 hover:bg-white/5'
                  }
                `}
                title={isListening ? "Stop Recording" : "Start Voice Typing"}
              >
                {isListening ? <MicOff size={24} /> : <Mic size={24} />}
                <span className="hidden md:block ml-2 font-semibold">
                  {isListening ? "Stop" : "Speak"}
                </span>
              </button>

              <button
                onClick={handleSubmit}
                disabled={loading || !question || question.includes("Completed")}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 px-8 py-4 rounded-xl font-bold text-lg transition-all disabled:opacity-50 shadow-lg shadow-blue-500/20 active:scale-[0.98]"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Submitting...
                  </span>
                ) : (
                  <>
                    <span>Submit Answer</span>
                    <Send size={20} />
                  </>
                )}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}