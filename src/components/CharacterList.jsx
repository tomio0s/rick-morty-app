import { useState, useEffect } from "react";

export default function CharacterList({ setSelectedCharacter }) {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then((res) => {
        if (!res.ok) throw new Error("Error al obtener personajes");
        return res.json();
      })
      .then((data) => {
        setCharacters(data.results);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ color: "white", textAlign: "center" }}>Cargando...</p>;
  if (error) return <p style={{ color: "red", textAlign: "center" }}>{error}</p>;

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "60px 20px 40px",
        background: "#0d0f1a"
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#4b74ff",
          fontSize: "2.5rem",
          marginBottom: "40px",
          textShadow: "0 2px 10px rgba(75,116,255,.3)"
        }}
      >
        Rick and Morty
      </h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "30px"
        }}
      >
        {characters.map((char) => (
          <div
            key={char.id}
            onClick={() => setSelectedCharacter(char)}
            style={{
              cursor: "pointer",
              background: "#1b1d2a",
              borderRadius: "14px",
              boxShadow: "0 6px 18px rgba(0,0,0,.4)",
              width: "200px",
              transition: "transform .2s, box-shadow .2s"
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <img
              src={char.image}
              alt={char.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderTopLeftRadius: "14px",
                borderTopRightRadius: "14px"
              }}
            />
            <div style={{ padding: "15px", textAlign: "center" }}>
              <h3 style={{ color: "white", marginBottom: "5px" }}>{char.name}</h3>
              <p style={{ color: "#bbb", margin: 0 }}>{char.species}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
