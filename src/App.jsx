import Controls from "./components/Controls/Controls";
import PlayerSeat from "./components/PlayerSeat/PlayerSeat";
import useCards from "./hooks/useCards";
import { Info } from "lucide-react"

export default function App() {
  const { cards, deal, flipFront, flipBack, remove, selectCard } = useCards();

  return (
    <div style={{ padding: 20 }}>
      <h2>Card Deal & Flip</h2>

      <Controls
        onDeal={deal}
        onFlipFront={flipFront}
        onFlipBack={flipBack}
        onRemove={remove}
      />
      
      <div className="info-text">
        <Info/>
        <span>
          Use buttons above to deal, flip and remove the latest card.
        </span>
      </div>


      <PlayerSeat cards={cards} onSelect={selectCard} />
    </div>
  );
}