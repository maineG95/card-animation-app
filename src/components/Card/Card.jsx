import "./Card.css";

export default function Card({ card, onClick }) {
  return (
    <div className="card-container">
      <div
        className={`
          card-wrapper
          ${card.removing ? "slide-out" : ""}
          ${card.selected ? "selected" : ""}
        `}
        onClick={onClick}
      >
        <div className={`card ${card.flipped ? "flip" : ""}`}>
          <div className={`face front ${card.suit === "♥" || card.suit === "♦" ? "red" : "black"}`}>
  {card.rank}{card.suit}
</div>

          <div className="face back"></div>
        </div>
         {card.selected && (
        <div className="card-indicator">
            <svg >
            <polygon points="0,10 8,0 16,10" fill="#22c55e" />
            </svg>
            
            <span className="indicator-text">
                Latest Card (Selected)
            </span>
        </div>
       )}
      </div>
    </div>
  );
}