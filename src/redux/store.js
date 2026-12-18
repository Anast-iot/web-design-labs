import { createStore } from "redux";
import { cartReducer } from "./reducers.js";

const CART_STORAGE_KEY = "lampvault_cart_items";

// 1. Зчитуємо збережені товари з localStorage при старті додатка
function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return undefined; // якщо ще нічого не зберігали — використається initialState з редуктора

    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return { items: parsed };
    }
    return undefined;
  } catch {
    return undefined;
  }
}

// 2. Зберігаємо актуальний список товарів у localStorage
function saveCartToStorage(state) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
  } catch {
    // ігноруємо помилки (наприклад, якщо localStorage недоступний)
  }
}

const preloadedState = loadCartFromStorage();

// Передаємо preloadedState як другий аргумент у createStore
export const store = createStore(cartReducer, preloadedState);

// Підписуємося на зміни store: щоразу, коли змінюється кошик, оновлюємо localStorage
store.subscribe(() => {
  saveCartToStorage(store.getState());
});






