import LampGrid from "./LampGrid.jsx";
import PrimaryButton from "./PrimaryButton.jsx";
import "../styles/lamps.css";

function LampList({ title, lamps, hasMore, onMore }) {
  return (
    <section className="lamp-list">
      <h2 className="section-title">{title}</h2>
      <LampGrid lamps={lamps} />
      {hasMore && (  // показуй кнопку тільки якщо ще є що показувати
        <div className="lamp-list__more">
          <PrimaryButton onClick={onMore}>View more</PrimaryButton>
        </div>
      )}
    </section>
  );
}

export default LampList;

