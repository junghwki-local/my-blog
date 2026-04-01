"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 페이지 진입 — 전체 페이드인
      gsap.fromTo(
        wrapperRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );

      // 스크롤 시 각 article 등장
      gsap.utils.toArray<HTMLElement>("article").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // h1 글자 하나씩 등장
      const h1 = document.querySelector("h1");
      if (h1 && !h1.dataset.animated) {
        h1.dataset.animated = "true";
        const text = h1.innerText;
        h1.innerHTML = text
          .split("")
          .map((char) =>
            char === " "
              ? " "
              : `<span class="inline-block">${char}</span>`
          )
          .join("");
        gsap.fromTo(
          h1.querySelectorAll("span"),
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power3.out",
            stagger: 0.03,
            delay: 0.3,
          }
        );
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef}>
      {children}
    </div>
  );
}
