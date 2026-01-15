import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register({ onRegister }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [err, setErr] = useState("");

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
  });

  const nav = useNavigate();

  // ---------------- VALIDATIONS ----------------
  const validateName = (value) =>
    value.trim().length < 3 ? "Name must be at least 3 characters" : "";

  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value) ? "" : "Invalid email format";
  };

  const validatePassword = (value) => {
    const passRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*]).{6,}$/;
    return passRegex.test(value)
      ? ""
      : "Password must include a number & special char";
  };

  const isFormValid =
    name && email && password && !errors.name && !errors.email && !errors.password;

  // ---------------- SUBMIT ----------------
  const submit = async (e) => {
    e.preventDefault();

    if (!isFormValid) {
      setErr("Fix validation errors before submitting");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
        role,
      });

    //   onRegister(res.data);
    //   nav("/");
    // }
    if (res.data.user.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/");
    }
  } catch (err) {
    setServerError(err.response?.data?.message || "Registration failed");
  }
  };

  return (
    <div className="flex justify-center items-center min-h-screen px-4 bg-gradient-to-br from-black via-gray-900 to-blue-900">

      {/* REGISTER BOX */}
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/20 animate-fadeIn">

        {/* Heading */}
        <h2 className="text-3xl font-extrabold text-center mb-6 
          bg-gradient-to-r from-green-400 to-blue-500 text-transparent bg-clip-text animate-slideDown">
          Create an Account
        </h2>

        {/* Error */}
        {err && <div className="text-red-400 text-center mb-3 animate-fadeIn">{err}</div>}

        <form onSubmit={submit} className="flex flex-col gap-6">

          {/* Name */}
          <div className="relative">
            <input
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors({ ...errors, name: validateName(e.target.value) });
              }}
              className="w-full px-4 py-3 bg-white/5 text-white rounded-lg border border-white/30 outline-none
                focus:border-green-400 focus:shadow-[0_0_10px_rgba(74,222,128,0.7)]
                transition-all duration-300 peer"
            />
            <label className="absolute left-4 top-3 text-gray-300 transition-all duration-300
              peer-focus:-translate-y-5 peer-focus:text-green-400 peer-focus:text-sm
              peer-valid:-translate-y-5 peer-valid:text-sm pointer-events-none">
              Full Name
            </label>
            {errors.name && <p className="text-red-400 text-sm mt-1 animate-fadeIn">{errors.name}</p>}
          </div>

          {/* Email */}
          <div className="relative">
            <input
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors({ ...errors, email: validateEmail(e.target.value) });
              }}
              className="w-full px-4 py-3 bg-white/5 text-white rounded-lg border border-white/30 outline-none
                focus:border-green-400 focus:shadow-[0_0_10px_rgba(74,222,128,0.7)]
                transition-all duration-300 peer"
            />
            <label className="absolute left-4 top-3 text-gray-300 transition-all duration-300
              peer-focus:-translate-y-5 peer-focus:text-green-400 peer-focus:text-sm
              peer-valid:-translate-y-5 peer-valid:text-sm pointer-events-none">
              Email
            </label>
            {errors.email && <p className="text-red-400 text-sm mt-1 animate-fadeIn">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className="relative">
            <input
              required
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors({ ...errors, password: validatePassword(e.target.value) });
              }}
              className="w-full px-4 py-3 bg-white/5 text-white rounded-lg border border-white/30 outline-none
                focus:border-green-400 focus:shadow-[0_0_10px_rgba(74,222,128,0.7)]
                transition-all duration-300 peer"
            />
            <label className="absolute left-4 top-3 text-gray-300 transition-all duration-300
              peer-focus:-translate-y-5 peer-focus:text-green-400 peer-focus:text-sm
              peer-valid:-translate-y-5 peer-valid:text-sm pointer-events-none">
              Password
            </label>
            {errors.password && <p className="text-red-400 text-sm mt-1 animate-fadeIn">{errors.password}</p>}
          </div>

          {/* Role Dropdown */}
          <div>
            <label className="text-gray-300 text-sm">Register as:</label>
            <select
              className="ml-2 px-3 py-2 rounded-lg bg-white/10 text-white border border-white/30 outline-none
              focus:border-green-400 focus:shadow-[0_0_10px_rgba(74,222,128,0.7)] transition"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option className="text-black" value="user">User</option>
              <option className="text-black" value="admin">Admin</option>
            </select>
          </div>

          {/* Submit */}
          <button
            disabled={!isFormValid}
            className={`w-full py-3 rounded-lg text-white text-lg font-semibold transition-all duration-300 transform
              ${isFormValid
                ? "bg-gradient-to-r from-green-500 to-blue-500 hover:scale-[1.04] active:scale-95 shadow-lg"
                : "bg-gray-500/40 cursor-not-allowed"
              } animate-slideUp`}
          >
            Register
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

        .animate-fadeIn { animation: fadeIn .7s ease-in-out; }
        .animate-slideDown { animation: slideDown .7s ease-in-out; }
        .animate-slideUp { animation: slideUp .7s ease-in-out; }
      `}</style>
    </div>
  );
}
