export default function Card({ card, onClick }) {
  return (
    <button className="card" onClick={onClick}>
      <img src={card.image} alt={card.name} />
      <h3>{card.name}</h3>
    </button>
  );
}