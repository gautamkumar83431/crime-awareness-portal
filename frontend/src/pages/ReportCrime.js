import React, { useState } from "react";
import axios from "axios";

export default function ReportCrime({ user }) {
  const [desc, setDesc] = useState("");
  const [loc, setLoc] = useState("");
  const [crimeType, setCrimeType] = useState("");
  const [severity, setSeverity] = useState("low");
  const [anonymous, setAnonymous] = useState(false);
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const token = user.token;
      await axios.post(
        "http://localhost:5000/api/crimes/report",
        {
          description: desc,
          location: loc,
          crimeType, // matches schema
          severity,
          anonymous,
        },
        { headers: { Authorization: "Bearer " + token } }
      );

      setMsg("Report submitted successfully!");
      setDesc("");
      setLoc("");
      setCrimeType("");
      setSeverity("low");
      setAnonymous(false);
      setTimeout(() => setMsg(""), 3000);
    } catch (e) {
      setMsg("Error: " + (e.response?.data?.message || e.message));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black p-4">
      <div className="max-w-xl w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-xl animate-fadeIn">
        <h2 className="text-3xl text-white font-extrabold text-center mb-6 animate-slideDown">
          Report Crime
        </h2>

        {msg && (
          <p className="text-green-400 mb-4 text-center animate-fadeIn">{msg}</p>
        )}

        <form onSubmit={submit} className="flex flex-col gap-4">

          {/* Crime Type */}
          <div className="relative">
            <select
              required
              value={crimeType}
              onChange={(e) => setCrimeType(e.target.value)}
              className="peer w-full p-3 bg-black text-white rounded-lg border border-white/30 focus:border-indigo-500 focus:bg-gray-900 outline-none transition-all duration-300"
            >
              <option value="">Select Crime Type</option>
              <option value="theft">Theft</option>
              <option value="assault">Assault</option>
              <option value="missing">Missing Person</option>
              <option value="fraud">Fraud</option>
              <option value="vandalism">Vandalism</option>
              <option value="other">Other</option>
            </select>
            <label className="absolute left-3 top-3 text-white/60 peer-focus:-translate-y-5 peer-focus:text-sm peer-focus:text-indigo-400 transition-all duration-300 pointer-events-none">
              Crime Type
            </label>
          </div>

          {/* Description */}
          <div className="relative">
            <textarea
              required
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              rows="4"
              className="peer w-full p-3 bg-white/5 text-white rounded-lg border border-white/30 focus:border-indigo-500 focus:bg-white/10 outline-none transition-all duration-300"
            />
            <label className="absolute left-3 top-3 text-white/60 peer-focus:-translate-y-5 peer-focus:text-sm peer-focus:text-indigo-400 transition-all duration-300 pointer-events-none">
              Description
            </label>
          </div>

          {/* Location */}
          <div className="relative">
            <input
              required
              value={loc}
              onChange={(e) => setLoc(e.target.value)}
              className="peer w-full p-3 bg-white/5 text-white rounded-lg border border-white/30 focus:border-indigo-500 focus:bg-white/10 outline-none transition-all duration-300"
            />
            <label className="absolute left-3 top-3 text-white/60 peer-focus:-translate-y-5 peer-focus:text-sm peer-focus:text-indigo-400 transition-all duration-300 pointer-events-none">
              Location
            </label>
          </div>

          {/* Severity */}
          <div className="relative">
            <select
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
              className="peer w-full p-3 bg-white/5 text-white rounded-lg border border-white/30 focus:border-indigo-500 focus:bg-white/10 outline-none transition-all duration-300"
            >
              <option value="low">Low Severity</option>
              <option value="medium">Medium Severity</option>
              <option value="high">High Severity</option>
            </select>
          </div>

          {/* Anonymous */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
              className="w-4 h-4 accent-indigo-600"
            />
            <label className="text-white">Report Anonymously</label>
          </div>

          <button className="bg-indigo-600 text-white py-3 rounded-lg font-semibold tracking-wide shadow-lg hover:bg-indigo-700 hover:scale-105 active:scale-95 transition-all duration-300 animate-slideUp">
            Submit Report
          </button>
        </form>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-fadeIn { animation: fadeIn 0.6s ease-in-out; }
        .animate-slideDown { animation: slideDown 0.6s ease-in-out; }
        .animate-slideUp { animation: slideUp 0.6s ease-in-out; }
      `}</style>
    </div>
  );
}
