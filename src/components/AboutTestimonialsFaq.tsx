"use client";

import { useState } from "react";

const TESTIMONIALS = [
  {
    name: "Rohit Sharma",
    city: "Delhi, India",
    quote:
      "I was skeptical at first, but after using Sultan Ayur Wellness capsules for a month, I genuinely feel more energetic and confident. Great natural product — no side effects at all.",
  },
  {
    name: "Amit Verma",
    city: "Mumbai, India",
    quote:
      "Sultan Ayur Wellness products are truly effective. I tried their vitality capsule and felt improved stamina within 2 weeks. Totally worth it — highly recommended!",
  },
  {
    name: "Vikas Mehra",
    city: "Lucknow, India",
    quote:
      "One of the best Ayurvedic brands I’ve come across. The packaging, quality, and customer support are excellent. Felt natural improvement in daily energy levels.",
  },
  {
    name: "Sandeep Kumar",
    city: "Jaipur, India",
    quote:
      "After trying so many supplements, finally found something that actually works. Sultan Ayur Wellness is genuine and the results are visible. Feel more active and confident now.",
  },
  {
    name: "Rahul Chauhan",
    city: "Bangalore, India",
    quote:
      "I started using Sultan Ayur Wellness’s herbal spray and capsule combo. Within a few weeks, I noticed great improvement in energy and focus. 100% satisfied with the product quality.",
  },
];

const FAQS = [
  {
    q: "Are Sultan Ayur Wellness products 100% natural and safe?",
    a: "Yes, all Sultan Ayur Wellness products are made from 100% natural and authentic Ayurvedic ingredients, free from harmful chemicals and side effects, and manufactured under GMP-certified & AYUSH-approved standards.",
  },
  {
    q: "Is my order delivered discreetly / secretly?",
    a: "Yes! We provide 100% Free Shipping and Secret Confidential Delivery across India. Your parcel arrives in plain, unbranded outer packaging with no product details visible.",
  },
  {
    q: "How can I order or enquire directly?",
    a: 'Simply click "Enquire" on any product card or fill out the Direct Enquiry form below. Your message goes directly to our official WhatsApp (+91 97116 81827) for fast order confirmation and guidance.',
  },
  {
    q: "Who is Sultan Ayur Wellness?",
    a: "At Sultan Ayur Wellness, we craft each formulation using a unique blend of authentic Ayurvedic herbs and time-tested techniques to naturally enhance vitality, stamina, and overall well-being.",
  },
];

export default function AboutTestimonialsFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* About Us */}
      <section className="section" id="about">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Know More About Us</span>
            <h2 className="section-title">
              Experience the Power of Ayurveda with Sultan Ayur Wellness
            </h2>
            <p className="section-desc">
              India’s trusted name in Ayurvedic healthcare — combining ancient wisdom with GMP-certified manufacturing standards for safe, effective, and long-lasting results.
            </p>
          </div>
          <div className="trust-grid">
            <div className="trust-card gsap-reveal">
              <div className="trust-icon">🌿</div>
              <div>
                <h3>Potent Natural Herbs</h3>
                <p>
                  Formulated with Ashwagandha, Shilajit, Safed Musli, Shatavari, Gokshura, and Salab Mishri sourced for maximum potency.
                </p>
              </div>
            </div>
            <div className="trust-card gsap-reveal">
              <div className="trust-icon">🔬</div>
              <div>
                <h3>Strict Quality Control</h3>
                <p>
                  Every batch follows GMP-certified &amp; AYUSH-approved standards to guarantee consistent purity and zero side effects.
                </p>
              </div>
            </div>
            <div className="trust-card gsap-reveal">
              <div className="trust-icon">📦</div>
              <div>
                <h3>Discreet Pan-India Delivery</h3>
                <p>
                  Your privacy is respected. All orders ship free across India in plain, confidential packaging.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-alt" id="testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Verified Experiences</span>
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-desc">
              Real experiences from customers across India who trusted Sultan Ayur Wellness.
            </p>
          </div>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <div className="testimonial-card gsap-reveal" key={t.name}>
                <div>
                  <div className="stars">★★★★★</div>
                  <p className="testimonial-quote">“{t.quote}”</p>
                </div>
                <div className="testimonial-author">
                  <strong>{t.name}</strong>
                  <span>{t.city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Got Questions?</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className={`faq-item${isOpen ? " open" : ""}`} key={item.q}>
                  <button
                    className="faq-question"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    {item.q}
                    <span className="faq-icon">+</span>
                  </button>
                  <div className="faq-answer">{item.a}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

