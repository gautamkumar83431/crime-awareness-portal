import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; // You can install: npm install lucide-react

export default function Navbar({ user, logout }) {
  const [open, setOpen] = useState(false);

  const username = user?.user?.name;
  const role = user?.user?.role;

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">

        {/* ---------- LOGO & TITLE ---------- */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="https://cdn-icons-png.flaticon.com/512/619/619013.png"
            alt="Crime Logo"
            className="w-10 h-10"
          />
          <span className="text-2xl font-extrabold bg-gradient-to-r from-red-600 to-blue-600 text-transparent bg-clip-text">
            Crime Awareness
          </span>
        </Link>

        {/* ---------- MOBILE TOGGLE BUTTON ---------- */}
        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* ---------- NAV LINKS ---------- */}
        <div
          className={`${
            open ? "block" : "hidden"
          } lg:flex lg:items-center lg:gap-6 absolute lg:static top-16 left-0 w-full lg:w-auto bg-white lg:bg-transparent shadow-lg lg:shadow-none px-6 lg:px-0 py-4 lg:py-0`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 text-gray-700">

            <Link
              to="/about"
              className="hover:text-blue-600 transition font-medium"
            >
              About Us
            </Link>

            <Link
              to="/contact"
              className="hover:text-blue-600 transition font-medium"
            >
              Contact
            </Link>

            <Link
              to="/feedback"
              className="hover:text-blue-600 transition font-medium"
            >
              Feedback
            </Link>

            {/* ---------- LOGGED-IN NAV OPTIONS ---------- */}
            {username ? (
              <>
                <span className="text-sm font-semibold text-black">
                  Hello, <span className="text-blue-600">{username}</span>
                </span>

                <Link
                  to="/report"
                  className="hover:text-blue-600 transition font-medium"
                >
                  Report Crime
                </Link>

                <Link
                  to="/my-reports"
                  className="hover:text-blue-600 transition font-medium"
                >
                  My Reports
                </Link>

                {role === "admin" && (
                  <Link
                    to="/admin"
                    className="hover:text-blue-600 transition font-medium"
                  >
                    Admin Panel
                  </Link>
                )}

                <button
                  onClick={logout}
                  className="px-4 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center font-medium"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="px-4 py-1 border border-gray-400 rounded-lg hover:bg-gray-100 transition text-center font-medium"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
