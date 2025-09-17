import { useEffect, useState } from "react";

export default function CharacterDetail({ character, setSelectedCharacter }) {
  if (!character) return null;

  const [show, setShow] = useState(false);
  useEffect(() => setShow(true), []);

  return (
    <div
      style={{
        background: "#0d0f1a",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px"
      }}
    >
      <div
        style={{
          background: "#1b1d2a",
          borderRadius: "20px",
          padding: "35px",
          color: "white",
          boxShadow: "0 15px 30px rgba(0,0,0,.5)",
          maxWidth: "400px",
          width: "100%",
          textAlign: "center",
          opacity: show ? 1 : 0,
          transform: show ? "scale(1)" : "scale(0.95)",
          transition: "opacity .5s ease, transform .5s ease"
        }}
      >
        <img
          src={character.image}
          alt={character.name}
          style={{
            width: "100%",
            borderRadius: "14px",
            marginBottom: "20px",
            border: "4px solid #4b74ff"
          }}
        />
        <h2
          style={{
            marginBottom: "15px",
            color: "#4b74ff",
            fontSize: "2rem",
            textShadow: "0 2px 10px rgba(75,116,255,.4)"
          }}
        >
          {character.name}
        </h2>
        <p><strong>Estado:</strong> {character.status}</p>
        <p><strong>Especie:</strong> {character.species}</p>
        <p><strong>Género:</strong> {character.gender}</p>
        <p><strong>Origen:</strong> {character.origin?.name}</p>
        <p><strong>Ubicación:</strong> {character.location?.name}</p>

        <button
          onClick={() => setSelectedCharacter(null)}
          style={{
            background: "#4b74ff",
            color: "white",
            padding: "12px 28px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "1rem",
            marginTop: "30px",
            boxShadow: "0 6px 15px rgba(75,116,255,.3)"
          }}
        >
          ← Volver a la lista
        </button>
      </div>
    </div>
  );
}
