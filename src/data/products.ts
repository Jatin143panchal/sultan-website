export interface Product {
  id: number;
  title: string;
  desc: string;
  price: number;
  oldPrice: number | null;
  image: string;
  sourceLink: string;
  category: string;
}

export const WHATSAPP_NUMBER = "919711681827";
export const UPI_ID = "sultan.limited09@kotak";
export const UPI_MERCHANT_NAME = "SULTAN WELLNESS PRIVATE LIMITED";
export const UPI_QR_IMAGE = "/assets/images/upi-qr.jpg";

export function formatINR(amount: number): string {
  return "₹" + Number(amount).toLocaleString("en-IN");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;
}

export function buildUpiUrl(amount: number, note: string): string {
  const params = new URLSearchParams({
    pa: UPI_ID,
    pn: UPI_MERCHANT_NAME,
    am: String(amount),
    cu: "INR",
    tn: note,
  });
  return `upi://pay?${params.toString()}`;
}

export const PRODUCTS: Product[] = [
  {
    "id": 1,
    "title": "Female Care Range",
    "desc": "Monthly + Gastro + Leuco Care Powder | PCOD/PCOS | White Discharge | Irregular Periods | GMP Certified Ayurvedic",
    "price": 1799,
    "oldPrice": null,
    "image": "/assets/images/d0b78c97-fea7-414a-8369-b6c0dce1ae5d.jpg",
    "sourceLink": "https://lifetimeayur.in/female-care-range.php",
    "category": "Women's Care"
  },
  {
    "id": 2,
    "title": "Urja Gold Testosterone Booster",
    "desc": "Jeevan Shree Urja Gold | Assists Muscle Growth | Optimizes Male Performance | Enhances Energy, Focus & Strength",
    "price": 2490,
    "oldPrice": null,
    "image": "/assets/images/e8ae24d4-c491-4b77-a039-9cf242bc72a6.jpg",
    "sourceLink": "https://lifetimeayur.in/urja-gold-testosterone.php",
    "category": "Men's Vitality"
  },
  {
    "id": 3,
    "title": "Breast Beauty Shape Roll On Oil",
    "desc": "For Fuller, Natural Volume & Shape | Herbal Formulation | Blood Circulation | Stress Reduction | 30ml | For Women Only",
    "price": 999,
    "oldPrice": null,
    "image": "/assets/images/eba8df47-4b1a-4b33-92cb-03dad59c9760.jpg",
    "sourceLink": "https://lifetimeayur.in/breast-beauty-shape-oil.php",
    "category": "Women's Care"
  },
  {
    "id": 4,
    "title": "Viron Forte Extra Time Kit",
    "desc": "Capsules + Oil + Dilco Shahi Prash Avleh | GMP Certified | AYUSH Approved | 100% Ayurvedic | No Side Effects",
    "price": 2999,
    "oldPrice": null,
    "image": "/assets/images/f4479aa0-7f0d-4dc0-9292-9a3190bf0465.jpg",
    "sourceLink": "https://lifetimeayur.in/viron-forte-kit.php",
    "category": "Combos & Kits"
  },
  {
    "id": 5,
    "title": "Heavy Sex Performance Enhancer",
    "desc": "Performance Enhancer for Men | 40 Days | Capsules + Spray + Powder | Increase Stamina | Boost Strength | Natural & Safe",
    "price": 2499,
    "oldPrice": null,
    "image": "/assets/images/ffcad243-a4de-4df8-9fef-37e23608c7c8.jpg",
    "sourceLink": "https://lifetimeayur.in/heavy-sex-performance.php",
    "category": "Men's Vitality"
  },
  {
    "id": 6,
    "title": "Dilco Diaba Powder",
    "desc": "Ayurvedic Medicine to Control Blood Glucose | 100% Ayurvedic | No Side Effects | Helps Manage Diabetes Naturally",
    "price": 3490,
    "oldPrice": null,
    "image": "/assets/images/38f9b51d-1f0e-4f0c-9f27-b7137b3fc3f1.jpg",
    "sourceLink": "https://lifetimeayur.in/dilco-diaba-powder.php",
    "category": "Diabetes & Heart"
  },
  {
    "id": 7,
    "title": "Nonstop Power Capsules",
    "desc": "Best for Stamina & Power | Increase Energy for Men | Extra 40+ Timing | 30 Ayurvedic Capsules",
    "price": 2490,
    "oldPrice": 3000,
    "image": "/assets/images/095bd12e-32f9-450a-8d4f-b5333506bf0d.jpg",
    "sourceLink": "https://lifetimeayur.in/nonstop-power-capsules.php",
    "category": "Men's Vitality"
  },
  {
    "id": 8,
    "title": "Psoriasis Care Capsules",
    "desc": "Jeevan Shree Psoriasis Care Capsules | Reduces Redness, Itching, Pain & Scaling | Anti-Inflammatory | 30 Capsules",
    "price": 1299,
    "oldPrice": null,
    "image": "/assets/images/0116c75f-9d89-46c6-b5ba-bc1264681442.jpg",
    "sourceLink": "https://lifetimeayur.in/psoriasis-care-capsules.php",
    "category": "Skin & Hair"
  },
  {
    "id": 9,
    "title": "B.P. Care Capsule",
    "desc": "Jeevan Shree B.P. Care Capsule | Ayurvedic Blood Pressure Control | Manages Hypertension Naturally | Healthy Heart Support",
    "price": 750,
    "oldPrice": null,
    "image": "/assets/images/216ffc5f-afbe-416b-bf59-43209404da34.jpg",
    "sourceLink": "https://lifetimeayur.in/bp-care-capsule.php",
    "category": "Diabetes & Heart"
  },
  {
    "id": 10,
    "title": "Male Fertility Power Capsules",
    "desc": "Jeevan Shree Male Fertility Power Capsules | Increases Sperm Count | Boosts Strength & Stamina | 30 Capsules",
    "price": 2490,
    "oldPrice": 3000,
    "image": "/assets/images/43753c52-76b2-4a0a-ac4f-2a7740dc6bc8.jpg",
    "sourceLink": "https://lifetimeayur.in/male-fertility-capsules.php",
    "category": "Men's Vitality"
  },
  {
    "id": 11,
    "title": "Psoriasis Care Oil",
    "desc": "Jeevan Shree Psoriasis Care Oil | Ayurvedic Topical Oil | Reduces Redness, Itching & Scaling | Anti-Inflammatory | 30ml",
    "price": 2490,
    "oldPrice": null,
    "image": "/assets/images/a4cedad2-e867-45f9-81bd-23765d44ef2c.jpg",
    "sourceLink": "https://lifetimeayur.in/psoriasis-care-oil.php",
    "category": "Skin & Hair"
  },
  {
    "id": 12,
    "title": "Asthi Sudhar Oil & Tablets Combo",
    "desc": "Joint Pain Relief Combo Pack | Ayurvedic Oil & Tablets for Body Pain | GMP Certified | दर्द हटाये जीवन में गति लाये",
    "price": 2999,
    "oldPrice": null,
    "image": "/assets/images/ac9225fb-5380-4702-b629-f068c45e2ec8.jpg",
    "sourceLink": "https://lifetimeayur.in/asthi-sudhar-combo.php",
    "category": "Combos & Kits"
  },
  {
    "id": 13,
    "title": "Mass Gainer Powder",
    "desc": "Jeevan Shree Mass Gainer Powder | Ayurvedic with Ashwagandha | Improve Performance | Increase Strength | Energy Booster",
    "price": 1499,
    "oldPrice": null,
    "image": "/assets/images/b13f79d4-a47f-4033-9286-6aa78e522e74.jpg",
    "sourceLink": "https://lifetimeayur.in/mass-gainer-powder.php",
    "category": "Immunity & Wellness"
  },
  {
    "id": 14,
    "title": "Sultan Thunder Man Capsules",
    "desc": "Traditional Ayurvedic Formula for Men's Vitality | Ashwagandha, Shilajit, Safed Musli | 30 Capsules",
    "price": 1999,
    "oldPrice": null,
    "image": "/assets/images/c70a2e08-79a6-446e-9f9c-c37d2ad4e037.jpg",
    "sourceLink": "https://lifetimeayur.in/sultan-thunder-man.php",
    "category": "Immunity & Wellness"
  },
  {
    "id": 15,
    "title": "Poshak Powder",
    "desc": "Jeevan Shree Poshak Powder | Improve Performance | Digest Food Faster | Increase Strength | Energy Booster | 100gm",
    "price": 1999,
    "oldPrice": null,
    "image": "/assets/images/cafc6f00-3cd4-466e-98b8-0cf2165582c8.jpg",
    "sourceLink": "https://lifetimeayur.in/poshak-powder.php",
    "category": "Immunity & Wellness"
  },
  {
    "id": 16,
    "title": "Hair Neutra Capsule",
    "desc": "Jeevan Shree Hair Neutra Capsule – Ayurvedic Hair Fall Control | Promotes Hair Growth & Scalp Nourishment | 60 Capsules",
    "price": 756,
    "oldPrice": null,
    "image": "/assets/images/2c0623dd-6ef8-46cb-87e3-19dbe56465b0.jpg",
    "sourceLink": "https://lifetimeayur.in/hair-neutra-capsule.php",
    "category": "Skin & Hair"
  },
  {
    "id": 17,
    "title": "जीवनश्री किट (मिनी)",
    "desc": "जीवनश्री किट (मिनी) – सर्व रोग निवारक | Detox + Poshak + Immunity Booster Powder | Complete Ayurvedic Health Kit",
    "price": 2490,
    "oldPrice": null,
    "image": "/assets/images/3c912a0a-76d2-4f1a-b448-ae9b3517b810.jpg",
    "sourceLink": "https://lifetimeayur.in/jeevanshri-kit-mini.php",
    "category": "Combos & Kits"
  },
  {
    "id": 18,
    "title": "Shudh Shilajit Capsules",
    "desc": "Jeevan Shree Shudh Shilajit Capsules – For Energy, Power & Vigour | Pure Ayurvedic Shilajit | Stamina & Male Vitality Support",
    "price": 2999,
    "oldPrice": null,
    "image": "/assets/images/4f2f11e5-127e-4f44-b147-82f516a4b106.jpg",
    "sourceLink": "https://lifetimeayur.in/shudh-shilajit-capsules.php",
    "category": "Men's Vitality"
  },
  {
    "id": 19,
    "title": "Madhusol Powder",
    "desc": "Jeevan Shree Madhusol Powder – Control Diabetes Naturally | Ayurvedic Blood Sugar Management | Herbal Diabetic Support",
    "price": 2999,
    "oldPrice": null,
    "image": "/assets/images/5a828c51-3f57-4ec4-9786-292dbce73b61.jpg",
    "sourceLink": "https://lifetimeayur.in/madhusol-powder.php",
    "category": "Diabetes & Heart"
  },
  {
    "id": 20,
    "title": "Veins Cleanser Powder",
    "desc": "Jeevan Shree Veins Cleanser Powder – Ayurvedic Blood Vessel Cleansing | Improved Circulation & Vascular Health Support",
    "price": 899,
    "oldPrice": null,
    "image": "/assets/images/5f3999e3-3e61-471b-b296-a6bb65255c17.jpg",
    "sourceLink": "https://lifetimeayur.in/veins-cleanser-powder.php",
    "category": "Diabetes & Heart"
  },
  {
    "id": 21,
    "title": "Rock Stamina Powder",
    "desc": "Jeevan Shree Rock Stamina Powder – Boost Stamina | Increase Timing | Improve Staying Power | Ayurvedic Power Formula for Men",
    "price": 2999,
    "oldPrice": null,
    "image": "/assets/images/9aec413b-fe8d-4954-a0db-84138ce75399.jpg",
    "sourceLink": "https://lifetimeayur.in/rock-stamina-powder.php",
    "category": "Men's Vitality"
  },
  {
    "id": 22,
    "title": "Female Fertility Capsules",
    "desc": "Jeevan Shree Female Fertility Capsules – Advance Female Wellness Formula | Regulates Menstrual Cycle | Supports Ovulation & Reproductive Health | 30 Capsules",
    "price": 3000,
    "oldPrice": 4499,
    "image": "/assets/images/12b95ca8-fa2d-42f8-89fa-09109eeb9fea.jpg",
    "sourceLink": "https://lifetimeayur.in/female-fertility-capsules.php",
    "category": "Women's Care"
  },
  {
    "id": 23,
    "title": "Kamo Urja",
    "desc": "Kamo Urja – A Complete Solution For Men | Ayurvedic Power Tablets & Extra Power Capsules | Longer, Stronger, Harder | FDA Approved",
    "price": 3400,
    "oldPrice": null,
    "image": "/assets/images/1cf10527-7a51-4787-8bc3-ce36dce07497.jpg",
    "sourceLink": "https://lifetimeayur.in/kamo-urja.php",
    "category": "Men's Vitality"
  },
  {
    "id": 24,
    "title": "Panch Tulsi Ark",
    "desc": "Jeevan Shree Panch Tulsi Ark – 100% Natural Herbal Drop | Immunity Booster | Anti-Bacterial & Anti-Viral | Respiratory Support | Made from 5 Types of Tulsi",
    "price": 999,
    "oldPrice": null,
    "image": "/assets/images/0a50e9e6-730a-4f9d-9ff7-1724ae8eb1aa.jpg",
    "sourceLink": "https://lifetimeayur.in/panch-tulsi-ark.php",
    "category": "Immunity & Wellness"
  },
  {
    "id": 25,
    "title": "Mustang Power Capsule",
    "desc": "Mustang Power Capsule with Shilajit, Ashwagandha, Safed Musli & Kaunch Beej | Ayurvedic Stamina, Energy & Male Vitality Support Formula | 30 Capsules Bottle | GMP & Ayush Certified | By TCN Enterprises",
    "price": 1499,
    "oldPrice": 2490,
    "image": "/assets/images/mustang-power-capsule1.jpg",
    "sourceLink": "https://lifetimeayur.in/mustang-power-capsule.php",
    "category": "Men's Vitality"
  },
  {
    "id": 26,
    "title": "Aloe Vera Capsules",
    "desc": "Aloe Vera Capsules for Skin, Hair & Digestion – 100% Natural Herbal Supplement – Detox & Immunity Booster – 30 Veg Capsules",
    "price": 1099,
    "oldPrice": null,
    "image": "/assets/images/jeevan-shree.jpg",
    "sourceLink": "https://lifetimeayur.in/jeevan-shree.php",
    "category": "Skin & Hair"
  },
  {
    "id": 27,
    "title": "Sultan Fire Capsule",
    "desc": "Boosts stamina and vitality with 100% pure Ayurvedic herbs for men’s overall wellness.",
    "price": 1099,
    "oldPrice": 1499,
    "image": "/assets/images/sultan-fire-capsule.jpg",
    "sourceLink": "https://lifetimeayur.in/sultan-fire-capsule.php",
    "category": "Men's Vitality"
  },
  {
    "id": 28,
    "title": "Sultan Fire Testosterone Booster Capsule",
    "desc": "Enhance endurance and confidence naturally with our special herbal formulation.",
    "price": 1499,
    "oldPrice": 2499,
    "image": "/assets/images/sultan-booster.jpg",
    "sourceLink": "https://lifetimeayur.in/sultan-fire-testosterone-booster-capsule.php",
    "category": "Men's Vitality"
  },
  {
    "id": 29,
    "title": "Sultan Power Oil",
    "desc": "Sultan Power Oil for boosting male vitality, stamina, and overall performance naturally.",
    "price": 999,
    "oldPrice": 1499,
    "image": "/assets/images/sultan-oil.jpg",
    "sourceLink": "https://lifetimeayur.in/sultan-power-oil.php",
    "category": "Men's Vitality"
  },
  {
    "id": 30,
    "title": "Sultan Testosterone Booster and Power Oil Combo",
    "desc": "Sultan Power Oil combined with Testosterone Booster to naturally enhance male stamina, energy, and vitality.",
    "price": 1999,
    "oldPrice": 2999,
    "image": "/assets/images/sultan-oil-and-capsule.jpg",
    "sourceLink": "https://lifetimeayur.in/sultan-testosterone-booster-and-power-oil.php",
    "category": "Combos & Kits"
  },
  {
    "id": 31,
    "title": "Sultan Thunder Man Capsule",
    "desc": "Sultan Thunder Man Capsule is a powerful combination of Sultan Power Oil and a natural Testosterone Booster designed to enhance male stamina, strength, and overall vitality.",
    "price": 1499,
    "oldPrice": 2499,
    "image": "/assets/images/thunder-man_capsule.jpg",
    "sourceLink": "https://lifetimeayur.in/sultan-thunder-man-capsule.php",
    "category": "Men's Vitality"
  },
  {
    "id": 32,
    "title": "Sultan Fire Spray",
    "desc": "Sultan Fire Spray is a natural herbal formulation designed to boost male vitality, stamina, and energy for overall performance support.",
    "price": 1099,
    "oldPrice": 1499,
    "image": "/assets/images/sultan-fire-spray.png",
    "sourceLink": "https://lifetimeayur.in/sultan-fire-spray.php",
    "category": "Men's Vitality"
  },
  {
    "id": 33,
    "title": "Redo Knight Rider 365 Oil",
    "desc": "Redo Knight Rider 365 Oil is a natural herbal blend formulated to support male vitality, enhance stamina, and promote improved performance and confidence.",
    "price": 1199,
    "oldPrice": 2499,
    "image": "/assets/images/redo_oil.png",
    "sourceLink": "https://lifetimeayur.in/redo-knight-rider-oil.php",
    "category": "Men's Vitality"
  },
  {
    "id": 34,
    "title": "Redo Knight Rider 365 Capsule",
    "desc": "Redo Knight Rider 365 Capsule is a natural wellness supplement crafted to support male vitality, boost stamina, and promote overall energy and confidence.",
    "price": 1499,
    "oldPrice": 1999,
    "image": "/assets/images/redo_capsule.png",
    "sourceLink": "https://lifetimeayur.in/redo-knight-rider-capsule.php",
    "category": "Men's Vitality"
  },
  {
    "id": 35,
    "title": "Redo Knight Rider 365 Capsule and Oil Combo",
    "desc": "The Redo Knight Rider 365 Capsule and Oil Combo offers a complementary wellness blend designed to support male vitality, enhance stamina, and promote overall energy and confidence naturally.",
    "price": 2150,
    "oldPrice": 2999,
    "image": "/assets/images/redo-combo.png",
    "sourceLink": "https://lifetimeayur.in/redo-knight-rider-capsule-and-oil.php",
    "category": "Combos & Kits"
  }
];
