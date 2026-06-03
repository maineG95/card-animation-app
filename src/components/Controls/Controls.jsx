import "./Controls.css";
import {
  RefreshCw,
  LogOut,
  Copy
} from "lucide-react";

export default function Controls({
  onDeal,
  onFlipFront,
  onFlipBack,
  onRemove
}) {
  return (
    <div className="controls">

      <button className="btn deal" onClick={onDeal}>
        <Copy/>
        Deal
      </button>

      <button className="btn flip-front" onClick={onFlipFront}>
        <RefreshCw/>
        Flip Front
      </button>

      <button className="btn flip-back" onClick={onFlipBack}>
        <RefreshCw/>
        Flip Back
      </button>

      <button className="btn remove" onClick={onRemove}>
        <LogOut/>
        Slide Out
      </button>
    </div>
  );
}