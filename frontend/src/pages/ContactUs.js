import React, { useState } from "react";
import axios from "axios";

export default function ContactUs() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/contact/submit", form);
      setSuccess(res?.data?.message || "Submitted successfully!");
      setForm({ name: "", email: "", message: "" });

      setTimeout(() => setSuccess(""), 3000);

    } catch (error) {
      setSuccess("Error submitting form");
    }
  };

  return (
    <>
      <div className="pt-[120px]"></div>

      {/* FORM BOX */}
      <div className="max-w-lg mx-auto p-6 rounded-xl bg-black shadow-2xl border border-gray-700 animate-fadeIn">
        <h2 className="text-3xl font-extrabold text-white text-center mb-6 tracking-wide animate-slideDown">
          Contact Us
        </h2>

        {success && (
          <p className="text-green-400 mb-3 text-center animate-fadeIn">
            {success}
          </p>
        )}

        <form className="flex flex-col gap-5" onSubmit={submit}>

          {/* NAME FIELD */}
          <div className="relative">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full p-3 bg-black text-white rounded-lg outline-none border border-gray-700 focus:border-blue-500 focus:shadow-[0_0_10px_#3b82f6] transition-all duration-300 peer"
            />
            <label className="absolute left-3 top-3 text-gray-400 pointer-events-none transition-all duration-300 peer-focus:text-blue-400 peer-focus:-translate-y-5 peer-focus:text-sm peer-valid:text-sm peer-valid:-translate-y-5">
              Your Name
            </label>
          </div>

          {/* EMAIL FIELD */}
          <div className="relative">
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full p-3 bg-black text-white rounded-lg outline-none border border-gray-700 focus:border-blue-500 focus:shadow-[0_0_10px_#3b82f6] transition-all duration-300 peer"
            />
            <label className="absolute left-3 top-3 text-gray-400 pointer-events-none transition-all duration-300 peer-focus:text-blue-400 peer-focus:-translate-y-5 peer-focus:text-sm peer-valid:text-sm peer-valid:-translate-y-5">
              Your Email
            </label>
          </div>

          {/* MESSAGE FIELD */}
          <div className="relative">
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows="4"
              className="w-full p-3 bg-black text-white rounded-lg outline-none border border-gray-700 focus:border-blue-500 focus:shadow-[0_0_10px_#3b82f6] transition-all duration-300 peer"
            ></textarea>
            <label className="absolute left-3 top-3 text-gray-400 pointer-events-none transition-all duration-300 peer-focus:text-blue-400 peer-focus:-translate-y-5 peer-focus:text-sm peer-valid:text-sm peer-valid:-translate-y-5">
              Message
            </label>
          </div>

          {/* BUTTON */}
          <button className="bg-blue-600 text-white p-3 rounded-lg font-semibold tracking-wide shadow-lg hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all duration-300 animate-slideUp">
            Send Message ✨
          </button>
        </form>
      </div>

      {/* ANIMATIONS */}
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
    </>
  );
}
