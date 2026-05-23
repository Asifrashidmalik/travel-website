"use client";

import { motion } from "framer-motion";

const About = ({ darkMode }: any) => {
  return (
    <section
      id="about"
      data-aos="fade-right"
      className={
        darkMode
          ? "py-20 px-6 md:px-16 bg-black text-white transition duration-500"
          : "py-20 px-6 md:px-16 bg-white text-black transition duration-500"
      }
    >
      <div
        className="
          max-w-7xl
          mx-auto
          grid
          grid-cols-1
          md:grid-cols-2
          gap-14
          items-center
        "
      >
        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="
            h-[300px]
            sm:h-[400px]
            md:h-[500px]
            overflow-hidden
            rounded-3xl
          "
        >
          <img
            src="/images/img6.jfif"
            alt="About Travel"
            className="
              w-full
              h-full
              object-cover
              hover:scale-110
              transition
              duration-700
            "
          />
        </motion.div>

        {/* CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-yellow-400 uppercase tracking-[5px] mb-4">
            About Us
          </p>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            We Create <br />
            Memorable <br />
            Travel Experiences
          </h2>

          <p
            className={`mt-6 leading-8 ${
              darkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Discover breathtaking destinations, luxury tours,
            and unforgettable adventures with our modern travel
            services. We make every journey comfortable,
            exciting, and memorable.
          </p>

          <button
            className={`
              mt-8
              px-8
              py-4
              rounded-full
              font-semibold
              hover:scale-105
              transition
              ${
                darkMode
                  ? "bg-white text-black hover:bg-gray-300"
                  : "bg-black text-white hover:bg-gray-800"
              }
            `}
          >
            Learn More
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default About;