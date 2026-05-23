"use client";

import { motion } from "framer-motion";

const Loader = () => {
  return (
    <div
      className="
        fixed
        inset-0
        bg-black
        flex
        items-center
        justify-center
        z-[999]
      "
    >
      <div className="text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="
            text-5xl
            md:text-7xl
            font-bold
            text-white
          "
        >
          Travel
        </motion.h1>

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
            mt-10
            w-16
            h-16
            border-4
            border-white/20
            border-t-white
            rounded-full
            mx-auto
          "
        />
      </div>
    </div>
  );
};

export default Loader;