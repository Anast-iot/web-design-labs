import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREASE_QUANTITY,
  DECREASE_QUANTITY,
} from "./actions.js";

const initialState = {
  items: [], // елементи формату { ...lamp, quantity: 1 }
};

export function cartReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TO_CART: {
      const lamp = action.payload;
      const existing = state.items.find((item) => item.id === lamp.id);

      if (existing) {
        // Якщо товар вже є — не дублюємо картку, а збільшуємо quantity на 1
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === lamp.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }

      // Якщо товару ще немає — додаємо його в новий масив з кількістю 1
      return {
        ...state,
        items: [...state.items, { ...lamp, quantity: 1 }],
      };
    }

    case INCREASE_QUANTITY:
        // Знаходимо потрібний товар за id і збільшуємо його кількість на 1
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      };

    case DECREASE_QUANTITY:
        // Зменшуємо кількість на 1; якщо стало 0 — відфільтровуємо (прибираємо з кошика)
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0),
      };

    case REMOVE_FROM_CART:
        // Залишаємо в масиві всі товари, крім того, чий id передали в payload
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };

    default:
        // Якщо прийшла невідома дія — повертаємо стан без змін
      return state;
  }
}