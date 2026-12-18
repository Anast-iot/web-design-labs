import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

// Дозволяємо React-додатку (на іншому порту, наприклад 5173) робити запити до цього сервера
app.use(cors());

// Базовий список світильників (ті самі дані, що й у lamps.js)
const lamps = [
  { id: 1, manufacturer: "Osram", power: 12, diodes: 19, type: "Table lamp" },
  { id: 2, manufacturer: "Philips", power: 45, diodes: 60, type: "Ceiling lamp" },
  { id: 3, manufacturer: "IKEA", power: 8, diodes: 15, type: "Wall lamp" },
  { id: 4, manufacturer: "Osram", power: 60, diodes: 80, type: "Outdoor lamp" },
  { id: 5, manufacturer: "Xiaomi", power: 189, diodes: 25, type: "Table lamp" },
  { id: 6, manufacturer: "Philips", power: 30, diodes: 40, type: "Ceiling lamp" },
];

// GET-ендпоінт: читає параметри фільтрації/сортування з URL (?type=...&power=...&sort=...)
app.get("/api/lamps", (req, res) => {
  const { type, power, sort } = req.query;
  let result = [...lamps]; // копія масиву, щоб не псувати вихідний lamps

  // Фільтр за типом світильника
  if (type && type !== "all") {
    result = result.filter((lamp) => lamp.type === type);
  }

  // Фільтр за потужністю (до 30 Вт або понад 30 Вт)
  if (power === "low") {
    result = result.filter((lamp) => lamp.power <= 30);
  } else if (power === "high") {
    result = result.filter((lamp) => lamp.power > 30);
  }

  // Сортування за потужністю або кількістю діодів
  if (sort === "power") {
    result.sort((a, b) => a.power - b.power);
  } else if (sort === "diodes") {
    result.sort((a, b) => a.diodes - b.diodes);
  }

  // Невелика затримка 500 мс, щоб під час запиту було видно компонент Loader
  setTimeout(() => {
    res.json(result);
  }, 500);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

