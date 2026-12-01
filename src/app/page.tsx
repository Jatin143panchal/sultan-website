"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustSection from "@/components/TrustSection";
import ProductCatalog from "@/components/ProductCatalog";
import MensWellness from "@/components/MensWellness";
import AboutTestimonialsFaq from "@/components/AboutTestimonialsFaq";
import DirectEnquiry from "@/components/DirectEnquiry";
import Footer from "@/components/Footer";

export default function HomePage() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Section header text reveal animations
      document.querySelectorAll(".section-header").forEach((header) => {
        const eyebrow = header.querySelector(".section-eyebrow");
        const title = header.querySelector(".section-title");
        const desc = header.querySelector(".section-desc");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: header,
            start: "top 86%",
            once: true,
          },
        });

        if (eyebrow) {
          tl.from(eyebrow, {
            y: 16,
            opacity: 0,
            duration: 0.45,
            ease: "power2.out",
          });
        }
        if (title) {
          tl.from(
            title,
            {
              y: 32,
              opacity: 0,
              duration: 0.65,
              ease: "power3.out",
            },
            "-=0.25"
          );
        }
        if (desc) {
          tl.from(
            desc,
            {
              y: 18,
              opacity: 0,
              duration: 0.55,
              ease: "power2.out",
            },
            "-=0.35"
          );
        }
      });

      // Cards & editorial blocks reveal
      document.querySelectorAll(".gsap-reveal").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
          y: 32,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        });
      });

      // Concern boxes stagger
      if (document.querySelector(".concerns-grid")) {
        gsap.from(".concern-box", {
          scrollTrigger: { trigger: ".concerns-grid", start: "top 86%", once: true },
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: "power2.out",
        });
      }

      // FAQ items stagger
      if (document.querySelector(".faq-list")) {
        gsap.from(".faq-item", {
          scrollTrigger: { trigger: ".faq-list", start: "top 86%", once: true },
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <main>
      <Header />
      <Hero />
      <TrustSection />
      <ProductCatalog />
      <MensWellness />
      <AboutTestimonialsFaq />
      <DirectEnquiry />
      <Footer />
    </main>
  );
}
