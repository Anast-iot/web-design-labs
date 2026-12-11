import axios from "axios";

// Створюємо екземпляр axios зі спільною базовою адресою REST API
const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Функція GET-запиту до /api/lamps; params передаються як query-параметри в URL
export async function getLamps(params = {}) {
  const response = await api.get("/lamps", { params });
  return response.data; // повертаємо відразу масив ламп із тіла відповіді
}

