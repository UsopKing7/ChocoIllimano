import { useState } from "react";
import Reveal from "./Reveal";
import { IMGS, PRODUCTS } from "../data";

export default function Productos() {
  const [activeProd, setActiveProd] = useState(null);

  return (
    <section
      id="productos"
      style={{ background: "#110D07", padding: "7rem 4rem" }}
    >
      <Reveal>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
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
              Nuestra colección
            </span>
            <h2
              className="cf cream"
              style={{
                fontSize: "clamp(2.5rem,5vw,4rem)",
                fontWeight: 300,
                lineHeight: 1.15,
              }}
            >
              Seis sabores,
              <br />
              <em style={{ color: "var(--gold)" }}>un solo origen</em>
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "1.5rem",
            }}
          >
            {PRODUCTS.map((p, i) => (
              <Reveal key={p.key} delay={i * 0.08}>
                <div
                  className="prod-card"
                  onClick={() =>
                    setActiveProd(activeProd === p.key ? null : p.key)
                  }
                  style={{
                    border: "1px solid rgba(201,168,76,0.15)",
                    overflow: "hidden",
                    background: "#0A0604",
                  }}
                >
                  <div style={{ aspectRatio: "1", overflow: "hidden" }}>
                    <img
                      src={IMGS[p.key]}
                      alt={p.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                        transition: "transform 0.5s",
                        transform:
                          activeProd === p.key ? "scale(1.05)" : "scale(1)",
                      }}
                    />
                  </div>
                  <div style={{ padding: "1.5rem" }}>
                    <h3
                      className="cf cream"
                      style={{
                        fontSize: "1.35rem",
                        fontWeight: 400,
                        marginBottom: "0.5rem",
                      }}
                    >
                      {p.name}
                    </h3>
                    <p
                      className="jf dim"
                      style={{
                        fontSize: "0.8rem",
                        lineHeight: 1.7,
                        marginBottom: "1rem",
                      }}
                    >
                      {p.desc}
                    </p>
                    <span
                      className="jf gold"
                      style={{
                        fontSize: "0.68rem",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                      }}
                    >
                      {p.cacao}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
