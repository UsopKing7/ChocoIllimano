import Reveal from "./Reveal";
import { IMGS } from "../data";

export default function Galeria({ onImgClick }) {
  return (
    <section style={{ background: "#110D07", padding: "7rem 4rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <span
              className="jf gold"
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.4em",
                textTransform: "uppercase",
                display: "block",
                marginBottom: "1.5rem",
              }}
            >
              Universo visual
            </span>
            <h2
              className="cf cream"
              style={{
                fontSize: "clamp(2.5rem,5vw,4rem)",
                fontWeight: 300,
              }}
            >
              La <em style={{ color: "var(--gold)" }}>estética</em> Illimani
            </h2>
          </div>
        </Reveal>
        <Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gridTemplateRows: "200px 200px",
              gap: 4,
            }}
          >
            {[
              { key: "luxury", label: "Indulge in Luxury", span: "col" },
              { key: "bar", label: "Tableta Premium" },
              { key: "tin", label: "Packaging Lata" },
              { key: "blackberry1", label: "Mora Stars" },
              { key: "cafe", label: "Pairing Café" },
              { key: "strawberry", label: "Frutilla Collection" },
            ].map((item, i) => (
              <div
                key={item.key}
                className="gal-item"
                onClick={() => onImgClick(IMGS[item.key])}
                style={{
                  border: "1px solid rgba(201,168,76,0.08)",
                  gridColumn: i === 0 ? "span 2" : "auto",
                  gridRow: i === 0 ? "span 2" : "auto",
                }}
              >
                <img src={IMGS[item.key]} alt={item.label} />
                <div className="gal-overlay">
                  <span
                    className="jf gold"
                    style={{
                      fontSize: "0.7rem",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
        <p
          className="jf dim"
          style={{
            textAlign: "center",
            fontSize: "0.75rem",
            marginTop: "1.5rem",
            letterSpacing: "0.1em",
          }}
        >
          Haz clic en cualquier imagen para ampliar
        </p>
      </div>
    </section>
  );
}
