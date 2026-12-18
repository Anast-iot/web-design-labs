import LampCard from "./LampCard.jsx";
import "../styles/lamps.css";

function LampGrid({ lamps }) {
  return (
    <div className="lamp-grid">
      {lamps.map((lamp) => (
        <LampCard key={lamp.id} {...lamp} />
      ))}
    </div>
  );
}

export default LampGrid;