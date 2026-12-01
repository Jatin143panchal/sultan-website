"use client";

import { useState } from "react";
import { buildWhatsAppUrl } from "@/data/products";

export default function MensWellness() {
  const [lang, setLang] = useState<"en" | "hi">("en");

  const consultUrl = buildWhatsAppUrl(
    "Hello, I would like a private consultation about Sultan Fire Capsule & Spray."
  );

  return (
    <section className="section section-alt" id="mens-wellness">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Men&apos;s Wellness &amp; Vitality Solutions</span>
          <h2 className="section-title">
            Best Natural Ayurvedic Formula for Men&apos;s Vitality &amp; Strength
          </h2>
          <p className="section-desc">
            At Sultan Ayur Wellness, we combine ancient Ayurvedic wisdom with modern formulation standards to restore energy, endurance, and confidence naturally.
          </p>
        </div>

        <div className="spotlight-grid">
          <div className="editorial-card gsap-reveal">
            <div className="lang-tabs">
              <button
                className={`lang-tab${lang === "en" ? " active" : ""}`}
                onClick={() => setLang("en")}
              >
                English
              </button>
              <button
                className={`lang-tab${lang === "hi" ? " active" : ""}`}
                onClick={() => setLang("hi")}
              >
                हिंदी
              </button>
            </div>

            {lang === "en" ? (
              <div>
                <h3>Sultan Ayur Wellness Men&apos;s Wellness Capsules</h3>
                <p>
                  Sultan Ayur Wellness Men&apos;s Wellness Capsules are an advanced Ayurvedic formulation designed to enhance men’s overall vitality, stamina, and confidence. Developed with time-tested herbs and natural extracts, they help maintain healthy energy levels, promote endurance, and restore inner strength for daily wellness.
                </p>
                <p>
                  The natural blend works synergistically to improve vigor, boost confidence, and support reproductive health. With regular use, these capsules help enhance energy, stamina, and performance — promoting a healthier, more active lifestyle without side effects.
                </p>
              </div>
            ) : (
              <div>
                <h3>प्राकृतिक आयुर्वेदिक ऊर्जा और सहनशक्ति फ़ॉर्मूला</h3>
                <p>
                  क्या आप ऊर्जा या सहनशक्ति में कमी महसूस कर रहे हैं? सुल्तान आयुर वेलनेस मेन्स वेलनेस कैप्सूल्स प्राकृतिक रूप से पुरुषों की ऊर्जा, सहनशक्ति और स्फूर्ति को बढ़ाने के लिए बनाए गए हैं। अश्वगंधा, शतावरी, सफ़ेद मूसली, शिलाजीत, गोक्षुरा और सालब मिश्री जैसी शक्तिशाली आयुर्वेदिक जड़ी-बूटियों से युक्त, यह हर्बल फ़ॉर्मूला ताकत बहाल करने, थकान कम करने और समग्र स्वास्थ्य को बढ़ावा देने में मदद करता है।
                </p>
                <p>
                  नियमित उपयोग से, ये कैप्सूल एक आत्मविश्वासी और सक्रिय जीवनशैली को बढ़ावा देते हैं — प्राकृतिक और सुरक्षित रूप से। शुद्धता, प्रामाणिकता और गुणवत्ता हमारी सर्वोच्च प्राथमिकताएँ हैं।
                </p>
              </div>
            )}

            <div className="concerns-grid">
              <div className="concern-box">
                <h4>शीघ्रपतन</h4>
                <p>मानसिक तनाव, शारीरिक कमजोरी या हार्मोन असंतुलन के कारण होने वाली समस्या में प्राकृतिक आयुर्वेदिक सहारा।</p>
              </div>
              <div className="concern-box">
                <h4>कम इच्छा या थकान</h4>
                <p>अश्वगंधा और गोक्षुर जैसी ऊर्जावान जड़ी-बूटियाँ प्राकृतिक रुचि और उत्साह को पुनर्जीवित करती हैं।</p>
              </div>
              <div className="concern-box">
                <h4>लिंग में तनाव</h4>
                <p>तनाव, कमजोरी या नींद की कमी से होने वाली कठोरता की समस्या में प्राकृतिक संतुलन और स्फूर्ति।</p>
              </div>
              <div className="concern-box">
                <h4>ब्लड सर्कुलेशन सपोर्ट</h4>
                <p>शिलाजीत, जायफल और लौंग तेल युक्त फ़ॉर्मूला जो रक्त संचार और सहनशक्ति को बेहतर बनाता है।</p>
              </div>
            </div>
          </div>

          <div className="editorial-card dark gsap-reveal">
            <h3>When to Choose Sultan Fire Capsule &amp; Spray</h3>
            <p>
              Enriched with pure Ayurvedic herbs like Ashwagandha, Safed Musli, Shilajit, Gokshura, Jaiphal, and Clove Oil, Sultan Fire Capsule &amp; Sultan Fire Spray support men facing:
            </p>
            <ul className="checklist">
              <li>
                <span className="check-dot">✓</span> Low vitality or reduced stamina due to lifestyle stress
              </li>
              <li>
                <span className="check-dot">✓</span> Decreased interest or energy in intimate wellness
              </li>
              <li>
                <span className="check-dot">✓</span> Weakness or fatigue affecting performance and confidence
              </li>
              <li>
                <span className="check-dot">✓</span> Hormonal imbalance and reduced physical endurance
              </li>
              <li>
                <span className="check-dot">✓</span> Temporary loss of control or early climax concerns
              </li>
              <li>
                <span className="check-dot">✓</span> Lack of focus or imbalance in mind–body connection
              </li>
            </ul>
            <a
              href={consultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
              style={{ width: "100%" }}
            >
              Private WhatsApp Consultation →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

