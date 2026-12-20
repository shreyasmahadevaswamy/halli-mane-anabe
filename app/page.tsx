export default function Home() {
  const phone = "916362853636";
  const msg = encodeURIComponent(
    "ನಮಸ್ಕಾರ, HALLI MANE ANABE Oyster Mushroom ಬುಕ್ ಮಾಡಬೇಕು."
  );

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: 24,
        fontFamily: "sans-serif",
        background: "#f7f7f2",
        color: "#111",
      }}
    >
      <h1 style={{ marginTop: 0 }}>HALLI MANE ANABE</h1>
      <p>Fresh Oyster Mushroom Booking (ಹಳ್ಳಿ ಮನೆ ಅಣಬೆ)</p>
      <a
        href={`https://wa.me/${phone}?text=${msg}`}
        style={{
          display: "inline-block",
          padding: "12px 18px",
          background: "#16a34a",
          color: "#fff",
          borderRadius: 8,
          textDecoration: "none",
          fontWeight: 600,
        }}
      >
        WhatsApp ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ
      </a>
    </main>
  );
}
