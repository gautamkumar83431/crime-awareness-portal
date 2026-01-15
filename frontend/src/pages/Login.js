import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const nav = useNavigate();

  // ---------------- VALIDATIONS ----------------
  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value) ? "" : "Invalid email format";
  };

  const validatePassword = (value) => {
    if (value.length < 6) return "Password must be at least 6 characters";
    return "";
  };

  const isFormValid =
    email && password && !errors.email && !errors.password;

  // ---------------- SUBMIT ----------------
  const submit = async (e) => {
    e.preventDefault();
    if (!isFormValid) {
      setErr("Fix validation errors before submitting");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );
      onLogin(res.data);
      nav("/");
    } catch (e) {
      setErr(e.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen px-4 bg-gradient-to-br from-black via-gray-900 to-blue-900">

      {/* LOGIN BOX */}
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.1)] border border-white/20 animate-fadeIn">

        <h2 className="text-3xl font-extrabold text-center mb-6 
          bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text animate-slideDown">
          Welcome Back ✨
        </h2>

        {err && (
          <div className="text-red-400 text-center mb-3 font-semibold animate-fadeIn">
            {err}
          </div>
        )}

        <form onSubmit={submit} className="flex flex-col gap-6">

          {/* Email Field */}
          <div className="relative">
            <input
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors({
                  ...errors,
                  email: validateEmail(e.target.value),
                });
              }}
              className="w-full px-4 py-3 bg-white/5 text-white rounded-lg border border-white/30 outline-none
                focus:border-purple-400 focus:shadow-[0_0_10px_rgba(168,85,247,0.7)]
                transition-all duration-300 peer"
            />

            <label className="absolute left-4 top-3 text-gray-300 
              transition-all duration-300 pointer-events-none
              peer-focus:-translate-y-5 peer-focus:text-purple-400 peer-focus:text-sm
              peer-valid:-translate-y-5 peer-valid:text-sm">
              Email
            </label>

            {errors.email && (
              <p className="text-red-400 text-sm mt-1 animate-fadeIn">{errors.email}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="relative">
            <input
              required
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors({
                  ...errors,
                  password: validatePassword(e.target.value),
                });
              }}
              className="w-full px-4 py-3 bg-white/5 text-white rounded-lg border border-white/30 outline-none
                focus:border-purple-400 focus:shadow-[0_0_10px_rgba(168,85,247,0.7)]
                transition-all duration-300 peer"
            />

            <label className="absolute left-4 top-3 text-gray-300
              transition-all duration-300 pointer-events-none
              peer-focus:-translate-y-5 peer-focus:text-purple-400 peer-focus:text-sm
              peer-valid:-translate-y-5 peer-valid:text-sm">
              Password
            </label>

            {errors.password && (
              <p className="text-red-400 text-sm mt-1 animate-fadeIn">{errors.password}</p>
            )}
          </div>

          {/* Button */}
          <button
            disabled={!isFormValid}
            className={`w-full py-3 rounded-lg text-lg font-semibold text-white transition-all duration-300 transform
              ${
                isFormValid
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-[1.04] active:scale-95 shadow-lg"
                  : "bg-gray-500/40 cursor-not-allowed"
              } animate-slideUp`}
          >
            Login
          </button>
        </form>
      </div>

      {/* Keyframe Animations */}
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

        .animate-fadeIn { animation: fadeIn .6s ease-in-out; }
        .animate-slideDown { animation: slideDown .6s ease-in-out; }
        .animate-slideUp { animation: slideUp .6s ease-in-out; }
      `}</style>
    </div>
  );
}
