"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    id: 1,
    image: "/images/g1.jfif",
    name: "Sarah Johnson",
    review:
      "Amazing experience! Everything was perfectly organized and the destinations were breathtaking.",
  },
  {
    id: 2,
    image: "/images/g2.jfif",
    name: "Michael Lee",
    review:
      "One of the best travel services I have ever used. Highly recommended for luxury trips.",
  },
  {
    id: 3,
    image: "/images/g3.jfif",
    name: "Emma Watson",
    review:
      "Professional team, beautiful hotels, and unforgettable memories. Loved every moment!",
  },
];

const Testimonials = ({ darkMode }: any) => {
  return (
    <section
      data-aos="fade-up"
      className="py-20 px-6 md:px-16 bg-black text-white"
    >
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold">
          What Our Clients Say
        </h2>

        <p className="mt-4 text-gray-400">
          Trusted by travelers worldwide
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ y: -10 }}
            className="
              bg-white/10
              backdrop-blur-lg
              border
              border-white/10
              rounded-3xl
              p-8
            "
          >
            <div className="flex items-center gap-4">
              
              {/* FIXED IMAGE */}
              <img
                src={item.image}
                alt={item.name}
                className="
                  w-16
                  h-16
                  rounded-full
                  object-cover
                "
              />

              <div>
                <h3 className="text-xl font-semibold">
                  {item.name}
                </h3>

                <p className="text-gray-400 text-sm">
                  Traveler
                </p>
              </div>
            </div>

            <p className="mt-6 text-gray-300 leading-7">
              "{item.review}"
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;