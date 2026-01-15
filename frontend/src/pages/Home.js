import React, { useEffect, useState, useCallback, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {learningCards} from "../data/learningCards";
import missingPersons from "../data/missingPersons";
import crimeSections from "../data/crimeSections";
import whatsNew from "../data/whatsNew";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import aos from "aos";
import "aos/dist/aos.css";

import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

import policeSiren from "../assets/lottie/police-siren.json";
import galleryItems from "../data/galleryItems";

/* ================= HERO IMAGES ================= */
const heroImages = [
  "/assets/crime1.jpg",
  "/assets/crime2.jpg",
  "/assets/crime3.jpg",
  "/assets/crime4.jpg",
];

/* ================= GALLERY ================= */

export default function HomePage() {
  const navigate = useNavigate();

  const [currentImage, setCurrentImage] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const [activeDot, setActiveDot] = useState(0);

  const galleryRef = useRef(null);

  /* ================= AOS ================= */
  useEffect(() => {
    aos.init({ duration: 1000, once: true });
  }, []);

  /* ================= HERO SLIDER ================= */
  useEffect(() => {
    const iv = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 2500);
    return () => clearInterval(iv);
  }, []);

  /* ================= PARTICLES ================= */
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  /* ================= GALLERY AUTO SCROLL ================= */
  useEffect(() => {
    const interval = setInterval(() => {
      if (!galleryRef.current) return;

      const container = galleryRef.current;
      const cardWidth = 270;
      const maxScroll = container.scrollWidth - container.clientWidth;

      if (container.scrollLeft >= maxScroll) {
        container.scrollTo({ left: 0, behavior: "smooth" });
        setActiveDot(0);
      } else {
        container.scrollBy({ left: cardWidth, behavior: "smooth" });
        setActiveDot((prev) => (prev + 1) % galleryItems.length);
      }
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  const toggleDetails = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };


  return (
    <div className="w-full px-4 lg:px-8 pt-[90px] pb-8 bg-[#2B181] min-h-screen relative">

      {/* ================= PARTICLES ================= */}
      <Particles
        init={particlesInit}
        options={{
          fullScreen: { enable: false },
          particles: {
            number: { value: 25 },
            opacity: { value: 0.15 },
            size: { value: { min: 1, max: 4 } },
            move: { enable: true, speed: 0.6 },
          },
        }}
        className="absolute inset-0 pointer-events-none"
      />

      {/* ================= HERO ================= */}
      <section className="relative max-w-6xl mx-auto mb-20">
        <div className="h-[520px] rounded-3xl overflow-hidden shadow-xl bg-black">
          <img
            src={heroImages[currentImage]}
            className="w-full h-full object-cover brightness-75"
            alt="crime"
          />

          <div className="absolute inset-0 flex items-center justify-center text-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-white">
                Crime Awareness Portal
              </h1>

              <div className="mt-3 text-xl text-white/90">
                <TypeAnimation
                  sequence={[
                    "Report Crime • Stay Safe",
                    2000,
                    "Report • Protect • Inform",
                    2000,
                  ]}
                  repeat={Infinity}
                />
              </div>

              <div className="mt-6 flex justify-center gap-4">
                <Link to="/report" className="bg-red-600 px-6 py-3 rounded-xl text-white">
                  Report Crime
                </Link>
                <Link to="/missing" className="border px-5 py-2 rounded-lg text-white">
                  Missing Persons
                </Link>
              </div>
            </div>
          </div>

          <div className="absolute right-6 bottom-6 w-32">
            <Lottie animationData={policeSiren} loop />
          </div>
        </div>
      </section>



      {/* ================= MISSING PERSONS ================= */}
      <section className="bg-gray-100 py-12" data-aos="fade-up">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Missing Persons</h2>
          <Link to="/missing" className="text-sm text-blue-600 hover:underline">
            See all
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {missingPersons.map((mp, i) => (
            <article key={mp.id} className="bg-white rounded-xl shadow p-3">
              <img
                src={mp.img}
                alt={mp.name}
                className="w-full h-44 object-cover rounded-md"
              />

              <div className="p-3">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold">{mp.name}</h3>
                  <span className="text-sm text-gray-500">
                    Age: {mp.age}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                  {mp.desc}
                </p>

                <div className="mt-3 flex items-center gap-3">
                  <button
                    onClick={() => toggleDetails(i)}
                    className="text-blue-600 underline text-sm"
                  >
                    {openIndex === i ? "Hide Details" : "View Details"}
                  </button>

                  <button className="ml-auto bg-red-600 text-white px-3 py-1 rounded">
                    Report Seen
                  </button>
                </div>

                {openIndex === i && (
                  <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-md">
                    <p className="text-sm text-gray-700">{mp.desc}</p>
                    <p className="text-xs text-red-500 mt-2">
                      ⚠ If found, call 100 immediately.
                    </p>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
      {/* SAFETY TIPS */}
<section className="container mx-auto px-4 py-12 max-w-6xl" data-aos="fade-up">
  <h2 className="text-2xl font-bold mb-6">Safety Tips</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {[
      "Stay alert in public places.",
      "Never share OTP or bank details.",
      "Report suspicious activities immediately.",
      "Install safety & tracking apps.",
      "Avoid traveling alone at night.",
      "Verify information before believing social media posts.",
    ].map((tip, i) => (
      <div key={i} className="bg-white p-5 rounded-xl shadow">
        <div className="flex gap-3 items-start">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xl">
            💡
          </div>
          <div>
            <p className="font-semibold">{tip}</p>
            <p className="text-sm text-gray-500">Quick actionable safety advice.</p>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>

{/* CTA */}
<section className="mx-auto max-w-6xl px-4 py-12">
  <div className="bg-gradient-to-r from-indigo-600 to-rose-500 text-white rounded-xl p-8 flex flex-col md:flex-row items-center gap-6">
    <div className="flex-1">
      <h3 className="text-2xl font-bold">Join the Crime Awareness Community</h3>
      <p className="mt-2 text-white/90">
        Report, support, and keep your neighborhood safe. Small actions help many.
      </p>
    </div>
    <Link
      to="/register"
      className="bg-white text-indigo-700 px-6 py-3 rounded-lg font-semibold"
    >
      Get Started
    </Link>
  </div>
</section>



       {/* ================= CATEGORIES ================= */}
       <section className="container mx-auto px-4 py-14 max-w-6xl" data-aos="fade-up">
        <h2 className="text-2xl font-bold mb-6">Crime Categories</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {[
            { title: "Robbery", img: "/assets/robbery.jpg" },
            { title: "Cyber Crime", img: "/assets/cyber.jpg" },
            { title: "Kidnapping", img: "/assets/kidnap.jpg" },
            { title: "Missing People", img: "/assets/missing.jpg" },
            { title: "Drug Crime", img: "/assets/drug.jpg" },
            { title: "Violence", img: "/assets/violence.jpg" },
          ].map((c, i) => (
            <div
              key={i}
              data-aos="zoom-in"
              className="bg-white rounded-xl overflow-hidden shadow hover:shadow-xl transition"
            >
              <img src={c.img} alt={c.title} className="h-28 w-full object-cover" />
              <div className="p-2 text-center font-semibold">{c.title}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 py-14">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* LEFT 3 CARDS */}
        {crimeSections.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow overflow-hidden border"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-48 w-full object-cover"
            />

            <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-4 text-center">
              <h3 className="text-white font-semibold text-sm mb-3">
                {item.title}
              </h3>

              <div className="flex justify-center gap-3 flex-wrap">
                {item.buttons.map((btn, i) => (
                  <Link
                    key={i}
                    to={btn.route}
                    className="bg-cyan-400 hover:bg-cyan-500 text-black px-4 py-1 rounded-md text-sm font-medium"
                  >
                    {btn.text}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ))}

       {/* ================= WHAT'S NEW ================= */}
<div className="bg-white rounded-xl shadow border overflow-hidden h-[260px]">
  
  {/* Header */}
  <div className="bg-blue-500 text-white px-4 py-2 font-semibold">
    {whatsNew.title}
  </div>

  {/* Marquee Container */}
  <div className="relative h-[210px] overflow-hidden px-4 py-3">
    
    <div className="absolute w-full animate-scrollUp space-y-4 text-sm text-gray-700 hover:[animation-play-state:paused]">
      
      {/* Description */}
      <p>{whatsNew.description}</p>

      {/* Links */}
      {whatsNew.links.map((link, i) => (
        <a
          key={i}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="block text-blue-600 hover:underline break-all"
        >
          {link.text}
        </a>
      ))}

      {/* Duplicate content for smooth infinite loop */}
      <p>{whatsNew.description}</p>

      {whatsNew.links.map((link, i) => (
        <a
          key={`dup-${i}`}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="block text-blue-600 hover:underline break-all"
        >
          {link.text}
        </a>
      ))}

    </div>
  </div>
</div>


      </div>
    </section>
 {/* ================= LEARNING ================= */}
        <section className="py-16 px-16 rounded-x12 bg-[#696969] ">
        <h2 className="text-3xl font-bold text-center mb-12">
          📚 Learning Corner
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {learningCards.map((card, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-xl shadow cursor-pointer"
              onClick={() => navigate(card.route)}
            >
              <div className="text-4xl mb-3">{card.icon}</div>
              <h3 className="font-semibold">{card.title}</h3>
              <p className="text-sm text-gray-600 mt-2">{card.desc}</p>
              <span className="text-blue-600 mt-3 inline-block">
                Read More →
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section className="bg-[#8FBC8F] py-12">
  <h2 className="text-center text-xl font-semibold mb-6">
    🖼️ Video / Image Gallery
  </h2>

  <div
    ref={galleryRef}
    className="flex gap-6 overflow-x-hidden max-w-7xl mx-auto px-4"
  >
    {galleryItems.map((item) => (
      <div
        key={item.id}
        className="min-w-[250px] bg-white rounded-lg shadow"
      >
        {item.type === "image" ? (
          <img
            src={item.src}
            className="h-40 w-full object-cover rounded-lg"
            alt="gallery"
          />
        ) : (
          <video
            src={item.src}
            className="h-40 w-full object-cover rounded-lg"
            controls
            muted
          />
        )}
      </div>
    ))}
  </div>

  <div className="flex justify-center gap-2 mt-4">
    {galleryItems.map((_, i) => (
      <span
        key={i}
        className={`h-2 w-2 rounded-full ${
          i === activeDot ? "bg-blue-600" : "bg-gray-300"
        }`}
      />
    ))}
  </div>
</section>

     
    </div>
  );
}
