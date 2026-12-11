import PrimaryButton from "./PrimaryButton.jsx";
import LampIcon from "./LampIcon.jsx";
import { useNavigate } from "react-router-dom";
import "../styles/hero.css";

function Hero() {
  const navigate = useNavigate(); // повертає функцію переходу після дії(клік по кнопці)
  return (
    <section className="hero">
      <div className="hero__text">
        <h1 className="hero__title">Light for every room, from desk to doorstep</h1>
        <p className="hero__subtitle">
          Table, ceiling, wall and outdoor lamps from Osram, Philips, IKEA and
          Xiaomi. Compare power and LED count before you buy.
        </p>
        <PrimaryButton onClick={() => navigate("/catalog")}>Browse the catalog</PrimaryButton>
      </div>
      <div className="hero__visual" aria-hidden="true">
        <LampIcon type="Table lamp" />
      </div>
    </section>
  );
}

export default Hero;
