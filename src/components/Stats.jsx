import Reveal from "./Reveal";

export default function Stats() {
  return (
    <Reveal>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          borderTop: "1px solid rgba(201,168,76,0.15)",
          borderBottom: "1px solid rgba(201,168,76,0.15)",
        }}
      >
        {[
          ["100%", "Cacao boliviano de origen puro"],
          ["Artesanal", "Elaboración manual pieza por pieza"],
          ["Premium", "Packaging de lujo coleccionable"],
        ].map(([n, l], i) => (
          <div
            key={i}
            style={{
              padding: "3rem 2rem",
              textAlign: "center",
              borderRight: i < 2 ? "1px solid rgba(201,168,76,0.15)" : "none",
            }}
          >
            <span
              className="cf gold"
              style={{
                fontSize: "3.5rem",
                fontWeight: 300,
                display: "block",
                marginBottom: "0.5rem",
              }}
            >
              {n}
            </span>
            <span
              className="jf dim"
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              {l}
            </span>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
