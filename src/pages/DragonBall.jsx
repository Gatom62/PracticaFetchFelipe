import { useState, useEffect } from "react";

import DragonBallCard from "../components/DragonBallCard";

const DragonBall = () => {
  const apiUrl = `https://dragonball-api.com/api/characters`;
  const [chracters, setCharacters] = useState([]);
  const [loding, setLoading] = useState(true);

  // Funcion
  const fetchCharacters = async () => {
    try {
      const response = await fetch(apiUrl);
      const data = await response.json();
      setCharacters(Array.isArray(data.items) ? data.items : []);
    } catch (error) {
      console.error("Error fetching characters:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  return (
    <div>
      <h1 className="text-center text-2xl">Personajes</h1>
      {loding ? (
        <p className="text-center">Cargando...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          {chracters.map((character) => (
            <DragonBallCard key={character.id} character={character} />
          ))}
        </div>
      )}
    </div>
  );
};

export default DragonBall;
