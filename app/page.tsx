"use client";

import React, { useMemo, useState } from "react";

type Lang = "kn" | "en";
type Category = "all" | "fresh" | "b2b" | "kits";

interface Product {
  id: string;
  category: Exclude<Category, "all">;
  price: number;
  unitKn: string;
  unitEn: string;
  nameKn: string;
  nameEn: string;
  descKn: string;
  descEn: string;
  inStock: boolean;
  image?: string;
}

const WHATSAPP_NUMBER = "916362853636"; // ನಿಮ್ಮ WhatsApp ಸಂಖ್ಯೆ (91 + 10 ಅಂಕಿ)
const UPI_ID = "6362853636@ptaxis";       // ನಿಮ್ಮ ನಿಜವಾದ PhonePe/GPay UPI ID

const buildUpiUrl = (totalAmount: number, customerName: string) => {
  const safeAmount = Math.max(0, Number(totalAmount) || 0).toFixed(2);
  const params = new URLSearchParams({
    pa: UPI_ID.trim(),
    pn: "HALLI MANE ANABE",
    am: safeAmount,
    cu: "INR",
    tn: `Halli Mane Anabe - ${customerName || "customer"}`,
  });
  return `upi://pay?${params.toString()}`;
};

const PRODUCTS: Product[] = [
  {
    id: "fresh-200",
    category: "fresh",
    price: 70,
    unitKn: "200g ಪ್ಯಾಕ್",
    unitEn: "200g Pack",
    nameKn: "ತಾಜಾ ಆಯ್ಸ್ಟರ್ ಅಣಬೆ",
    nameEn: "Fresh Oyster Mushrooms",
    descKn: "ಬೆಳಗಿನ ಕಟಾವು, ಮನೆಬಳಕೆಗೆ ಸೂಕ್ತ.",
    descEn: "Morning harvest, ideal for home cooking.",
    inStock: true,
    image: "/oyster-fresh.jpg",
  },
  {
    id: "fresh-1kg",
    category: "fresh",
    price: 300,
    unitKn: "1kg ಪ್ಯಾಕ್",
    unitEn: "1kg Pack",
    nameKn: "ಕುಟುಂಬ / ಕಾಂಬೊ ಪ್ಯಾಕ್",
    nameEn: "Family Value Pack",
    descKn: "ಉತ್ತಮ ದರದಲ್ಲಿ ಹೆಚ್ಚು ತಾಜಾ ಅಣಬೆ.",
    descEn: "Better value for regular households.",
    inStock: true,
  },
  {
    id: "b2b-5kg",
    category: "b2b",
    price: 1350,
    unitKn: "5kg ಕ್ರೇಟ್",
    unitEn: "5kg Crate",
    nameKn: "ಹೋಟೆಲ್ / ಕ್ಯಾಟರಿಂಗ್ ಸಗಟು",
    nameEn: "Hotel & Catering Wholesale",
    descKn: "ರೆಸ್ಟೋರೆಂಟ್ ಮತ್ತು ಹಾಸ್ಟೆಲ್‌ಗಳಿಗೆ ನಿಯಮಿತ ಪೂರೈಕೆ.",
    descEn: "Scheduled supply for restaurants & hostels.",
    inStock: true,
  },
  {
    id: "kit-grow",
    category: "kits",
    price: 250,
    unitKn: "1 ಗ್ರೋ-ಬ್ಯಾಗ್",
    unitEn: "1 Grow Bag",
    nameKn: "ಮನೆ ಗ್ರೋ-ಕಿಟ್ (Grow Kit)",
    nameEn: "Home Grow Kit",
    descKn: "ನೀರು ಸಿಂಪಡಿಸಿದರೆ 10–15 ದಿನಗಳಲ್ಲಿ ಕಟಾವು.",
    descEn: "Mist daily; harvest in 10–15 days.",
    inStock: true,
  },
];

const COPY = {
  kn: {
    brand: "ಹಳ್ಳಿ ಮನೆ ಅಣಬೆ (HALLI MANE ANABE)",
    tagline: "ಫಾರ್ಮ್‌ನಿಂದ ನೇರವಾಗಿ ಮನೆಗೆ ಮತ್ತು ಹೋಟೆಲ್‌ಗಳಿಗೆ",
    stockBadge: "ಲೈವ್: ಇಂದಿನ ತಾಜಾ ಕಟಾವು ಲಭ್ಯವಿದೆ",
    all: "ಎಲ್ಲಾ",
    fresh: "ತಾಜಾ (B2C)",
    b2b: "ಸಗಟು (B2B)",
    kits: "ಗ್ರೋ-ಕಿಟ್",
    add: "ಸೇರಿಸಿ",
    cartTitle: "ನಿಮ್ಮ ಆರ್ಡರ್ ಬುಟ್ಟಿ",
    emptyCart: "ಇನ್ನೂ ಯಾವುದೇ ವಸ್ತು ಸೇರಿಸಿಲ್ಲ.",
    namePlaceholder: "ನಿಮ್ಮ ಹೆಸರು",
    phonePlaceholder: "ಫೋನ್ / WhatsApp ಸಂಖ್ಯೆ",
    areaPlaceholder: "ಊರು / ವಿಳಾಸ / ಪಿನ್ ಕೋಡ್",
    total: "ಒಟ್ಟು ಮೊತ್ತ",
    waBtn: "WhatsApp ನಲ್ಲಿ ಆರ್ಡರ್ ಕಳುಹಿಸಿ",
    onlineNote: "ಆನ್‌ಲೈನ್ UPI/Razorpay ಪೇಮೆಂಟ್ ಅನ್ನು ಮುಂದಿನ ಹಂತದಲ್ಲಿ ಜೋಡಿಸಬಹುದು.",
    quoteBtn: "ಬಲ್ಕ್ / ಹೋಟೆಲ್ ಕೋಟ್ ಕೇಳಿ",
  },
  en: {
    brand: "HALLI MANE ANABE",
    tagline: "Direct farm-to-home, hotels & grow kits",
    stockBadge: "LIVE: Today’s fresh harvest available",
    all: "All",
    fresh: "Fresh (B2C)",
    b2b: "Wholesale (B2B)",
    kits: "Grow Kits",
    add: "Add",
    cartTitle: "Your Order Cart",
    emptyCart: "No items added yet.",
    namePlaceholder: "Your Name",
    phonePlaceholder: "Phone / WhatsApp Number",
    areaPlaceholder: "Area / Address / PIN Code",
    total: "Total",
    waBtn: "Send Order on WhatsApp",
    onlineNote: "Online UPI/Razorpay checkout can be connected in the next step.",
    quoteBtn: "Request Bulk / Hotel Quote",
  },
};

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("kn");
  const [category, setCategory] = useState<Category>("all");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerArea, setCustomerArea] = useState("");

  const t = COPY[lang];

  const visibleProducts = useMemo(
    () => (category === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category)),
    [category]
  );

  const addToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[id] || 0) + delta;
      const copy = { ...prev };
      if (nextQty <= 0) delete copy[id];
      else copy[id] = nextQty;
      return copy;
    });
  };

  const cartItems = PRODUCTS.filter((p) => cart[p.id]);
  const totalAmount = cartItems.reduce((sum, p) => sum + p.price * cart[p.id], 0);

  const buildWhatsAppUrl = () => {
    const lines = cartItems.map(
      (p) => `- ${lang === "kn" ? p.nameKn : p.nameEn} (${lang === "kn" ? p.unitKn : p.unitEn}) x${cart[p.id]} = ₹${p.price * cart[p.id]}`
    );
    const message = [
      lang === "kn" ? "ಹೊಸ ಆಯ್ಸ್ಟರ್ ಅಣಬೆ ಆರ್ಡರ್:" : "New Oyster Mushroom Order:",
      ...lines,
      `${t.total}: ₹${totalAmount}`,
      customerName ? `Name: ${customerName}` : "",
      customerPhone ? `Phone: ${customerPhone}` : "",
      customerArea ? `Area: ${customerArea}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };
   const [copiedUpi, setCopiedUpi] = useState(false);

const handleCopyUpi = async () => {
  try {
    await navigator.clipboard.writeText(UPI_ID);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  } catch {
    // clipboard permission ಸಿಗದಿದ್ದರೆ fallback
  }

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <header className="sticky top-0 z-10 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div>
            <h1 className="text-lg font-bold text-emerald-800">{t.brand}</h1>
            <p className="text-xs text-stone-600">{t.tagline}</p>
          </div>
          <div className="flex gap-1 rounded-lg border p-1 text-xs font-medium">
            <button
              onClick={() => setLang("kn")}
              className={`rounded px-2.5 py-1 ${lang === "kn" ? "bg-emerald-700 text-white" : ""}`}
            >
              ಕನ್ನಡ
            </button>
            <button
              onClick={() => setLang("en")}
              className={`rounded px-2.5 py-1 ${lang === "en" ? "bg-emerald-700 text-white" : ""}`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-6 md:grid-cols-3">
        <section className="space-y-4 md:col-span-2">
          <div className="rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-900">
            {t.stockBadge}
          </div>

          <div className="flex flex-wrap gap-2">
            {(["all", "fresh", "b2b", "kits"] as Category[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                  category === cat
                    ? "bg-emerald-700 text-white"
                    : "bg-white text-stone-700 border"
                }`}
              >
                {t[cat]}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {visibleProducts.map((p) => (
              <div key={p.id} className="flex flex-col justify-between rounded-xl border bg-white p-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-semibold text-stone-900">
                      {lang === "kn" ? p.nameKn : p.nameEn}
                    </h2>
                    <span className="rounded bg-stone-100 px-2 py-0.5 text-xs text-stone-700">
                      {lang === "kn" ? p.unitKn : p.unitEn}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-stone-600">
                    {lang === "kn" ? p.descKn : p.descEn}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-emerald-800">₹{p.price}</span>
                  <button
                    onClick={() => addToCart(p.id)}
                    className="rounded-lg bg-emerald-700 px-4 py-1.5 text-sm font-medium text-white hover:bg-emerald-800"
                  >
                    {t.add}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="h-fit rounded-xl border bg-white p-4 space-y-3">
          <h2 className="text-base font-bold">{t.cartTitle}</h2>

          {cartItems.length === 0 ? (
            <p className="text-sm text-stone-500">{t.emptyCart}</p>
          ) : (
            <div className="space-y-2">
              {cartItems.map((p) => (
                <div key={p.id} className="flex items-center justify-between text-sm border-b pb-2">
                  <div>
                    <p className="font-medium">{lang === "kn" ? p.nameKn : p.nameEn}</p>
                    <p className="text-xs text-stone-500">₹{p.price * cart[p.id]}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQty(p.id, -1)} className="h-6 w-6 rounded border">-</button>
                    <span>{cart[p.id]}</span>
                    <button onClick={() => updateQty(p.id, 1)} className="h-6 w-6 rounded border">+</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-2 pt-2">
            <input
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder={t.namePlaceholder}
              className="w-full rounded-lg border px-3 py-2 text-sm"
            />
            <input
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder={t.phonePlaceholder}
              className="w-full rounded-lg border px-3 py-2 text-sm"
            />
            <input
              value={customerArea}
              onChange={(e) => setCustomerArea(e.target.value)}
              placeholder={t.areaPlaceholder}
              className="w-full rounded-lg border px-3 py-2 text-sm"
            />
          </div>

          <div className="flex items-center justify-between border-t pt-3 font-bold">
            <span>{t.total}</span>
            <span>₹{totalAmount}</span>
          </div>
<a
        href={cartItems.length > 0 ? buildUpiUrl(totalAmount, customerName) : undefined}
  className={`mb-2 block w-full rounded-lg py-2.5 text-center text-sm font-semibold text-white ${
    cartItems.length > 0 ? "bg-indigo-600 hover:bg-indigo-700" : "pointer-events-none bg-stone-300"
  }`}
>
  {lang === "kn" ? "UPI ಮೂಲಕ ಪಾವತಿಸಿ (GPay/PhonePe)" : "Pay via UPI (GPay/PhonePe)"}
</a>
          <a
            href={cartItems.length > 0 ? buildWhatsAppUrl() : undefined}
            target="_blank"
            rel="noreferrer"
            className={`block w-full rounded-lg py-2.5 text-center text-sm font-semibold text-white ${
              cartItems.length > 0 ? "bg-emerald-700 hover:bg-emerald-800" : "bg-stone-300 pointer-events-none"
            }`}
          >
            {t.waBtn}
          </a>

          <p className="text-[11px] text-stone-500">{t.onlineNote}</p>
        </aside>
      </div>
    </main>
  );
}
}