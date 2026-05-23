"use client";

import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";

import { motion } from "framer-motion";

const SocialSidebar = () => {
  const socials = [
    {
      id: 1,
      icon: <FaInstagram />,
      link: "#",
    },

    {
      id: 2,
      icon: <FaFacebookF />,
      link: "#",
    },

    {
      id: 3,
      icon: <FaYoutube />,
      link: "#",
    },

    {
      id: 4,
      icon: <FaTwitter />,
      link: "#",
    },
  ];

  return (
    <div
      className="
        fixed
        left-5
        top-1/2
        -translate-y-1/2
        z-50
        hidden
        lg:flex
        flex-col
        gap-4
      "
    >
      {socials.map((item) => (
        <motion.a
          whileHover={{
            scale: 1.2,
            rotate: 5,
          }}
          key={item.id}
          href={item.link}
          className="
            w-12
            h-12
            rounded-full
            bg-white/10
            backdrop-blur-md
            border
            border-white/10
            text-white
            flex
            items-center
            justify-center
            text-xl
          "
        >
          {item.icon}
        </motion.a>
      ))}
    </div>
  );
};

export default SocialSidebar;