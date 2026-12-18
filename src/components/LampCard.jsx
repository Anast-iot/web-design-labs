import { useNavigate } from "react-router-dom";
import LampIcon from "./LampIcon.jsx";
import PrimaryButton from "./PrimaryButton.jsx";
import "../styles/lamps.css";

function LampCard({ id, manufacturer, type, power, diodes }) {
  const navigate = useNavigate(); // повертає функцію переходу після дії(клік по кнопці)

  return (
    <article className="lamp-card">
      <div className="lamp-card__image">
        <LampIcon type={type} />
      </div>
      <div className="lamp-card__body">
        <h3 className="lamp-card__name">{manufacturer}</h3>
        <p className="lamp-card__row">Type: <b>{type}</b></p>
        <p className="lamp-card__row">Power: <b>{power} W</b></p>
        <p className="lamp-card__row">LED bulbs: <b>{diodes}</b></p>
        <PrimaryButton variant="outline" onClick={() => navigate(`/catalog/${id}`)}>
          View more
        </PrimaryButton>
      </div>
    </article>
  );
}

export default LampCard;
