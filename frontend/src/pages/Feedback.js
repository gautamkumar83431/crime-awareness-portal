import React, { useState } from "react";
import axios from "axios";

export default function Feedback() {
  const [form, setForm] = useState({
    name: "",
    rating: "",
    comment: "",
  });

  const [modal, setModal] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/api/feedback/submit", form);

    setModal(true);
    setForm({ name: "", rating: "", comment: "" });
  };

  return (
    <div className="min-h-screen pt-[120px] bg-gradient-to-br from-black via-gray-900 to-blue-900 flex justify-center px-4">

      <div className="max-w-lg w-full bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/20">

        <h2 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-green-400 to-blue-500 text-transparent bg-clip-text">
          Feedback Form
        </h2>

        <form className="flex flex-col gap-5" onSubmit={submit}>

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="px-4 py-3 rounded-lg bg-white/5 text-white border border-white/30"
            required
          />

          <select
            name="rating"
            value={form.rating}
            onChange={handleChange}
            className="px-4 py-3 rounded-lg bg-white/5 text-white border border-white/30"
            required
          >
            <option value="">Select Rating</option>
            <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
            <option value="4">⭐⭐⭐⭐ Good</option>
            <option value="3">⭐⭐⭐ Average</option>
            <option value="2">⭐⭐ Poor</option>
            <option value="1">⭐ Very Bad</option>
          </select>

          <textarea
            name="comment"
            value={form.comment}
            onChange={handleChange}
            placeholder="Write your feedback..."
            rows="4"
            className="px-4 py-3 rounded-lg bg-white/5 text-white border border-white/30"
            required
          />

          <button className="bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 rounded-lg font-semibold hover:scale-105 transition">
            Submit Feedback
          </button>
        </form>
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center">
          <div className="bg-white/10 backdrop-blur-xl p-6 rounded-xl text-white text-center">
            <h3 className="text-2xl font-bold">🎉 Thank You!</h3>
            <p className="mt-2">Your feedback was submitted successfully.</p>
            <button
              onClick={() => setModal(false)}
              className="mt-4 px-5 py-2 bg-green-500 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
