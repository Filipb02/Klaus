import "../styles/CharacterDetailPage.css";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function CharacterDetailPage() {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);

  useEffect(() => {
    fetch("/data/characters.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((char) => char.id === id);
        setCharacter(found);
      })
      .catch(console.error);
  }, [id]);

  if (!character) return <main className="character-detail-container"></main>;

  return (
    <main className="character-detail-container">
      <h2>{character.name}</h2>
      <p>Race: {character.race}</p>
      <p>Level {character.level}</p>
      <p>{character.backstory}</p>
    </main>);
}

export default CharacterDetailPage;
