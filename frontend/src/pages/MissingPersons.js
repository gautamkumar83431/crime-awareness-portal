import React, { useState, useEffect } from "react";
import Lottie from "lottie-react";
import aos from "aos";
import "aos/dist/aos.css";

import dangerAnim from "../assets/lottie/danger.json"; // optional animation

export default function MissingPersons() {
  useEffect(() => {
    aos.init({ duration: 900, once: true });
  }, []);

  const [search, setSearch] = useState("");
  const [filterAge, setFilterAge] = useState("all");
  const [selectedPerson, setSelectedPerson] = useState(null);

  // dummy missing persons
  const persons = [
    {
      name: "Riya Sharma",
      age: 19,
      last: "Ahmedabad Railway Station",
      desc: "Wearing blue jacket, black jeans, last seen 7 PM.",
      img: "/assets/missing1.jpg",
    },
    {
      name: "Amit Verma",
      age: 16,
      last: "Patna Market",
      desc: "Last seen Sunday evening near Station Road.",
      img: "/assets/missing2.jpg",
    },
    {
      name: "Sunita Kumari",
      age: 10,
      last: "Vadodara Bus Stand",
      desc: "Missing from 4 PM, wearing green saree.",
      img: "/assets/missing3.jpg",
    },
    {
      name: "Jenny Watson",
      age: 35,
      last: "Delhi Mall",
      desc: "Wearing red hoodie and denim shorts.",
      img: "/assets/missing4.jpg",
    },
    {
      name: "Rohit Singh",
      age: 13,
      last: "Surat Mall",
      desc: "Wearing red hoodie and denim shorts.",
      img: "/assets/missing5.jpg",
    },
    {
      name: "Rohit Singh",
      age: 13,
      last: "Surat Mall",
      desc: "Wearing red hoodie and denim shorts.",
      img: "/assets/missing6.jpg",
    },
    {
      name: "Rohit Singh",
      age: 13,
      last: "Surat Mall",
      desc: "Wearing red hoodie and denim shorts.",
      img: "/assets/missing7.jpg",
    },
    {
      name: "Rohit Singh",
      age: 13,
      last: "Surat Mall",
      desc: "Wearing red hoodie and denim shorts.",
      img: "/assets/missing8.jpg",
    },
    {
      name: "Rohit Singh",
      age: 13,
      last: "Surat Mall",
      desc: "Wearing red hoodie and denim shorts.",
      img: "/assets/missing9.jpg",
    },
  ];

  // ========= Filters ========= //
  const filteredPersons = persons.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.last.toLowerCase().includes(search.toLowerCase());

    const matchAge =
      filterAge === "all" ||
      (filterAge === "kids" && p.age <= 18) ||
      (filterAge === "adults" && p.age > 18);

    return matchSearch && matchAge;
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-[90px] px-4 pb-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6" data-aos="fade-right">
          <h1 className="text-3xl font-bold text-gray-800">Missing Persons</h1>
          <div className="w-14">
            <Lottie animationData={dangerAnim} loop={true} />
          </div>
        </div>

        {/* Search + Filters */}
        <div
          className="flex flex-col md:flex-row items-center gap-4 bg-white p-4 rounded-xl shadow"
          data-aos="fade-up"
        >
          <input
            type="text"
            placeholder="Search by name or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 ring-blue-400"
          />

          <select
            value={filterAge}
            onChange={(e) => setFilterAge(e.target.value)}
            className="border rounded-lg px-3 py-2"
          >
            <option value="all">All Ages</option>
            <option value="kids">Kids (0 - 18)</option>
            <option value="adults">Adults (18+)</option>
          </select>
        </div>

        {/* Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPersons.map((p, i) => (
            <div
              key={i}
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition"
              data-aos="zoom-in"
            >
              <img src={p.img} alt={p.name} className="h-56 w-full object-cover" />

              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-lg">{p.name}</h2>
                  <span className="text-sm text-gray-500">{p.age} yrs</span>
                </div>

                <p className="text-sm text-gray-600 mt-1">
                  <strong>Last seen:</strong> {p.last}
                </p>

                <button
                  onClick={() => setSelectedPerson(p)}
                  className="mt-3 block w-full bg-blue-600 text-white py-2 rounded-lg shadow hover:bg-blue-700 transition"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No results */}
        {filteredPersons.length === 0 && (
          <p className="mt-10 text-center text-gray-500">No matching records found.</p>
        )}

        {/* Popup Modal */}
        {selectedPerson && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white p-6 rounded-xl max-w-md w-full shadow-xl relative animate-fadeIn">
              <button
                onClick={() => setSelectedPerson(null)}
                className="absolute top-3 right-3 text-gray-500 hover:text-black"
              >
                ✖
              </button>

              <img
                src={selectedPerson.img}
                alt={selectedPerson.name}
                className="w-full h-56 object-cover rounded-lg"
              />

              <h2 className="text-2xl font-bold mt-4">{selectedPerson.name}</h2>
              <p className="text-gray-600 text-sm mt-1">
                <strong>Age:</strong> {selectedPerson.age} years
              </p>
              <p className="text-gray-600 text-sm mt-1">
                <strong>Last seen:</strong> {selectedPerson.last}
              </p>

              <p className="mt-3 text-gray-700">{selectedPerson.desc}</p>

              <div className="mt-5 flex gap-3">
                <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
                  Report Sighting
                </button>
                <button
                  onClick={() => setSelectedPerson(null)}
                  className="w-full bg-gray-300 py-2 rounded-lg hover:bg-gray-400"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .animate-fadeIn {
          animation: fadeIn 0.4s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
