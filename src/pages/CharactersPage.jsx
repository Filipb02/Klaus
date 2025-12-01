import "../styles/CharactersPage.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function CharactersPage() {
  const [characters, setCharacters] = useState([]);
  useEffect(() => {
    fetch("/data/characters.json")
      .then((res) => res.json())
      .then((data) => setCharacters(data))
      .catch(console.error);
  }, []);

  return (
    <main className="characters-container">
      <h2 className="characterspage-title">Browse Characters</h2>
      <div className="character-list">
        {characters.map((character) => (
          <Link key={character.id} to={`/characters/${character.id}`} className="character-preview-card">
            <div className="character-info-container">
              <h3 className="character-name">{character.name}</h3>
              <p className="character-description">{character.backstory}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default CharactersPage;
