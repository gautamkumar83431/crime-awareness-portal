import React from "react";

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl font-bold">About Crime Awareness Portal</h1>
          <p className="mt-3 text-lg opacity-90">
            Empowering citizens with information, safety tools, and reporting support.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
        <img
          src="https://cdn.pixabay.com/photo/2017/01/31/20/10/police-2027774_960_720.png"
          alt="mission"
          className="rounded-xl shadow-lg"
        />

        <div>
          <h2 className="text-3xl font-semibold mb-4 text-gray-800">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            The Crime Awareness Portal was created to improve public awareness,
            ensure safety, and make the reporting process transparent. Through digital
            tools and verified information, we aim to build a safer society where
            citizens can report crimes, missing persons, and suspicious activity
            effortlessly.
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="bg-white py-14">
        <h2 className="text-3xl text-center font-semibold text-gray-800 mb-10">
          What We Offer
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
          {/* Feature 1 */}
          <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3602/3602145.png"
              alt="Report Crime"
              className="w-20 mx-auto"
            />
            <h3 className="text-xl font-bold text-center mt-3">Easy Crime Reporting</h3>
            <p className="text-gray-600 text-center mt-2">
              Report crimes confidentially with a simple and secure interface.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3103/3103452.png"
              alt="Missing Persons"
              className="w-20 mx-auto"
            />
            <h3 className="text-xl font-bold text-center mt-3">Missing Person Alerts</h3>
            <p className="text-gray-600 text-center mt-2">
              Submit missing person cases and help authorities track people faster.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4320/4320337.png"
              alt="Analytics"
              className="w-20 mx-auto"
            />
            <h3 className="text-xl font-bold text-center mt-3">Crime Analytics</h3>
            <p className="text-gray-600 text-center mt-2">
              Stay informed with interactive charts, heatmaps, and crime statistics.
            </p>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold text-gray-800 text-center mb-10">
          Our Values
        </h2>

        <ul className="grid md:grid-cols-2 gap-6">
          <li className="p-6 bg-white rounded-xl shadow">
            <h3 className="font-bold text-lg">Transparency</h3>
            <p className="text-gray-600 mt-1">
              We ensure crime data and reports remain transparent and accessible.
            </p>
          </li>

          <li className="p-6 bg-white rounded-xl shadow">
            <h3 className="font-bold text-lg">Security</h3>
            <p className="text-gray-600 mt-1">
              User data and reports are encrypted and protected.
            </p>
          </li>

          <li className="p-6 bg-white rounded-xl shadow">
            <h3 className="font-bold text-lg">Responsiveness</h3>
            <p className="text-gray-600 mt-1">
              We provide fast and user-friendly reporting services.
            </p>
          </li>

          <li className="p-6 bg-white rounded-xl shadow">
            <h3 className="font-bold text-lg">Community Safety</h3>
            <p className="text-gray-600 mt-1">
              Our goal is to create a safe environment for citizens.
            </p>
          </li>
        </ul>
      </div>

      {/* Footer Banner */}
      <div className="bg-indigo-600 text-white py-10 text-center mt-12">
        <h2 className="text-2xl font-semibold">
          Together, let's build a safer tomorrow.
        </h2>
      </div>

    </div>
  );
}
