import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Historia from "./components/Historia";
import Productos from "./components/Productos";
import Campana from "./components/Campana";
import Galeria from "./components/Galeria";
import Participacion from "./components/Participacion";
import Cta from "./components/Cta";
import Footer from "./components/Footer";
import "./index.css";

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeImg, setActiveImg] = useState(null);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <div
      style={{
        background: "#0A0604",
        color: "#F5EDD8",
        fontFamily: "Georgia, serif",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      {/* LIGHTBOX */}
      {activeImg && (
        <div className="modal-bg" onClick={() => setActiveImg(null)}>
          <img src={activeImg} alt="" />
        </div>
      )}

      <Navbar scrolled={scrolled} />
      <Hero />
      <Stats />
      <Historia onImgClick={setActiveImg} />

      {/* DIVIDER */}
      <Divider />

      <Productos />

      {/* DIVIDER */}
      <Divider />

      <Campana />
      <Galeria onImgClick={setActiveImg} />
      <Participacion />

      {/* DIVIDER */}
      <Divider />

      <Cta />
      <Footer />
    </div>
  );
}

function Divider() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1.5rem",
        padding: "0 4rem",
      }}
    >
      <div
        style={{
          flex: 1,
          height: 1,
          background:
            "linear-gradient(to right,transparent,var(--gold-dim),transparent)",
        }}
      />
      <div
        style={{
          width: 8,
          height: 8,
          border: "1px solid var(--gold)",
          transform: "rotate(45deg)",
          background: "var(--gold)",
        }}
      />
      <div
        style={{
          flex: 1,
          height: 1,
          background:
            "linear-gradient(to right,transparent,var(--gold-dim),transparent)",
        }}
      />
    </div>
  );
}
