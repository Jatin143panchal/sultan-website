"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "@/data/products";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waHeaderUrl = buildWhatsAppUrl(
    "Hello Sultan Ayur Wellness, I want to enquire about your products."
  );

  return (
    <>
      <div className="announcement-bar">
        100% Free Shipping &amp; Secret Confidential Delivery Across India • GMP &amp; AYUSH Certified •{" "}
        <a href={waHeaderUrl} target="_blank" rel="noopener noreferrer">
          Direct WhatsApp Order: +91 97116 81827
        </a>
      </div>

      <header className={`site-header${scrolled ? " scrolled" : ""}`} id="siteHeader">
        <div className="container header-inner">
          <a href="#home" className="brand">
            <img src="/assets/images/logo.png" alt="Sultan Ayur Wellness Logo" className="brand-logo" />
            <div className="brand-text">
              <span className="brand-name">Sultan Ayur Wellness</span>
              <span className="brand-tag">Pure Ayurvedic Care</span>
            </div>
          </a>

          <ul className={`nav-links${menuOpen ? " open" : ""}`} id="navLinks">
            {["#home", "#products", "#mens-wellness", "#about", "#faq", "#contact"].map((href, idx) => {
              const labels = ["Home", "Our Products", "Men's Vitality", "About Us", "FAQ", "Contact Us"];
              return (
                <li key={href}>
                  <a href={href} onClick={() => setMenuOpen(false)}>
                    {labels[idx]}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="header-actions">
            <a href={waHeaderUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.5.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.156.484.219.563.344.078.125.078.734-.172 1.438z" />
              </svg>
              <span>WhatsApp Order</span>
            </a>
            <button
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

