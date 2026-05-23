"use client";

import { motion } from "framer-motion";

const images = [
  "/images/g1.jfif",
  "/images/g2.jfif",
  "/images/g3.jfif",
  "/images/g4.jfif",
  "/images/g5.jfif",
  "/images/g6.jfif",
];

const Gallery = ({ darkMode }: any) => {
  return (
    <section
      data-aos="fade-up"
      className={
        darkMode
          ? "py-20 px-6 md:px-16 bg-gray-950 text-white"
          : "py-20 px-6 md:px-16 bg-gray-100 text-black"
      }
    >
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-6xl font-bold">
          Travel Gallery
        </h2>

        <p
          className={`mt-4 ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          Explore breathtaking moments around the world
        </p>
      </div>

      {/* Grid */}
      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          gap-6
        "
      >
        {images.map((img, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="
              relative
              h-[300px]
              overflow-hidden
              rounded-3xl
              shadow-lg
            "
          >
            {/* NORMAL IMG (FIX) */}
            <img
              src={img}
              alt="Gallery"
              className="
                w-full
                h-full
                object-cover
                transition
                duration-700
                hover:scale-110
              "
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;