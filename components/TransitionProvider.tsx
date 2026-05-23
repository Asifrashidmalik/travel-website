"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const TransitionProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // initial state
    gsap.set(overlayRef.current, {
      scaleY: 0,
      transformOrigin: "bottom",
    });

    const handleClick = (e: any) => {
      const link = e.target.closest("a");

      if (!link) return;

      e.preventDefault();

      gsap.to(overlayRef.current, {
        scaleY: 1,
        duration: 0.5,
        ease: "power4.inOut",
        onComplete: () => {
          gsap.to(overlayRef.current, {
            scaleY: 0,
            duration: 0.5,
            ease: "power4.inOut",
          });
        },
      });
    };

    document.addEventListener("click", handleClick);

    return () =>
      document.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      {children}

      {/* Overlay */}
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
    </>
  );
};

export default TransitionProvider;