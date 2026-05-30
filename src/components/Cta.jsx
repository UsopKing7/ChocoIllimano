import Reveal from "./Reveal";
import { IMGS } from "../data";

export default function Cta() {
  return (
    <section
      id="contacto"
      style={{
        position: "relative",
        padding: "10rem 4rem",
        textAlign: "center",
        overflow: "hidden",
        background: "#110D07",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 70% at center, rgba(201,168,76,0.07) 0%, transparent 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.06,
          backgroundImage: `url(${IMGS.luxury})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <Reveal>
        <span
          className="jf gold"
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            display: "block",
            marginBottom: "1.5rem",
            position: "relative",
          }}
        >
          Únete a Illimani
        </span>
        <h2
          className="cf cream"
          style={{
            fontSize: "clamp(2.5rem,5vw,4rem)",
            fontWeight: 300,
            marginBottom: "1.5rem",
            position: "relative",
          }}
        >
          El chocolate más <em style={{ color: "var(--gold)" }}>fino</em>
          <br />
          de Bolivia te espera
        </h2>
        <p
          className="jf dim"
          style={{
            fontSize: "0.95rem",
            lineHeight: 1.8,
            maxWidth: 480,
            margin: "0 auto 3rem",
            position: "relative",
          }}
        >
          Suscríbete y recibe nuestra colección de lanzamiento con envío
          gratuito a todo Bolivia.
        </p>
        <a
          href="#"
          className="jf cta-btn"
          style={{
            display: "inline-block",
            padding: "1.25rem 3.5rem",
            background: "var(--gold)",
            color: "#0A0604",
            textDecoration: "none",
            fontSize: "0.75rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            fontWeight: 500,
            position: "relative",
          }}
        >
          Quiero mi Illimani
        </a>
      </Reveal>
    </section>
  );
}
