import { IMGS } from "../data";

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "6rem 2rem 4rem",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 60% 60% at 70% 50%, rgba(61,31,13,0.7) 0%, transparent 70%), radial-gradient(ellipse 40% 80% at 20% 80%, rgba(201,168,76,0.07) 0%, transparent 60%), #0A0604",
        }}
      />
      <div
        className="orb"
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(201,168,76,0.14) 0%, transparent 70%)",
          right: -100,
          top: "50%",
          transform: "translateY(-50%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.08,
          backgroundImage: `url(${IMGS.luxury})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          maxWidth: 800,
        }}
      >
        <p
          className="jf gold fade-in"
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            marginBottom: "2rem",
          }}
        >
          La Paz, Bolivia · Chocolate Artesanal Premium
        </p>
        <h1
          className="cf cream fade-in-1"
          style={{
            fontSize: "clamp(3.5rem,10vw,7.5rem)",
            fontWeight: 300,
            lineHeight: 0.95,
            marginBottom: "1.5rem",
          }}
        >
          El chocolate
          <br />
          <em style={{ color: "var(--gold)" }}>más fino</em>
          <br />
          de Bolivia
        </h1>
        <p
          className="jf dim fade-in-2"
          style={{
            fontSize: "1rem",
            fontWeight: 300,
            maxWidth: 480,
            margin: "0 auto 3rem",
            lineHeight: 1.8,
          }}
        >
          Elaborado artesanalmente con cacao boliviano de alta pureza. Cada
          pieza es una obra de arte comestible, nacida en el corazón de los
          Andes.
        </p>
        <a
          href="#productos"
          className="jf hero-cta"
          style={{
            display: "inline-block",
            padding: "1rem 2.5rem",
            border: "1px solid var(--gold)",
            color: "var(--gold)",
            textDecoration: "none",
            fontSize: "0.75rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            transition: "all 0.4s",
          }}
        >
          Descubrir Illimani
        </a>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div
          className="scroll-line"
          style={{
            width: 1,
            height: 50,
            background: "linear-gradient(to bottom,var(--gold),transparent)",
          }}
        />
        <span
          className="jf dim"
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
          }}
        >
          Explorar
        </span>
      </div>
    </section>
  );
}
