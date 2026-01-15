import React, { useEffect, useState } from "react";
import axios from "axios";

export default function MyReports({ user }) {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/crimes/my-reports",
          {
            headers: { Authorization: "Bearer " + user.token },
          }
        );
        setReports(res.data.reports || []);
      } catch (e) {
        console.error("Error fetching reports:", e);
      }
    })();
  }, [user]);

  return (
    <div className="min-h-screen px-4 lg:px-8 pt-[90px] pb-8 bg-gradient-to-br from-cyan-500 via-blue-400 to-indigo-600 text-white">
      <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
        My Reports
      </h2>

      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {reports.map((r) => (
          <div
            key={r._id}
            className="bg-gradient-to-br from-indigo-300 via-purple-200 to-pink-400 text-white rounded-xl shadow-lg transform hover:scale-105 transition duration-300 ease-in-out"
          >
            {/* Optional report feature tags */}
            <div className="px-4 pt-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {r.title}
                
              </h3>
              {r.verified && (
                <span className="inline-block px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full mt-1">
                  Verified
                </span>
              )}
            </div>

            <div className="px-4 py-3 space-y-2 text-sm text-gray-700">
              <p>
                <strong>Description:</strong> {r.description || "N/A"}
              </p>
              <p>
                <strong>Location:</strong> {r.location || "N/A"}
              </p>
              <p>
                <strong>Crime Type:</strong> {r.crimeType || "N/A"}
              </p>
              <p>
                <strong>Severity:</strong>{" "}
                <span className="font-medium text-indigo-600">
                  {r.severity || "N/A"}
                </span>
              </p>
              <p>
                <strong>Anonymous:</strong>{" "}
                {r.anonymous ? "Yes" : "No"}
              </p>
            </div>

            <div className="px-4 py-3 border-t border-gray-100 text-xs text-gray-500 flex justify-between items-center">
              <div>
                Reported on:{" "}
                {r.createdAt
                  ? new Date(r.createdAt).toLocaleDateString()
                  : "Unknown"}
              </div>
              <div className="font-mono truncate text-right">
                {r.reporter}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
