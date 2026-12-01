"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  Product,
  UPI_ID,
  UPI_MERCHANT_NAME,
  UPI_QR_IMAGE,
  buildUpiUrl,
  buildWhatsAppUrl,
  formatINR,
} from "@/data/products";

interface BuyNowModalProps {
  product: Product | null;
  initialQty?: number;
  onClose: () => void;
}

export default function BuyNowModal({
  product,
  initialQty = 1,
  onClose,
}: BuyNowModalProps) {
  const [step, setStep] = useState<"payment" | "details">("payment");
  const [qty, setQty] = useState(initialQty);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [utr, setUtr] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (product) {
      setStep("payment");
      setQty(initialQty);
      setUtr("");
      setCopied(false);
    }
  }, [product, initialQty]);

  if (!product) return null;

  const total = product.price * qty;

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in non-HTTPS contexts
    }
  };

  const handleDetailsSubmit = (e: FormEvent) => {
    e.preventDefault();

    const orderMessage = [
      "*New Paid Order — Sultan Ayur Wellness*",
      `• Product: ${product.title}`,
      `• Quantity: ${qty}`,
      `• Total Amount: ${formatINR(total)}`,
      `• Payment Method: UPI / QR (${UPI_ID})`,
      utr.trim() ? `• UTR / Ref No: ${utr.trim()}` : null,
      "",
      "*Client Details:*",
      `• Name: ${name.trim()}`,
      `• Mobile: ${phone.trim()}`,
      `• Email: ${email.trim()}`,
      `• Address: ${address.trim()}`,
      "",
      "Please verify payment and dispatch my order.",
    ]
      .filter((line) => line !== null)
      .join("\n");

    window.open(buildWhatsAppUrl(orderMessage), "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div
      className="modal-backdrop open"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="checkout-modal-card">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close checkout modal"
        >
          ×
        </button>

        {/* Step indicator & Order Summary */}
        <div className="checkout-header">
          <div className="checkout-steps">
            <span className={`checkout-step${step === "payment" ? " active" : " done"}`}>
              1. UPI / QR Payment
            </span>
            <span className="checkout-step-sep">→</span>
            <span className={`checkout-step${step === "details" ? " active" : ""}`}>
              2. Client Details
            </span>
          </div>

          <div className="checkout-summary">
            <img src={product.image} alt={product.title} className="checkout-thumb" />
            <div className="checkout-summary-info">
              <h4>{product.title}</h4>
              <div className="checkout-summary-meta">
                <span>{formatINR(product.price)} each</span>
                <div className="qty-ctrl checkout-qty">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                    -
                  </button>
                  <span>{qty}</span>
                  <button type="button" onClick={() => setQty((q) => q + 1)}>
                    +
                  </button>
                </div>
              </div>
            </div>
            <div className="checkout-total">
              <small>Total</small>
              <strong>{formatINR(total)}</strong>
            </div>
          </div>
        </div>

        {step === "payment" ? (
          <div className="checkout-body checkout-payment">
            <div className="upi-card">
              <div className="upi-merchant">{UPI_MERCHANT_NAME}</div>
              <div className="upi-bank">Kotak Mahindra Bank • Scan &amp; Pay {formatINR(total)}</div>

              <div className="upi-qr-wrap">
                <img src={UPI_QR_IMAGE} alt={`UPI QR Code for ${UPI_MERCHANT_NAME}`} />
              </div>

              <div className="upi-id-row">
                <span>
                  UPI ID: <strong>{UPI_ID}</strong>
                </span>
                <button type="button" className="upi-copy-btn" onClick={handleCopyUpi}>
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              </div>

              <a
                href={buildUpiUrl(total, `${product.title} x${qty}`)}
                className="btn btn-primary"
                style={{ width: "100%", marginTop: "10px", padding: "12px" }}
              >
                Pay {formatINR(total)} via UPI App →
              </a>
            </div>

            <div className="form-group" style={{ marginTop: "12px" }}>
              <label htmlFor="bnUtr">UTR / Transaction Reference (Optional)</label>
              <input
                id="bnUtr"
                type="text"
                value={utr}
                onChange={(e) => setUtr(e.target.value)}
                placeholder="Enter 12-digit UTR number after payment"
              />
            </div>

            <button
              type="button"
              className="btn btn-whatsapp"
              style={{ width: "100%", marginTop: "14px", padding: "14px" }}
              onClick={() => setStep("details")}
            >
              I Have Paid — Enter Delivery Details →
            </button>
          </div>
        ) : (
          <form onSubmit={handleDetailsSubmit} className="checkout-body">
            <p className="checkout-note">
              Enter your delivery details below — clicking submit sends your order, payment info &amp; details directly to our WhatsApp.
            </p>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="bnName">Full Name *</label>
                <input
                  id="bnName"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="bnPhone">Mobile / WhatsApp Number *</label>
                <input
                  id="bnPhone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <div className="form-group full">
                <label htmlFor="bnEmail">Email Address *</label>
                <input
                  id="bnEmail"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>

              <div className="form-group full">
                <label htmlFor="bnAddress">Full Delivery Address (with Pincode) *</label>
                <textarea
                  id="bnAddress"
                  rows={3}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Flat No, Street, Landmark, City, State, Pincode"
                />
              </div>
            </div>

            <div className="checkout-payment-actions">
              <button
                type="button"
                className="btn btn-outline-dark"
                onClick={() => setStep("payment")}
              >
                ← Back to QR / UPI
              </button>
              <button type="submit" className="btn btn-whatsapp">
                Send Details &amp; Order on WhatsApp ✓
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
