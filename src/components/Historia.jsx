import Reveal from "./Reveal";
import { IMGS } from "../data";

export default function Historia({ onImgClick }) {
  return (
    <section
      id="historia"
      style={{ padding: "7rem 4rem", maxWidth: 1200, margin: "0 auto" }}
    >
      <Reveal>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "5rem",
            alignItems: "center",
          }}
        >
          <div>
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
              Nuestra historia
            </span>
            <h2
              className="cf cream"
              style={{
                fontSize: "clamp(2.5rem,5vw,4rem)",
                fontWeight: 300,
                lineHeight: 1.15,
                marginBottom: "2rem",
              }}
            >
              Nace en los
              <br />
              <em style={{ color: "var(--gold)" }}>Andes bolivianos</em>
            </h2>
            <div
              style={{
                width: 40,
                height: 2,
                background: "var(--gold)",
                marginBottom: "2rem",
              }}
            />
            <p
              className="jf dim"
              style={{
                lineHeight: 1.9,
                fontSize: "0.95rem",
                marginBottom: "1.25rem",
              }}
            >
              Choco Illimani nació del sueño de crear un chocolate que honre
              la riqueza natural y cultural de Bolivia. Nuestro cacao proviene
              de las regiones más fértiles del país, donde las condiciones
              únicas del suelo y el clima producen granos de excepcional
              calidad.
            </p>
            <p
              className="jf dim"
              style={{
                lineHeight: 1.9,
                fontSize: "0.95rem",
                marginBottom: "1.25rem",
              }}
            >
              Cada tableta, trufa y bombón es elaborado a mano por maestros
              chocolateros bolivianos, combinando técnicas europeas con
              ingredientes únicamente locales: miel del Beni, menta de los
              valles, mora de los yungas y frutilla paceña.
            </p>
            <p
              className="jf dim"
              style={{ lineHeight: 1.9, fontSize: "0.95rem" }}
            >
              El Illimani, el nevado que cuida La Paz, es nuestro símbolo.
              Como él, nuestro chocolate es imponente, puro y profundamente
              boliviano.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 8,
            }}
          >
            <div
              onClick={() => onImgClick(IMGS.tin)}
              className="gal-item"
              style={{
                aspectRatio: "1",
                border: "1px solid rgba(201,168,76,0.15)",
              }}
            >
              <img src={IMGS.tin} alt="packaging tin" />
              <div className="gal-overlay">
                <span
                  className="jf gold"
                  style={{
                    fontSize: "0.7rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  Packaging
                </span>
              </div>
            </div>
            <div
              onClick={() => onImgClick(IMGS.box)}
              className="gal-item"
              style={{
                aspectRatio: "1",
                border: "1px solid rgba(201,168,76,0.15)",
              }}
            >
              <img src={IMGS.box} alt="caja" />
              <div className="gal-overlay">
                <span
                  className="jf gold"
                  style={{
                    fontSize: "0.7rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  Caja Premium
                </span>
              </div>
            </div>
            <div
              onClick={() => onImgClick(IMGS.logo)}
              className="gal-item"
              style={{
                gridColumn: "span 2",
                aspectRatio: "2/1",
                border: "1px solid rgba(201,168,76,0.15)",
                background: "#f5e6c820",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src={IMGS.logo}
                alt="logo"
                style={{ objectFit: "contain", padding: "1rem" }}
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
