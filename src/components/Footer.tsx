import { buildWhatsAppUrl } from "@/data/products";

export default function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h4 className="footer-title">Sultan Ayur Wellness</h4>
              <p style={{ fontSize: "0.9rem", maxWidth: "340px" }}>
                Authentic Ayurvedic wellness formulations crafted with pure herbs for vitality, stamina, and holistic balance. 100% Free &amp; Secret Delivery across India.
              </p>
            </div>
            <div>
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-links">
                <li>
                  <a href="#home">Home</a>
                </li>
                <li>
                  <a href="#about">About Us</a>
                </li>
                <li>
                  <a href="#products">Products</a>
                </li>
                <li>
                  <a href="#contact">Contact Us</a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="footer-title">Direct Support</h4>
              <ul className="footer-links">
                <li>Excise Colony, Bilaspur, HP 174001</li>
                <li>
                  <a href="tel:+919711681827">+91-9711681827</a>
                </li>
                <li>
                  <a href="mailto:suhanakhan3396@gmail.com">suhanakhan3396@gmail.com</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            Copyrights © 2025 <a href="#home">Sultan Ayur Wellness</a> | All Rights Reserved. | Developed by Jatin
          </div>
        </div>
      </footer>

      <a
        href={buildWhatsAppUrl("Hello Sultan Ayur Wellness, I would like to enquire about your products.")}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa"
        aria-label="Chat on WhatsApp"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.5.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.156.484.219.563.344.078.125.078.734-.172 1.438z" />
        </svg>
        <span>WhatsApp Enquiry</span>
      </a>
    </>
  );
}

