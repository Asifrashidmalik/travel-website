"use client";

import { motion } from "framer-motion";

const places = [
  {
    id: 1,
    image: "/images/img1.jfif",
    title: "Maldives",
  },
  {
    id: 2,
    image: "/images/img2.jfif",
    title: "Switzerland",
  },
  {
    id: 3,
    image: "/images/img3.jfif",
    title: "Dubai",
  },
];

const Destinations = ({ darkMode }: any) => {
  return (
    <section
      id="tours"
      data-aos="fade-up"
      className={
        darkMode
          ? "py-20 px-6 md:px-16 bg-black text-white transition duration-500"
          : "py-20 px-6 md:px-16 bg-white text-black transition duration-500"
      }
    >
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold">
          Popular Destinations
        </h2>

        <p className="mt-4 text-gray-600">
          Explore our most loved travel places
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {places.map((place) => (
          <motion.div
            key={place.id}
            whileHover={{ y: -10 }}
            className="
              rounded-3xl
              overflow-hidden
              shadow-lg
              cursor-pointer
              group
              bg-white
            "
          >
            {/* FIXED IMAGE */}
            <div className="h-[400px] overflow-hidden">
              <img
                src={place.image}
                alt={place.title}
                className="
                  w-full
                  h-full
                  object-cover
                  group-hover:scale-110
                  transition
                  duration-500
                "
              />
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-bold">
                {place.title}
              </h3>

              <button
                className="
                  mt-4
                  px-5
                  py-2
                  bg-black
                  text-white
                  rounded-full
                  hover:bg-gray-800
                  transition
                "
              >
                Explore
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Destinations;