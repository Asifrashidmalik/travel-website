"use client";

import { motion } from "framer-motion";

const Newsletter = ({ darkMode }: any) => {
  return (
    <section
      data-aos="zoom-in"
      className={
        darkMode
          ? "py-20 px-6 md:px-16 bg-black text-white"
          : "py-20 px-6 md:px-16 bg-white text-black"
      }
    >
      <motion.div
        whileHover={{ scale: 1.01 }}
        className={`
          max-w-6xl
          mx-auto
          rounded-3xl
          p-10
          md:p-16
          text-center
          transition
          ${
            darkMode
              ? "bg-white/5 border border-white/10"
              : "bg-gray-100"
          }
        `}
      >
        <h2 className="text-4xl md:text-6xl font-bold">
          Subscribe For Travel Updates
        </h2>

        <p
          className={`mt-6 max-w-2xl mx-auto leading-8 ${
            darkMode
              ? "text-gray-300"
              : "text-gray-600"
          }`}
        >
          Get the latest travel deals, luxury destinations,
          and exclusive tour packages directly in your inbox.
        </p>

        {/* Input */}
        <div
          className="
            mt-10
            flex
            flex-col
            md:flex-row
            gap-4
            justify-center
          "
        >
          <input
            type="email"
            placeholder="Enter your email"
            className={`
              px-6
              py-4
              rounded-full
              outline-none
              w-full
              md:w-[400px]
              ${
                darkMode
                  ? "bg-black border border-white/10 text-white"
                  : "bg-white"
              }
            `}
          />

          <button
            className={`
              px-8
              py-4
              rounded-full
              font-semibold
              transition
              ${
                darkMode
                  ? "bg-white text-black hover:bg-gray-300"
                  : "bg-black text-white hover:bg-gray-800"
              }
            `}
          >
            Subscribe
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default Newsletter;