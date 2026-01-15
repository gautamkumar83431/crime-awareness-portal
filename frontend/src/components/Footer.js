import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-600 to-red-600 text-white mt-10">
      <div className="container mx-auto px-6 py-10">

        {/* Grid Sections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* ABOUT */}
          <div>
            <h2 className="text-xl font-bold mb-3">Crime Awareness Portal</h2>
            <p className="text-sm text-white/80 leading-relaxed">
              A community-driven platform to report crimes, spread awareness,
              ensure transparency, and keep citizens safe through verified updates.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h2 className="text-lg font-semibold mb-3">Quick Links</h2>
            <ul className="space-y-2">
              <li><a href="/about" className="hover:text-yellow-300 transition">About Us</a></li>
              <li><a href="/contact" className="hover:text-yellow-300 transition">Contact</a></li>
              <li><a href="/feedback" className="hover:text-yellow-300 transition">Feedback</a></li>
              <li><a href="/report" className="hover:text-yellow-300 transition">Report Crime</a></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h2 className="text-lg font-semibold mb-3">Contact</h2>
            <ul className="space-y-2 text-white/90">
              <li>📍 Vadodara, Gujarat, India</li>
              <li>📞 +91 98765 43210</li>
              <li>📧 support@crimeportal.com</li>
            </ul>
          </div>

          {/* SOCIAL MEDIA */}
          <div>
            <h2 className="text-lg font-semibold mb-3">Connect With Us</h2>
            <div className="flex gap-4 text-white/80 text-xl">

              <a className="hover:text-yellow-300 transition" href="#">
                <i className="fab fa-facebook"></i>
              </a>

              <a className="hover:text-yellow-300 transition" href="#">
                <i className="fab fa-twitter"></i>
              </a>

              <a className="hover:text-yellow-300 transition" href="#">
                <i className="fab fa-instagram"></i>
              </a>

              <a className="hover:text-yellow-300 transition" href="#">
                <i className="fab fa-linkedin"></i>
              </a>

            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/30 mt-8 pt-5 text-center text-sm text-white/90">
          © {new Date().getFullYear()} Crime Awareness Portal — Protecting Communities Together.
        </div>
      </div>
    </footer>
  );
}
