import Reveal from "./Reveal";

export default function Participacion() {
  return (
    <section
      style={{
        padding: "7rem 4rem",
        maxWidth: 900,
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <Reveal>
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
          Participación del público
        </span>
        <h2
          className="cf cream"
          style={{
            fontSize: "clamp(2.5rem,5vw,4rem)",
            fontWeight: 300,
            marginBottom: "1rem",
          }}
        >
          Sé parte de
          <br />
          <em style={{ color: "var(--gold)" }}>la historia</em>
        </h2>
        <p
          className="jf dim"
          style={{
            fontSize: "0.9rem",
            lineHeight: 1.8,
            maxWidth: 500,
            margin: "0 auto 4rem",
          }}
        >
          La campaña no termina en la pantalla. Cada consumidor se convierte
          en embajador del chocolate boliviano.
        </p>
      </Reveal>
      <Reveal>
        <div style={{ display: "flex", gap: 0, position: "relative" }}>
          <div
            style={{
              position: "absolute",
              top: 28,
              left: "10%",
              right: "10%",
              height: 1,
              background:
                "linear-gradient(to right,transparent,var(--gold-dim),transparent)",
            }}
          />
          {[
            ["1", "Prueba", "Compra tu primera caja Illimani en tiendas o via web"],
            ["2", "Comparte", "Publica con #ChocoIllimani en Instagram o TikTok"],
            ["3", "Vota", "Elige el próximo sabor en nuestras stories"],
            [
              "4",
              "Gana",
              "Tour a la fábrica para los 5 mejores creadores del mes",
            ],
          ].map(([n, t, d]) => (
            <div
              key={n}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "1rem",
                padding: "0 1rem",
              }}
            >
              <div
                className="cf gold"
                style={{
                  width: 56,
                  height: 56,
                  border: "1px solid var(--gold)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.3rem",
                  background: "#0A0604",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {n}
              </div>
              <span
                className="jf cream"
                style={{
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  fontWeight: 400,
                }}
              >
                {t}
              </span>
              <p
                className="jf dim"
                style={{ fontSize: "0.78rem", lineHeight: 1.6 }}
              >
                {d}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal delay={0.2}>
        <p
          className="cf gold"
          style={{
            fontSize: "2.5rem",
            fontStyle: "italic",
            marginTop: "3rem",
          }}
        >
          #ChocoIllimani
        </p>
      </Reveal>
    </section>
  );
}
