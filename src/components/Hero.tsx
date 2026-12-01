"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const HERO_BANNERS = [
  {
    src: "/assets/images/banner-1.jpg",
    alt: "Sultan Fire Capsule - Pure Ayurvedic Vitality & Stamina",
  },
  {
    src: "/assets/images/banner-2.jpg",
    alt: "Sultan Fire Kit - Ayurvedic Power & Endurance",
  },
  {
    src: "/assets/images/banner-3.jpg",
    alt: "Thunder Man 30 Capsules - Natural Male Vitality Formula",
  },
  {
    src: "/assets/images/banner-4.jpg",
    alt: "Sultan Power Combo - Unleash Peak Passion & Stamina",
  },
];

export default function Hero() {
  const [slideIdx, setSlideIdx] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  // GSAP entrance for hero container & controls
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-carousel-wrap", {
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
      });
      gsap.from(".carousel-arrow, .carousel-dots", {
        y: 12,
        opacity: 0,
        duration: 0.6,
        delay: 0.25,
        stagger: 0.08,
        ease: "power2.out",
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  // GSAP smooth crossfade + Ken Burns zoom on active slide
  useEffect(() => {
    const activeEl = slideRefs.current[slideIdx];
    if (!activeEl) return;

    const img = activeEl.querySelector("img");
    gsap.killTweensOf(activeEl);
    if (img) gsap.killTweensOf(img);

    gsap.fromTo(
      activeEl,
      { opacity: 0, zIndex: 2 },
      { opacity: 1, duration: 0.9, ease: "power2.out" }
    );

    if (img) {
      gsap.fromTo(
        img,
        { scale: 1.07 },
        { scale: 1, duration: 4.8, ease: "power1.out" }
      );
    }

    slideRefs.current.forEach((el, idx) => {
      if (el && idx !== slideIdx) {
        gsap.set(el, { zIndex: 1 });
        gsap.to(el, { opacity: 0, duration: 0.9, ease: "power2.out" });
      }
    });
  }, [slideIdx]);

  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % HERO_BANNERS.length);

  return (
    <section className="hero-banner-section" id="home" ref={heroRef}>
      <div className="hero-carousel-wrap">
        {HERO_BANNERS.map((banner, i) => (
          <div
            key={banner.src}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            className={`hero-carousel-slide${i === slideIdx ? " active" : ""}`}
          >
            <img src={banner.src} alt={banner.alt} />
          </div>
        ))}

        <button
          type="button"
          className="carousel-arrow prev"
          onClick={prevSlide}
          aria-label="Previous banner"
        >
          ‹
        </button>
        <button
          type="button"
          className="carousel-arrow next"
          onClick={nextSlide}
          aria-label="Next banner"
        >
          ›
        </button>

        <div className="carousel-dots">
          {HERO_BANNERS.map((banner, i) => (
            <button
              key={banner.src}
              type="button"
              className={`slider-dot${i === slideIdx ? " active" : ""}`}
              onClick={() => setSlideIdx(i)}
              aria-label={`Banner ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
