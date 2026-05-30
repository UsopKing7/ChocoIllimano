import Reveal from "./Reveal";
import { IMGS, MEDIOS } from "../data";

export default function Campana() {
  return (
    <section
      id="campana"
      style={{ padding: "7rem 4rem", maxWidth: 1200, margin: "0 auto" }}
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
          Estrategia Cross Media
        </span>
        <h2
          className="cf cream"
          style={{
            fontSize: "clamp(2.5rem,5vw,4rem)",
            fontWeight: 300,
            lineHeight: 1.15,
            marginBottom: "4rem",
          }}
        >
          Una historia,
          <br />
          <em style={{ color: "var(--gold)" }}>cuatro mundos</em>
        </h2>
      </Reveal>

      <Reveal>
        <div
          style={{
            border: "1px solid rgba(201,168,76,0.15)",
            padding: "2.5rem",
            background: "#110D07",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "3rem",
            alignItems: "center",
            marginBottom: "1.5rem",
          }}
        >
          <div>
            <div
              className="cf"
              style={{
                fontSize: "4rem",
                fontWeight: 300,
                color: "rgba(201,168,76,0.15)",
                lineHeight: 1,
                marginBottom: "1rem",
              }}
            >
              01
            </div>
            <span
              style={{
                fontSize: "2rem",
                display: "block",
                marginBottom: "1rem",
              }}
            >
              📱
            </span>
            <h3
              className="cf cream"
              style={{
                fontSize: "1.6rem",
                fontWeight: 400,
                marginBottom: "0.75rem",
              }}
            >
              Instagram & TikTok
            </h3>
            <p
              className="jf dim"
              style={{
                fontSize: "0.82rem",
                lineHeight: 1.8,
                marginBottom: "1.25rem",
              }}
            >
              El corazón digital de Illimani. Reels sensoriales del proceso
              artesanal con cinematografía oscura y dorada. Stories
              interactivas con votación de sabores. UGC con #ChocoIllimani.
            </p>
            <span
              className="jf"
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "4px 12px",
                border: "1px solid var(--gold-dim)",
                color: "var(--gold)",
              }}
            >
              Digital · Awareness
            </span>
          </div>
          <div
            style={{
              background: "#1A1209",
              border: "1px solid rgba(201,168,76,0.1)",
              padding: "1.5rem",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg,#C9A84C,#3D1F0D)",
                }}
              />
              <span className="jf cream" style={{ fontSize: "0.75rem" }}>
                @chocoillimani.bo
              </span>
            </div>
            <div
              style={{
                height: 6,
                background: "rgba(201,168,76,0.2)",
                borderRadius: 3,
                marginBottom: 12,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                className="mockup-bar"
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: "55%",
                  background: "var(--gold)",
                  borderRadius: 3,
                }}
              />
            </div>
            {[
              {
                img: IMGS.honey,
                cap: "Miel y chocolate: la combinación dorada del Beni 🍯",
                likes: "5,241",
              },
              {
                img: IMGS.luxury,
                cap: "Indulge in Luxury. Choco Illimani, hecho en Bolivia ✨",
                likes: "4,108",
              },
            ].map((p, i) => (
              <div
                key={i}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 4,
                  padding: "0.75rem",
                  marginTop: 10,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: 70,
                    overflow: "hidden",
                    borderRadius: 2,
                    marginBottom: 6,
                  }}
                >
                  <img
                    src={p.img}
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <p
                  className="jf dim"
                  style={{ fontSize: "0.72rem", lineHeight: 1.5 }}
                >
                  {p.cap}
                </p>
                <p
                  className="jf gold"
                  style={{ fontSize: "0.7rem", marginTop: 4 }}
                >
                  ♥ {p.likes} likes · #ChocoIllimani
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "1.5rem",
        }}
      >
        {MEDIOS.slice(1).map((m, i) => (
          <Reveal key={m.num} delay={i * 0.1}>
            <div
              className="medio-card"
              style={{
                border: "1px solid rgba(201,168,76,0.15)",
                padding: "2.5rem",
                background: "#110D07",
                height: "100%",
              }}
            >
              <div
                className="cf"
                style={{
                  fontSize: "3.5rem",
                  fontWeight: 300,
                  color: "rgba(201,168,76,0.12)",
                  lineHeight: 1,
                  marginBottom: "1rem",
                }}
              >
                {m.num}
              </div>
              <span
                style={{
                  fontSize: "2rem",
                  display: "block",
                  marginBottom: "1rem",
                }}
              >
                {m.icon}
              </span>
              <h3
                className="cf cream"
                style={{
                  fontSize: "1.4rem",
                  fontWeight: 400,
                  marginBottom: "0.75rem",
                }}
              >
                {m.title}
              </h3>
              <p
                className="jf dim"
                style={{
                  fontSize: "0.82rem",
                  lineHeight: 1.8,
                  marginBottom: "1.25rem",
                }}
              >
                {m.desc}
              </p>
              <span
                className="jf"
                style={{
                  fontSize: "0.65rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  padding: "4px 12px",
                  border: "1px solid var(--gold-dim)",
                  color: "var(--gold)",
                }}
              >
                {m.tag}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
