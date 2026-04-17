import { useState, useEffect } from "react";
import RickAndMortyCard from "../components/RickAndMortyCard";

const RickAndMorty = () => {
  const apiUrl = `https://rickandmortyapi.com/api/character`;
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCharacters = async () => {
    try {
      const response = await fetch(apiUrl);
      const data = await response.json();
      
      // IMPORTANTE: En Rick & Morty la propiedad es .results
      setCharacters(data.results || []); 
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
    <div className="bg-slate-50 min-h-screen p-8">
      <h1 className="text-center text-4xl font-bold mb-8 text-slate-800">
        Personajes de Rick and Morty
      </h1>
      
      {loading ? (
        <div className="flex justify-center items-center h-64">
           <p className="text-xl animate-pulse">Cargando...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {characters.map((character) => (
            <RickAndMortyCard key={character.id} character={character} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RickAndMorty;