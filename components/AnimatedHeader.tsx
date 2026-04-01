"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function AnimatedHeader() {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", delay: 0.1 }
    );
  }, []);

  return <div ref={headerRef} className="contents" />;
}
