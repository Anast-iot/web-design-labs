import { useContext, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import LampIcon from "../components/LampIcon.jsx";
import PrimaryButton from "../components/PrimaryButton.jsx";
import PlaceholderPage from "./PlaceholderPage.jsx";
import { LampsContext } from "../context/LampsContext.jsx";
import { addToCart } from "../redux/actions.js";
import "../styles/item.css";

function ItemPage() {
  const { id } = useParams(); // дістаємо id лампи з URL
  const { lamps } = useContext(LampsContext); // беремо список ламп із контексту
  const navigate = useNavigate();
  const dispatch = useDispatch(); // отримуємо функцію dispatch для виклику дій Redux
  const [added, setAdded] = useState(false); // локальний стан для зміни напису на кнопці

  // Шукаємо конкретну лампу за числовим id
  const lamp = lamps.find((item) => item.id === Number(id)); 

  // Якщо лампи з таким id немає — показуємо сторінку-заглушку
  if (!lamp) { // ранній вихід
    return <PlaceholderPage title="Lamp not found" text="There is no lamp with this id." />;
  }

  // Обробник кліку на "Add to cart": відправляємо об'єкт лампи у Redux store
  function handleAddToCart() {
    dispatch(addToCart(lamp)); // відправляємо дію в Redux store
    setAdded(true);
  }

  return (
    <section className="item">
      <div className="item__image">
        <LampIcon type={lamp.type} />
      </div>
      <div className="item__info">
        <h1 className="item__title">{lamp.manufacturer}</h1>
        <p className="item__row">Type: <b>{lamp.type}</b></p>
        <p className="item__row">Power: <b>{lamp.power} W</b></p>
        <p className="item__row">LED bulbs: <b>{lamp.diodes}</b></p>
        <div className="item__buttons">
          <PrimaryButton onClick={handleAddToCart}>
            {added ? "Added to cart" : "Add to cart"}
          </PrimaryButton>
          <PrimaryButton variant="outline" onClick={() => navigate("/catalog")}>
            Back to catalog
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}

export default ItemPage;