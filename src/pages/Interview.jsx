import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Interview() {
  const [answer, setAnswer] = useState("");

  const handleSubmit = () => {
    if (!answer) {
      alert("Please write your answer");
      return;
    }
    alert("Answer submitted (Demo)");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b1020] via-[#111936] to-[#0b1020] text-white flex flex-col relative overflow-hidden">

      {/* Glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl"></div>

      <Navbar />

      <div className="pt-[76px] flex-1 flex flex-col md:flex-row overflow-hidden relative">

       

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-auto flex justify-center items-center">
          <div className="bg-[#141b3d]/80 backdrop-blur-md border border-white/10 p-6 md:p-8 rounded-2xl shadow-xl w-full max-w-xl">

            <h2 className="text-2xl font-bold mb-4">
              Interview Question
            </h2>

            <p className="mb-4 text-gray-300">
              What is React and why is it used?
            </p>

            <textarea
              rows="6"
              placeholder="Write your answer here..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full p-4 mb-4 rounded-xl bg-[#0b1020] border border-white/10 outline-none text-white placeholder-gray-400 focus:border-blue-500 transition"
            />

            <button
              onClick={handleSubmit}
              className="bg-blue-500 hover:bg-blue-600 px-8 py-4 rounded-xl font-semibold w-full md:w-auto transition"
            >
              Submit Answer
            </button>

          </div>
        </main>

      </div>
    </div>
  );
}
