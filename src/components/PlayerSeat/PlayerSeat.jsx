import Card from "../Card/Card";
import "./PlayerSeat.css";

export default function PlayerSeat({ cards, onSelect }) {

  return (
    <div className="player-seat-container">
      <h4 className="seat-title">PLAYER SEAT</h4>

      <div className="player-seat">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onClick={() => onSelect(card.id)}
          />
        ))}
      </div>
    </div>
  );
}