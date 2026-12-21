'use client';

import { useState, useEffect, useMemo } from 'react';

type Lang = 'kn' | 'en';
type Category = 'all' | 'fresh' | 'kits';

interface Product {
  id: string;  
  category: Exclude<Category, 'all'>;
  price: number;
  unitKn: string;
  unitEn: string;
  nameKn: string;
  nameEn: string;
  descKn: string;
  descEn: string;
  image: string;
  inStock: boolean;
}

const UPI_ID = 'm.3636-84@waaxis'; // ನಿಮ್ಮ ನಿಜವಾದ UPI ID ಹಾಕಿ
const MERCHANT_NAME = 'HALLI MANE ANABE';
const WHATSAPP_NUMBER = '916362853636';

const PRODUCTS: Product[] = [
  {
    id: 'oyster-250',
    category: 'fresh',
    price: 80,
    unitKn: '250 ಗ್ರಾಂ',
    unitEn: '250g',
    nameKn: 'ತಾಜಾ ಸಿಂಪಿ ಅಣಬೆ',
    nameEn: 'Fresh Oyster Mushroom',
    descKn: 'ಬೆಳಿಗ್ಗೆ ಕೊಯ್ಲು ಮಾಡಿದ ತಾಜಾ ಸಾವಯವ ಅಣಬೆ.',
    descEn: 'Morning-harvested fresh organic oyster mushrooms.',
    image: '/oyster-250.png.jpeg',
    inStock: true,
  },
  {
    id: 'oyster-500',
    category: 'fresh',
    price: 150,
    unitKn: '500 ಗ್ರಾಂ',
    unitEn: '500g',
    nameKn: 'ಕುಟುಂಬ ಪ್ಯಾಕ್ ಅಣಬೆ',
    nameEn: 'Family Pack Oyster',
    descKn: 'ಮನೆ ಅಡುಗೆ ಮತ್ತು ಫ್ರೈಗೆ ಸೂಕ್ತವಾದ ಪ್ಯಾಕ್.',
    descEn: 'Ideal pack for home curries, fry, and stir-fry.',
    image: '/oyster-500.png.jpeg',
    inStock: true,
  },
  {
    id: 'oyster-1kg',
    category: 'fresh',
    price: 280,
    unitKn: '1 ಕೆಜಿ',
    unitEn: '1kg',
    nameKn: 'ಬಲ್ಕ್ / ಹೋಟೆಲ್ ಪ್ಯಾಕ್',
    nameEn: 'Bulk / Kitchen Pack',
    descKn: 'ಹೆಚ್ಚು ಬೇಡಿಕೆ ಮತ್ತು ಸಮಾರಂಭಗಳಿಗೆ ಉಳಿತಾಯ ಪ್ಯಾಕ್.',
    descEn: 'Value pack for larger households and events.',
    image: '/oyster-1kg.png.jpeg',
    inStock: true,
  },
  {
    id: 'grow-kit',
    category: 'kits',
    price: 350,
    unitKn: '1 ಕಿಟ್',
    unitEn: '1 Kit',
    nameKn: 'ಮನೆಯಲ್ಲೇ ಬೆಳೆಸುವ ಕಿಟ್',
    nameEn: 'Home Grow Kit',
    descKn: 'ನೀರಿನ ಸ್ಪ್ರೇ ಜೊತೆ ಸುಲಭವಾಗಿ ಅಣಬೆ ಬೆಳೆಸುವ ಬ್ಯಾಗ್.',
    descEn: 'Ready-to-fruit grow bag with care instructions.',
    image: '/grow-kit.png.jpeg',
    inStock: true,
  },
];

export default function HomePage() {
  const [lang, setLang] = useState<Lang>('kn');
  const [category, setCategory] = useState<Category>('all');
  const [selectedId, setSelectedId] = useState<string>(PRODUCTS[0].id);
  const [qty, setQty] = useState<number>(1);
  const [customerName, setCustomerName] = useState<string>('');
  const [village, setVillage] = useState<string>('');
  const [paymentMode, setPaymentMode] = useState<'UPI' | 'COD'>('UPI');
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});
  const [showIntro, setShowIntro] = useState(true);
const [introFade, setIntroFade] = useState(false);

useEffect(() => {
  const tFade = setTimeout(() => setIntroFade(true), 700); // 0.7s ಗೆ fade ಶುರು
  const tHide = setTimeout(() => {
    setShowIntro(false);
    document
      .getElementById('order-sheet')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 1500); // 1.5s ಗೆ ಮುಗಿದು Order Sheet ಗೆ ಹೋಗುತ್ತದೆ

  return () => {
    clearTimeout(tFade);
    clearTimeout(tHide);
  };
}, []);
  
  const visibleProducts = useMemo(() => {
    if (category === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === category);
  }, [category]);

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedId) ?? PRODUCTS[0],
    [selectedId]
  );

  const totalAmount = selectedProduct.price * qty;

  const upiUrl = useMemo(() => {
    const params = new URLSearchParams({
      pa: UPI_ID,
      pn: MERCHANT_NAME,
      am: totalAmount.toFixed(2),
      cu: 'INR',
      tn: `${selectedProduct.nameEn} x${qty}`,
    });
    return `upi://pay?${params.toString()}`;
  }, [qty, selectedProduct.nameEn, totalAmount]);

  const whatsappUrl = useMemo(() => {
    const itemName = lang === 'kn' ? selectedProduct.nameKn : selectedProduct.nameEn;
    const unit = lang === 'kn' ? selectedProduct.unitKn : selectedProduct.unitEn;
    const lines = [
      'ನಮಸ್ಕಾರ / Hello HALLI MANE ANABE,',
      `ಉತ್ಪನ್ನ / Item: ${itemName} (${unit})`,
      `ಪ್ರಮಾಣ / Qty: ${qty}`,
      `ಒಟ್ಟು ಮೊತ್ತ / Total: ₹${totalAmount}`,
      `ಪಾವತಿ / Payment: ${paymentMode}`,
      customerName ? `ಹೆಸರು / Name: ${customerName}` : '',
      village ? `ಗ್ರಾಮ / Address: ${village}` : '',
    ].filter(Boolean);

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [customerName, lang, paymentMode, qty, selectedProduct, totalAmount, village]);

  return (
    <main className="min-h-screen bg-[#f5f3ea] text-[#182218] pb-12">
     {showIntro && (
  <div
    className={`fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-[#060b07] px-5 py-8 text-center text-white transition-opacity duration-300 ${
      introFade ? 'opacity-0 pointer-events-none' : 'opacity-100'
    }`}
  >
    {/* Background Image */}
    <img
      src="/intro-bg.png.jpeg"
      alt="Halli Mane Anabe Background"
      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
    />
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/85" />

    {/* Top Welcome Badge + Orange Mark One-Line Title */}
    <div className="relative z-10 mt-2 flex flex-col items-center gap-3">
      <div className="inline-flex items-center rounded-full border border-emerald-300/45 bg-black/60 px-5 py-2 text-base font-bold tracking-wide text-emerald-200 backdrop-blur-sm">
        {lang === 'kn' ? 'ಸುಸ್ವಾಗತ • 100% ನೈಸರ್ಗಿಕ' : 'WELCOME • 100% NATURAL'}
      </div>

      <h1 className="text-xl font-extrabold tracking-wide text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] sm:text-2xl">
        {lang === 'kn' ? 'ಹಳ್ಳಿ ಮನೆ ಅಣಬೆಗೆ ಸ್ವಾಗತ' : 'Welcome to HALLI MANE ANABE'}
      </h1>
    </div>

    {/* Red Mark Logo + Tagline (Swalpa Mele + Big Size) */}
    <div className="relative z-10 mt-auto mb-24 flex flex-col items-center">
      <img
        src="/intro-logo.png.jpeg"
        alt="HALLI MANE ANABE"
        className="w-120 max-w-[85vw] object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.9)] sm:w-72"
      />

      <p className="mt-3 text-base font-bold text-emerald-100 drop-shadow">
        {lang === 'kn'
          ? 'ತಾಜಾ ನೈಸರ್ಗಿಕ ಅಣಬೆಗಳಿಗೆ ಸ್ವಾಗತ • ನೇರ ಫಾರ್ಮ್ ಆರ್ಡರ್'
          : 'Fresh Oyster Mushrooms • Direct Farm Orders'}
      </p>
    </div>

    {/* Bottom Attraction Badges */}
    <div className="relative z-10 mb-2 flex flex-wrap items-center justify-center gap-2.5 text-base font-bold text-emerald-100">
      <span className="rounded-full border border-emerald-400/35 bg-black/70 px-4 py-1.5">
        {lang === 'kn' ? 'ರಾಸಾಯನಿಕ ಮುಕ್ತ' : 'Chemical-Free'}
      </span>
      <span className="rounded-full border border-emerald-400/35 bg-black/70 px-4 py-1.5">
        {lang === 'kn' ? 'ಪ್ರತಿದಿನ ಕೊಯ್ಲು' : 'Daily Harvest'}
      </span>
      <span className="rounded-full border border-emerald-400/35 bg-black/70 px-4 py-1.5">
        {lang === 'kn' ? 'ಹಳ್ಳಿ-ಹಳ್ಳಿಗೆ ವಿತರಣೆ' : 'Village Delivery'}
      </span>
    </div>
  </div>
)}
      <div id="order-sheet" className="scroll-mt-20 max-w-5xl mx-auto px-4 pt-5 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product Cards */}
        <section className="lg:col-span-2 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold">
              {lang === 'kn' ? 'ಉತ್ಪನ್ನವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ' : 'Select a Product'}
            </h2>
            <div className="flex gap-2 text-xs">
              {(
                [
                  ['all', lang === 'kn' ? 'ಎಲ್ಲಾ' : 'All'],
                  ['fresh', lang === 'kn' ? 'ತಾಜಾ ಅಣಬೆ' : 'Fresh'],
                  ['kits', lang === 'kn' ? 'ಗ್ರೋ ಕಿಟ್' : 'Grow Kits'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCategory(key)}
                  className={`px-3 py-1.5 rounded-full border font-medium ${
                    category === key
                      ? 'bg-[#1f4d2b] text-white border-[#1f4d2b]'
                      : 'bg-white text-[#182218] border-stone-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {visibleProducts.map((item) => {
              const isSelected = item.id === selectedProduct.id;
              const showFallback = imgFailed[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    setQty(1);
                  }}
                  className={`text-left rounded-2xl overflow-hidden border transition bg-white ${
                    isSelected
                      ? 'border-[#1f4d2b] ring-2 ring-[#1f4d2b]/30'
                      : 'border-stone-200 hover:border-stone-400'
                  }`}
                >
                  <div className="h-40 w-full bg-emerald-900/10 relative flex items-center justify-center overflow-hidden">
                    {!showFallback ? (
                      <img
                        src={item.image}
                        alt={lang === 'kn' ? item.nameKn : item.nameEn}
                        onError={() =>
                          setImgFailed((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="text-center px-4">
                        <div className="text-2xl">🍄</div>
                        <div className="text-xs font-semibold text-[#1f4d2b]">
                          {lang === 'kn' ? item.unitKn : item.unitEn}
                        </div>
                      </div>
                    )}
                    {isSelected && (
                      <span className="absolute top-2 right-2 bg-[#1f4d2b] text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                        {lang === 'kn' ? 'ಆಯ್ಕೆಯಾಗಿದೆ' : 'Selected'}
                      </span>
                    )}
                  </div>
                  <div className="p-3.5 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-bold text-sm">
                        {lang === 'kn' ? item.nameKn : item.nameEn}
                      </h3>
                      <span className="font-extrabold text-[#1f4d2b]">₹{item.price}</span>
                    </div>
                    <p className="text-xs text-stone-600">
                      {lang === 'kn' ? item.unitKn : item.unitEn} •{' '}
                      {lang === 'kn' ? item.descKn : item.descEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Booking & Payment Panel */}
        <aside className="bg-white rounded-2xl border border-stone-200 p-4 h-fit space-y-4 shadow-sm">
          <div className="border-b pb-3">
            <p className="text-xs uppercase tracking-wide text-stone-500">
              {lang === 'kn' ? 'ಆರ್ಡರ್ ಸಾರಾಂಶ' : 'Order Summary'}
            </p>
            <h2 className="text-base font-bold mt-0.5">
              {lang === 'kn' ? selectedProduct.nameKn : selectedProduct.nameEn}
            </h2>
            <p className="text-xs text-stone-600">
              {lang === 'kn' ? selectedProduct.unitKn : selectedProduct.unitEn} • ₹
              {selectedProduct.price} / {lang === 'kn' ? 'ಪ್ಯಾಕ್' : 'pack'}
            </p>
          </div>

          {/* Quantity */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">
              {lang === 'kn' ? 'ಪ್ರಮಾಣ (Qty)' : 'Quantity'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-lg border font-bold"
              >
                -
              </button>
              <span className="w-8 text-center font-bold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="w-8 h-8 rounded-lg border font-bold"
              >
                +
              </button>
            </div>
          </div>

          {/* Customer details */}
          <div className="space-y-2.5">
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder={lang === 'kn' ? 'ನಿಮ್ಮ ಹೆಸರು' : 'Your Name'}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={village}
              onChange={(e) => setVillage(e.target.value)}
              placeholder={
                lang === 'kn' ? 'ಗ್ರಾಮ / ಊರು / ವಿಳಾಸ' : 'Village / Address'
              }
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
            />
          </div>

          {/* Payment Mode */}
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setPaymentMode('UPI')}
              className={`py-2 rounded-lg border ${
                paymentMode === 'UPI'
                  ? 'bg-emerald-50 border-[#1f4d2b] text-[#1f4d2b]'
                  : 'border-stone-300 text-stone-600'
              }`}
            >
              UPI / QR
            </button>
            <button
              type="button"
              onClick={() => setPaymentMode('COD')}
              className={`py-2 rounded-lg border ${
                paymentMode === 'COD'
                  ? 'bg-emerald-50 border-[#1f4d2b] text-[#1f4d2b]'
                  : 'border-stone-300 text-stone-600'
              }`}
            >
              {lang === 'kn' ? 'ಪಡೆದಾಗ ಪಾವತಿ' : 'Pay on Delivery'}
            </button>
          </div>
         {paymentMode === 'UPI' && (
  <div
    id="qr-payment-box"
    className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-center space-y-2"
  >
    <p className="text-xs font-semibold text-[#1f4d2b]">
      {lang === 'kn'
        ? `QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ₹${totalAmount} ಪಾವತಿಸಿ`
        : `Scan QR to pay ₹${totalAmount}`}
    </p>
    <button
      type="button"
      onClick={() => {
        setPaymentMode('UPI');
        document
          .getElementById('qr-payment-box')
          ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }}
      className="mx-auto block rounded-lg border border-stone-200 bg-white p-1.5"
    >
      <img
        src="/upi-qr.png"
        alt="HALLI MANE ANABE UPI QR"
        className="h-36 w-36 object-contain"
      />
    </button>
    <p className="text-[11px] text-stone-600">
      {lang === 'kn'
        ? 'ಪಾವತಿ ನಂತರ WhatsApp ಬಟನ್ ಒತ್ತಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಕಳುಹಿಸಿ.'
        : 'After paying, tap WhatsApp below and send the screenshot.'}
    </p>
  </div>
)}

          {/* Total */}
          <div className="flex items-center justify-between bg-[#f5f3ea] rounded-xl px-3.5 py-2.5">
            <span className="text-sm font-semibold">
              {lang === 'kn' ? 'ಒಟ್ಟು ಮೊತ್ತ' : 'Total Amount'}
            </span>
            <span className="text-xl font-extrabold text-[#1f4d2b]">₹{totalAmount}</span>
          </div>

          {/* UPI Button ABOVE WhatsApp Button */}
          <div className="space-y-2.5">
            <a
              href={upiUrl}
              className="block w-full text-center py-3 rounded-xl bg-[#1f4d2b] hover:bg-[#173b21] text-white font-bold text-sm transition"
            >
              {lang === 'kn'
                ? `UPI ಮೂಲಕ ಪಾವತಿಸಿ (₹${totalAmount})`
                : `Pay via UPI (₹${totalAmount})`}
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="block w-full text-center py-3 rounded-xl bg-[#16a34a] hover:bg-[#15803d] text-white font-bold text-sm transition"
            >
              {lang === 'kn'
                ? 'WhatsApp ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ'
                : 'Book on WhatsApp'}
            </a>
          </div>

          <p className="text-[11px] text-stone-500 text-center">
            {lang === 'kn'
              ? `UPI ID: ${UPI_ID} • ಸಹಾಯ: 6362853636`
              : `UPI ID: ${UPI_ID} • Support: 6362853636`}
          </p>
        </aside>
      </div>
    </main>
  );
}
