import { PRODUCTS } from "@/data/products";

export default function StructuredData() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sultanayurwellness.vercel.app";

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: "Sultan Ayur Wellness",
    url: baseUrl,
    logo: `${baseUrl}/assets/images/logo.png`,
    image: `${baseUrl}/assets/images/banner-1.jpg`,
    telephone: "+91-9711681827",
    email: "suhanakhan3396@gmail.com",
    priceRange: "₹750 - ₹3490",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Excise Colony",
      addressLocality: "Bilaspur",
      addressRegion: "Himachal Pradesh",
      postalCode: "174001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 31.3408,
      longitude: 76.762,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:30",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "09:30",
        closes: "15:00",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Are Sultan Ayur Wellness products 100% natural and safe?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, all Sultan Ayur Wellness products are made from 100% natural and authentic Ayurvedic ingredients, free from harmful chemicals and side effects, and manufactured under GMP-certified and AYUSH-approved standards.",
        },
      },
      {
        "@type": "Question",
        name: "Is my order delivered discreetly?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, Sultan Ayur Wellness provides 100% Free Shipping and Secret Confidential Delivery across India in plain, unbranded outer packaging.",
        },
      },
      {
        "@type": "Question",
        name: "How can I order or enquire directly?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can enquire or order directly via WhatsApp at +91 97116 81827 from any product card or the Direct Enquiry form.",
        },
      },
    ],
  };

  const productListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Sultan Ayur Wellness Ayurvedic Products",
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.slice(0, 12).map((p, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: p.title,
        description: p.desc,
        image: `${baseUrl}${p.image}`,
        brand: {
          "@type": "Brand",
          name: "Sultan Ayur Wellness",
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: p.price,
          availability: "https://schema.org/InStock",
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productListSchema) }}
      />
    </>
  );
}

