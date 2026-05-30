import { NAV_LINKS } from "../data";

export default function Navbar({ scrolled }) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1.5rem 4rem",
        background: scrolled
          ? "rgba(10,6,4,0.97)"
          : "linear-gradient(to bottom,rgba(10,6,4,0.95),transparent)",
        transition: "background 0.4s",
        backdropFilter: scrolled ? "blur(10px)" : "none",
      }}
    >
      <span
        className="cf gold"
        style={{
          fontSize: "1.6rem",
          fontWeight: 600,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
        }}
      >
        Choco Illimani
      </span>
      <div style={{ display: "flex", gap: "2.5rem" }}>
        {NAV_LINKS.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase().replace("ñ", "n")}`}
            className="nav-link jf dim"
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "color 0.3s",
            }}
          >
            {l}
          </a>
        ))}
      </div>
    </nav>
  );
}
