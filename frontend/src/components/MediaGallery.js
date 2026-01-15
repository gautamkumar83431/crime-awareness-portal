import React from "react";

const galleryItems = [
  { img: "/gallery/1.jpg" },
  { img: "/gallery/2.jpg" },
  { img: "/gallery/3.jpg" },
  { img: "/gallery/4.jpg" },
];

export default function MediaGallery() {
  return (
    <section className="bg-[#fff6e9] py-10">
      <div className="max-w-7xl mx-auto px-4">

        <h2 className="text-center text-xl font-semibold mb-6 flex items-center justify-center gap-2">
          🖼️ Video/Image Gallery
        </h2>

        <div className="flex gap-6 overflow-x-auto scrollbar-hide justify-center">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="min-w-[250px] bg-white rounded-lg shadow hover:shadow-lg transition"
            >
              <img
                src={item.img}
                alt="gallery"
                className="h-40 w-full object-cover rounded-lg"
              />
            </div>
          ))}
        </div>

        {/* DOTS */}
        <div className="flex justify-center gap-2 mt-4">
          {galleryItems.map((_, i) => (
            <span
              key={i}
              className={`h-2 w-2 rounded-full ${
                i === 2 ? "bg-blue-500" : "bg-gray-300"
              }`}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
}
