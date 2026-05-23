"use client";

import CountUp from "react-countup";
import { motion } from "framer-motion";

const Stats = ({ darkMode }: any) => {
  const stats = [
    {
      id: 1,
      number: 500,
      text: "Happy Clients",
    },

    {
      id: 2,
      number: 120,
      text: "Destinations",
    },

    {
      id: 3,
      number: 250,
      text: "Luxury Tours",
    },

    {
      id: 4,
      number: 24,
      text: "Awards Won",
    },
  ];

  return (
    <section
      data-aos="fade-up"
      className={
        darkMode
          ? "py-20 px-6 md:px-16 bg-black text-white"
          : "py-20 px-6 md:px-16 bg-white text-black"
      }
    >
      <div
        className="
          max-w-7xl
          mx-auto
          grid
          grid-cols-2
          md:grid-cols-4
          gap-8
          text-center
        "
      >
        {stats.map((item) => (
          <motion.div
            whileHover={{ y: -8 }}
            key={item.id}
            className={`
              p-8
              rounded-3xl
              transition
              ${
                darkMode
                  ? "bg-white/5 border border-white/10"
                  : "bg-gray-100"
              }
            `}
          >
            <h1 className="text-4xl md:text-6xl font-bold">
              <CountUp
                end={item.number}
                duration={3}
              />
              +
            </h1>

            <p
              className={`mt-4 ${
                darkMode
                  ? "text-gray-300"
                  : "text-gray-600"
              }`}
            >
              {item.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stats;