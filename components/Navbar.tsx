"use client";

import { useEffect, useState } from "react";

const Navbar = ({
  darkMode,
  setDarkMode,
}: any) => {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);

    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className={`
        fixed
        top-0
        left-0
        w-full
        z-50
        flex
        items-center
        justify-between
        px-6
        md:px-12
        py-5
        backdrop-blur-md
        transition-all
        duration-300
        ${
          scrolled
            ? "bg-black/80 shadow-lg"
            : "bg-black/20"
        }
      `}
    >
      {/* Logo */}
      <h1
        onClick={() => scrollToSection("#home")}
        className="text-2xl md:text-4xl font-bold text-white cursor-pointer"
      >
        Travel
      </h1>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 text-lg text-white">
        <li
          onClick={() => scrollToSection("#home")}
          className="cursor-pointer hover:text-gray-300 transition"
        >
          Home
        </li>

        <li
          onClick={() => scrollToSection("#tours")}
          className="cursor-pointer hover:text-gray-300 transition"
        >
          Tours
        </li>

        <li
          onClick={() => scrollToSection("#about")}
          className="cursor-pointer hover:text-gray-300 transition"
        >
          About
        </li>

        <li
          onClick={() => scrollToSection("#contact")}
          className="cursor-pointer hover:text-gray-300 transition"
        >
          Contact
        </li>
      </ul>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        {/* Dark Mode */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="
            px-4
            py-2
            rounded-full
            bg-white
            text-black
            font-semibold
            hover:bg-gray-300
            transition
          "
        >
          {darkMode ? "Light" : "Dark"}
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl text-white"
          onClick={() => setMenu(!menu)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`
          absolute
          top-full
          left-0
          w-full
          bg-black/90
          backdrop-blur-lg
          transition-all
          duration-300
          overflow-hidden
          ${
            menu ? "max-h-96 py-6" : "max-h-0"
          }
        `}
      >
        <ul className="flex flex-col items-center gap-6 text-lg text-white">

          <li
            onClick={() => {
              setMenu(false);
              scrollToSection("#home");
            }}
            className="cursor-pointer"
          >
            Home
          </li>

          <li
            onClick={() => {
              setMenu(false);
              scrollToSection("#tours");
            }}
            className="cursor-pointer"
          >
            Tours
          </li>

          <li
            onClick={() => {
              setMenu(false);
              scrollToSection("#about");
            }}
            className="cursor-pointer"
          >
            About
          </li>

          <li
            onClick={() => {
              setMenu(false);
              scrollToSection("#contact");
            }}
            className="cursor-pointer"
          >
            Contact
          </li>

        </ul>
      </div>
    </nav>
  );
};

export default Navbar;