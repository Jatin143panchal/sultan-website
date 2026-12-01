"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".gsap-trust", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%", once: true },
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power2.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="trust-section" ref={sectionRef}>
      <div className="container">
        <div className="trust-grid">
          <div className="trust-card gsap-trust">
            <div className="trust-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </div>
            <div>
              <h3>100% Free Shipping &amp; Secret Delivery</h3>
              <p>Sultan Ayur Wellness ensures safe, confidential, and free delivery across India in discreet packaging.</p>
            </div>
          </div>

          <div className="trust-card gsap-trust">
            <div className="trust-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <div>
              <h3>10,000+ Happy &amp; Satisfied Customers</h3>
              <p>Trusted by men and women nationwide for genuine, result-oriented Ayurvedic wellness products.</p>
            </div>
          </div>

          <div className="trust-card gsap-trust">
            <div className="trust-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <div>
              <h3>Pure &amp; Natural Ayurvedic Products</h3>
              <p>Crafted from authentic herbal ingredients with zero harmful chemicals and zero side effects.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="cert-strip">
        <img
          src="/assets/images/certifications.png"
          alt="FDA Approved, ISO 9001:2015 Certified, Ministry of AYUSH, GMP Certified"
        />
      </div>
    </section>
  );
}

