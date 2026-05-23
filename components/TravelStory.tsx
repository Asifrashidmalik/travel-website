"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const TravelStory = ({ darkMode }: any) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const cards = [
    { title: "Mountain Escape", img: "/images/g1.jfif" },
    { title: "Ocean Bliss", img: "/images/g2.jfif" },
    { title: "Desert Adventure", img: "/images/g3.jfif" },
    { title: "City Lights", img: "/images/g4.jfif" },
    { title: "Island Paradise", img: "/images/g5.jfif" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const totalScroll = trackRef.current!.scrollWidth;

      gsap.to(trackRef.current, {
        x: () => -(totalScroll - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => "+=" + totalScroll,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative
        w-full
        h-screen
        overflow-hidden
        bg-black
      "
    >
      {/* Title */}
      <div className="absolute top-10 left-6 md:left-10 z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-white">
          Travel Stories
        </h2>
        <p className="text-gray-300 mt-2">
          Scroll to explore journeys
        </p>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        className="
          flex
          h-full
          items-center
          gap-6
          pl-6 md:pl-10
          will-change-transform
        "
      >
        {cards.map((item, i) => (
          <div
            key={i}
            className="
              min-w-[70vw]
              md:min-w-[35vw]
              h-[60vh]
              rounded-3xl
              overflow-hidden
              relative
              flex-shrink-0
              shadow-xl
            "
          >
            <img
              src={item.img}
              alt={item.title}
              className="
                w-full
                h-full
                object-cover
              "
            />

            <div className="absolute inset-0 bg-black/40" />

            <h3 className="absolute bottom-6 left-6 text-2xl md:text-3xl text-white font-bold">
              {item.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TravelStory;