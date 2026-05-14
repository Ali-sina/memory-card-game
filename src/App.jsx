import { useEffect, useState } from 'react';
import ScoreBoard from '../src/components/Scoreboard';
import CardGrid from '../src/components/CardGrid';

const POKEMON_IDS = [1, 4, 7, 25, 39, 52, 54, 133, 143, 150, 151, 94];

function shuffleArray(array) {
  const newArray = [...array];

  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }

  return newArray;
}

function App() {
  const [cards, setCards] = useState([]);
  const [clickedCards, setClickedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPokemon() {
      try {
        const promises = POKEMON_IDS.map((id) =>
          fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((res) =>
            res.json()
          )
        );

        const data = await Promise.all(promises);

        const pokemonCards = data.map((pokemon) => ({
          id: pokemon.id,
          name: pokemon.name,
          image: pokemon.sprites.other['official-artwork'].front_default,
        }));

        setCards(shuffleArray(pokemonCards));
      } catch (error) {
        console.error('Error fetching Pokémon:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchPokemon(); // fetch and shuffle when component mounts
  }, []);

  function shuffleCards() {
    setCards((prevCards) => shuffleArray(prevCards));
  }

  function handleCardClick(id) {
    // Card was already clicked -> game over
    if (clickedCards.includes(id)) {
      setScore(0);
      setClickedCards([]);
      shuffleCards();
      return;
    }

    // New unique click
    const updatedClickedCards = [...clickedCards, id];
    const newScore = score + 1;

    setClickedCards(updatedClickedCards);
    setScore(newScore);

    if (newScore > bestScore) {
      setBestScore(newScore);
    }

    // Optional win condition
    if (updatedClickedCards.length === cards.length) {
      alert('Congratulations! You clicked all cards without repeating.');
      setScore(0);
      setClickedCards([]);
    }

    shuffleCards(); // shuffle after every click
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Pokémon Memory Card Game</h1>
        <p>Click each Pokémon only once. If you click the same one twice, you lose!</p>
      </header>

      <ScoreBoard score={score} bestScore={bestScore} />

      {loading ? (
        <p className="loading">Loading Pokémon...</p>
      ) : (
        <CardGrid cards={cards} onCardClick={handleCardClick} />
      )}
    </div>
  );
}

export default App;