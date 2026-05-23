"use client";

import { motion } from "framer-motion";

const packages = [
  {
    id: 1,
    title: "Basic Tour",
    price: "$499",
    features: [
      "3 Days Trip",
      "Hotel Included",
      "Free Breakfast",
      "City Tour",
    ],
  },

  {
    id: 2,
    title: "Premium Tour",
    price: "$999",
    features: [
      "7 Days Trip",
      "Luxury Hotel",
      "All Meals Included",
      "Private Guide",
    ],
  },

  {
    id: 3,
    title: "Luxury Tour",
    price: "$1499",
    features: [
      "10 Days Trip",
      "5 Star Hotel",
      "Flight Included",
      "VIP Experience",
    ],
  },
];

const Packages = ({ darkMode }: any) => {
  return (
    <section data-aos="zoom-in"
      className={
        darkMode
          ? "py-20 px-6 md:px-16 bg-gray-900 text-white transition duration-500"
          : "py-20 px-6 md:px-16 bg-gray-100 text-black transition duration-500"
      }
    >
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold">
          Tour Packages
        </h2>

        <p
          className={`mt-4 ${
            darkMode
              ? "text-gray-300"
              : "text-gray-600"
          }`}
        >
          Choose your perfect travel package
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {packages.map((item) => (
          <motion.div
            whileHover={{
              y: -10,
              scale: 1.03,
            }}
            key={item.id}
            className={`
              rounded-3xl
              p-8
              shadow-lg
              hover:shadow-2xl
              transition
              ${
                darkMode
                  ? "bg-black border border-white/10"
                  : "bg-white"
              }
            `}
          >
            <h3 className="text-3xl font-bold">
              {item.title}
            </h3>

            <h1 className="text-5xl font-bold mt-6">
              {item.price}
            </h1>

            <ul
              className={`mt-8 space-y-4 ${
                darkMode
                  ? "text-gray-300"
                  : "text-gray-600"
              }`}
            >
              {item.features.map((feature, index) => (
                <li key={index}>
                  ✓ {feature}
                </li>
              ))}
            </ul>

            <button
              className={`
                mt-10
                w-full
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
              Book Now
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Packages;