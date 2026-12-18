import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import LampIcon from "../components/LampIcon.jsx";
import PrimaryButton from "../components/PrimaryButton.jsx";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../redux/actions.js";
import "../styles/cart.css";

function CartPage() {
    // useSelector підписується на Redux store і дістає масив товарів state.items
  const items = useSelector((state) => state.items); // читаємо список товарів зі сховища Redux
  const dispatch = useDispatch(); // функція для відправки дій у редуктор
  const navigate = useNavigate();

  // загальна кількість одиниць товару в кошику
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  // загальна сума замовлення
  const totalAmount = items.reduce((sum, item) => {
    const unitPrice = item.price ?? item.power * 10;
    return sum + unitPrice * item.quantity;
  }, 0);

  return (
    <section className="cart">
      <h1 className="section-title">Cart</h1>

      {items.length === 0 ? (
        <div className="cart__empty">
          <p>Your cart is empty.</p>
          <PrimaryButton onClick={() => navigate("/catalog")}>
            Go to catalog
          </PrimaryButton>
        </div>
      ) : (
        <div className="cart__content">
          <ul className="cart__list">
            {items.map((item) => {
              const unitPrice = item.price ?? item.power * 10;
              return (
                <li key={item.id} className="cart__item">
                  <div className="cart__item-icon">
                    <LampIcon type={item.type} />
                  </div>
                  <div className="cart__item-info">
                    <h2 className="cart__item-title">{item.manufacturer}</h2>
                    <p className="cart__item-meta">
                      {item.type} · {item.power} W · {item.diodes} LEDs
                    </p>
                    <p className="cart__item-price">
                      Price: <b>${unitPrice * item.quantity}</b> (${unitPrice} each)
                    </p>
                  </div>
                  <div className="cart__item-actions">
                    <button
                      type="button"
                      className="cart__qty-btn"
                      onClick={() => dispatch(decreaseQuantity(item.id))}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="cart__qty">{item.quantity}</span>
                    <button
                      type="button"
                      className="cart__qty-btn"
                      onClick={() => dispatch(increaseQuantity(item.id))}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="cart__remove-btn"
                      onClick={() => dispatch(removeFromCart(item.id))}
                      aria-label="Remove item"
                    >
                      ×
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside className="cart__summary">
            <p className="cart__summary-row">
              Total items: <b>{totalCount}</b>
            </p>
            <p className="cart__summary-row">
              Total amount: <b>${totalAmount}</b>
            </p>
            <div className="cart__summary-buttons">
              <PrimaryButton variant="outline" onClick={() => navigate("/catalog")}>
                Continue shopping
              </PrimaryButton>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

export default CartPage;