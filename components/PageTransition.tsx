"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const PageTransition = () => {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // initial hide
    gsap.set(overlayRef.current, {
      scaleY: 0,
      transformOrigin: "top",
    });

    // global click trigger (nav links)
    const handleClick = (e: any) => {
      const target = e.target.closest("a");

      if (!target) return;

      gsap.to(overlayRef.current, {
        scaleY: 1,
        duration: 0.4,
        ease: "power4.inOut",
        onComplete: () => {
          gsap.to(overlayRef.current, {
            scaleY: 0,
            duration: 0.4,
            ease: "power4.inOut",
            delay: 0.2,
          });
        },
      });
    };

    document.addEventListener("click", handleClick);

    return () =>
      document.removeEventListener("click", handleClick);
  }, []);

  return (
    <div
      ref={overlayRef}
      className="
        fixed
        top-0
        left-0
        w-full
        h-full
        bg-black
        z-[99999]
        pointer-events-none
      "
    />
  );
};

export default PageTransition;