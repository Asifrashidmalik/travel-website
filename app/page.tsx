"use client";

import { useEffect, useState } from "react";
import AOS from "aos";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Destinations from "@/components/Destinations";
import About from "@/components/About";
import Packages from "@/components/Packages";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";
import Stats from "@/components/Stats";
import Gallery from "@/components/Gallery";
import Newsletter from "@/components/Newsletter";
import SocialSidebar from "@/components/SocialSidebar";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import PageTransition from "@/components/PageTransition";
import TravelStory from "@/components/TravelStory";
// import TravelWorld from "@/components/TravelWorld";
export default function Home() {

  // AOS Animation
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  // Dark Mode
  const [darkMode, setDarkMode] = useState(true);

  // Loader
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  // Show Loader
  if (loading) {
    return <Loader />;
  }

  return (
    <main
      className={
        darkMode
          ? "bg-black text-white transition duration-500"
          : "bg-white text-black transition duration-500"
      }
    >
      <PageTransition />
      <SocialSidebar />
      <Cursor />
      <ScrollProgress />
      <BackToTop />
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Hero darkMode={darkMode} />

      <Destinations darkMode={darkMode} />
      <Stats darkMode={darkMode} />

      <About darkMode={darkMode} />

      <Packages darkMode={darkMode} />
      <TravelStory darkMode={darkMode} />
      <Gallery darkMode={darkMode} />
      <Testimonials darkMode={darkMode} />
      <Newsletter darkMode={darkMode} />
      {/* <TravelWorld /> */}

      <Footer darkMode={darkMode} />
    </main>
  );
}