import { IMGS } from "../data";

export default function Footer() {
  return (
    <footer
      style={{
        padding: "3rem 4rem",
        borderTop: "1px solid rgba(201,168,76,0.12)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <img
          src={IMGS.logo}
          alt="logo"
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
        <span
          className="cf gold"
          style={{
            fontSize: "1.3rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          Choco Illimani
        </span>
      </div>
      <span
        className="jf dim"
        style={{
          fontSize: "0.7rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        La Paz, Bolivia · Diseño Cross Media · 2025
      </span>
      <div style={{ display: "flex", gap: "1.5rem" }}>
        {["Instagram", "TikTok", "WhatsApp"].map((s) => (
          <a
            key={s}
            href="#"
            className="jf nav-link dim"
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.15em",
              textDecoration: "none",
              textTransform: "uppercase",
              transition: "color 0.3s",
            }}
          >
            {s}
          </a>
        ))}
      </div>
    </footer>
  );
}
