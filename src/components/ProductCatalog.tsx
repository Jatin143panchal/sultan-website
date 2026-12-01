"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { PRODUCTS, Product, buildWhatsAppUrl, formatINR } from "@/data/products";
import BuyNowModal from "@/components/BuyNowModal";

const CATEGORIES = [
  "All",
  "Men's Vitality",
  "Women's Care",
  "Combos & Kits",
  "Diabetes & Heart",
  "Skin & Hair",
  "Immunity & Wellness",
];

export default function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState("featured");
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [qty, setQty] = useState(1);
  const [buyNowProduct, setBuyNowProduct] = useState<Product | null>(null);
  const [buyNowQty, setBuyNowQty] = useState(1);

  const gridRef = useRef<HTMLDivElement>(null);
  const modalCardRef = useRef<HTMLDivElement>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (sortMode === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortMode === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategory, searchQuery, sortMode]);

  useEffect(() => {
    if (!gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".product-card",
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.03, ease: "power2.out", clearProps: "transform" }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [filteredProducts]);

  useEffect(() => {
    if (modalProduct && modalCardRef.current) {
      gsap.fromTo(
        modalCardRef.current,
        { scale: 0.92, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" }
      );
    }
  }, [modalProduct]);

  const openModal = (product: Product) => {
    setModalProduct(product);
    setQty(1);
  };

  const openBuyNow = (product: Product, quantity = 1) => {
    setModalProduct(null);
    setBuyNowQty(quantity);
    setBuyNowProduct(product);
  };

  return (
    <section className="section" id="products">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Complete Ayurvedic Collection</span>
          <h2 className="section-title">Our Best-Selling Products</h2>
          <p className="section-desc">
            Browse all {PRODUCTS.length} authentic formulations. Click <strong>Enquire</strong> on any product to send a direct order or consultation message to +91 97116 81827.
          </p>
        </div>

        <div className="catalog-toolbar">
          <div className="catalog-search-row">
            <div className="search-box">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search capsules, oils, powders, herbs..."
              />
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
              <span className="products-count">
                Showing {filteredProducts.length} of {PRODUCTS.length} products
              </span>
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value)}
                className="sort-select"
                aria-label="Sort products"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="category-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`cat-pill${activeCategory === cat ? " active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat === "All" ? `All Products (${PRODUCTS.length})` : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="product-grid" ref={gridRef}>
          {filteredProducts.length === 0 ? (
            <div
              style={{
                gridColumn: "1 / -1",
                textAlign: "center",
                padding: "48px 20px",
                background: "#fff",
                borderRadius: "20px",
                border: "1px solid #ece3d3",
              }}
            >
              <h3 style={{ fontSize: "1.6rem", color: "#0b2b22", marginBottom: "8px" }}>
                No matching products found
              </h3>
              <p style={{ color: "#606e68", marginBottom: "16px" }}>
                Try clearing your search or selecting another category.
              </p>
              <button
                className="btn btn-outline-dark"
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
              >
                Show All Products
              </button>
            </div>
          ) : (
            filteredProducts.map((p) => {
              const hasDiscount = p.oldPrice !== null && p.oldPrice > p.price;
              const discountPct = hasDiscount
                ? Math.round((((p.oldPrice as number) - p.price) / (p.oldPrice as number)) * 100)
                : 0;
              const waMsg = `Hello Sultan Ayur Wellness, I want to enquire / order:\nProduct: ${p.title}\nPrice: ${formatINR(p.price)}\nPlease share details.`;

              return (
                <article className="product-card" key={p.id}>
                  <div className="product-img-wrap">
                    {hasDiscount && <span className="discount-badge">{discountPct}% OFF</span>}
                    <span className="category-tag">{p.category}</span>
                    <img src={p.image} alt={p.title} loading="lazy" />
                  </div>
                  <div className="product-body">
                    <h3 className="product-title">{p.title}</h3>
                    <p className="product-desc">{p.desc}</p>
                    <div className="product-price-row">
                      <span className="price-current">{formatINR(p.price)}</span>
                      {hasDiscount && <span className="price-old">{formatINR(p.oldPrice as number)}</span>}
                    </div>
                    <div className="product-actions">
                      <button
                        type="button"
                        className="btn-card-buy"
                        onClick={() => openBuyNow(p, 1)}
                      >
                        Buy Now
                      </button>
                      <a
                        href={buildWhatsAppUrl(waMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-card-wa"
                        title="Enquire on WhatsApp"
                        aria-label={`Enquire about ${p.title} on WhatsApp`}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.5.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.156.484.219.563.344.078.125.078.734-.172 1.438z" />
                        </svg>
                      </a>
                      <button type="button" className="btn-card-view" onClick={() => openModal(p)}>
                        Details
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>

      {/* Quick View Modal */}
      {modalProduct && (
        <div
          className="modal-backdrop open"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalProduct(null);
          }}
        >
          <div className="modal-card" ref={modalCardRef}>
            <button
              className="modal-close"
              onClick={() => setModalProduct(null)}
              aria-label="Close modal"
            >
              ×
            </button>
            <div className="modal-img">
              <img src={modalProduct.image} alt={modalProduct.title} />
            </div>
            <div className="modal-body">
              <span className="section-eyebrow" style={{ marginBottom: "6px" }}>
                {modalProduct.category}
              </span>
              <h3 style={{ fontSize: "1.85rem", color: "var(--emerald-900)", marginBottom: "10px" }}>
                {modalProduct.title}
              </h3>
              <p style={{ fontSize: "0.92rem", color: "var(--ink-500)", marginBottom: "16px" }}>
                {modalProduct.desc}
              </p>
              <div className="product-price-row">
                <span className="price-current">{formatINR(modalProduct.price)}</span>
                {modalProduct.oldPrice && modalProduct.oldPrice > modalProduct.price && (
                  <span className="price-old">{formatINR(modalProduct.oldPrice)}</span>
                )}
              </div>
              <div className="qty-row">
                <span style={{ fontSize: "0.86rem", fontWeight: 700, color: "var(--emerald-900)" }}>
                  Quantity:
                </span>
                <div className="qty-ctrl">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                    -
                  </button>
                  <span>{qty}</span>
                  <button type="button" onClick={() => setQty((q) => q + 1)}>
                    +
                  </button>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: "100%" }}
                  onClick={() => openBuyNow(modalProduct, qty)}
                >
                  Buy Now (UPI / QR) — {formatINR(modalProduct.price * qty)}
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Sultan Ayur Wellness,\nI want to order:\n• Product: ${modalProduct.title}\n• Quantity: ${qty}\n• Total Price: ${formatINR(modalProduct.price * qty)}\nPlease confirm availability & delivery.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                  style={{ width: "100%" }}
                >
                  Order / Enquire on WhatsApp →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <BuyNowModal
        product={buyNowProduct}
        initialQty={buyNowQty}
        onClose={() => setBuyNowProduct(null)}
      />
    </section>
  );
}

