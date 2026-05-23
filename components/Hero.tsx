"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = ({ darkMode }: any) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // PIN HERO SECTION
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        pin: true,
        pinSpacing: true,
      });

      // TITLE ANIMATION
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 100, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.5,
          ease: "power4.out",
        }
      );

      // TEXT ANIMATION
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          delay: 0.5,
          duration: 1,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="
        relative
        h-screen
        flex
        items-center
        justify-center
        overflow-hidden
      "
    >
      {/* Background Video */}
      <video
  autoPlay
  loop
  muted
  playsInline
  preload="auto"
  className="absolute top-0 left-0 w-full h-full object-cover"
>
  <source src="/videos/travel.mp4" type="video/mp4" />
</video>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6">
        <p className="uppercase tracking-[6px] text-sm">
          Explore The World
        </p>

        <h1
          ref={titleRef}
          className="
            mt-6
            text-5xl
            md:text-8xl
            font-bold
          "
        >
          Travel Beyond Limits
        </h1>

        <p
          ref={textRef}
          className="
            mt-6
            text-lg
            md:text-xl
            text-gray-200
            max-w-2xl
            mx-auto
          "
        >
          Experience cinematic journeys with luxury travel,
          breathtaking destinations, and unforgettable stories.
        </p>
      </div>
    </section>
  );
};

export default Hero;