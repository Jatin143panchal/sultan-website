"use client";

import { FormEvent, useState } from "react";
import { PRODUCTS, buildWhatsAppUrl, formatINR } from "@/data/products";

export default function DirectEnquiry() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [product, setProduct] = useState("General Ayurvedic Consultation");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const waText = [
      "*New Direct Enquiry — Sultan Ayur Wellness*",
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      city.trim() ? `• City: ${city.trim()}` : null,
      `• Product: ${product}`,
      message.trim() ? `• Message: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(waText), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="section section-alt" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Private &amp; Confidential Support</span>
          <h2 className="section-title">Direct Consultation &amp; Enquiry</h2>
          <p className="section-desc">
            Connect directly with our Ayurvedic wellness specialists on WhatsApp for personalized product guidance and discreet pan-India delivery.
          </p>
        </div>

        <div className="enquiry-grid">
          <div className="contact-panel gsap-reveal">
            <span className="contact-badge">✦ 100% Confidential Care</span>
            <h3>Contact Sultan Ayur Wellness</h3>
            <p className="contact-lead">
              Reach out directly for confidential Ayurvedic consultation, bulk orders, or order tracking.
            </p>

            <ul className="contact-info-list">
              <li>
                <span className="contact-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <strong>Address</strong>
                  Excise Colony, Bilaspur, Himachal Pradesh 174001
                </div>
              </li>
              <li>
                <span className="contact-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div>
                  <strong>Phone &amp; WhatsApp</strong>
                  <a href="tel:+919711681827">+91-9711681827</a>
                </div>
              </li>
              <li>
                <span className="contact-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <div>
                  <strong>Email</strong>
                  <a href="mailto:suhanakhan3396@gmail.com">suhanakhan3396@gmail.com</a>
                </div>
              </li>
              <li>
                <span className="contact-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </span>
                <div>
                  <strong>Timings</strong>
                  Monday–Saturday: 9:30 AM – 8:00 PM
                  <br />
                  Sunday: 9:30 AM – 3:00 PM
                </div>
              </li>
            </ul>

            <a
              href={buildWhatsAppUrl("Hello Sultan Ayur Wellness, I need help choosing a product.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ width: "100%", marginTop: "auto" }}
            >
              Chat Directly on WhatsApp (+91 97116 81827)
            </a>
          </div>

          <div className="enquiry-form-card gsap-reveal">
            <h3>Send Direct Enquiry</h3>
            <p className="enquiry-form-sub">
              Fill your details below — clicking submit sends your enquiry directly to our WhatsApp (+91 97116 81827).
            </p>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="eqName">Your Name *</label>
                  <input
                    type="text"
                    id="eqName"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="eqPhone">Mobile / WhatsApp Number *</label>
                  <input
                    type="tel"
                    id="eqPhone"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="eqCity">City / State</label>
                  <input
                    type="text"
                    id="eqCity"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Delhi, Mumbai, Bilaspur"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="eqProduct">Select Product</label>
                  <select
                    id="eqProduct"
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                  >
                    <option value="General Ayurvedic Consultation">
                      General Ayurvedic Consultation
                    </option>
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={`${p.title} (${formatINR(p.price)})`}>
                        {p.title} — {formatINR(p.price)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group full">
                  <label htmlFor="eqMessage">Your Query / Address (Optional)</label>
                  <textarea
                    id="eqMessage"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us your wellness goal or delivery pincode..."
                  />
                </div>
                <div className="form-group full">
                  <button
                    type="submit"
                    className="btn btn-whatsapp"
                    style={{ width: "100%", padding: "15px", fontSize: "0.96rem" }}
                  >
                    Send Direct Enquiry on WhatsApp →
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
