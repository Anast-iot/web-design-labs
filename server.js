const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, "lamps.json");

app.use(cors());          // сайт звертається до сервера
app.use(express.json());  // сервер розуміє JSON у запитах
app.use(express.static(path.join(__dirname, "..")));

//  допоміжні функції для роботи з файлом-"базою даних" 
function readLamps() {
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw);
}

function writeLamps(lamps) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(lamps, null, 2));
}

// пошук за виробником (без урахування великих/малих літер)
function searchLamps(lamps, search) {
  const text = (search || "").toLowerCase();
  return lamps.filter(function (lamp) {
    return lamp.manufacturer.toLowerCase().includes(text);
  });
}

// ---- READ: список ламп (пошук і сортування робить сервер) ----
app.get("/lamps", function (req, res) {
  const lamps = searchLamps(readLamps(), req.query.search);

  if (req.query.sort === "power_desc") {
    lamps.sort(function (a, b) {
      return b.power - a.power;
    });
  }

  res.json(lamps);
});

// ---- загальна потужність (теж рахує сервер, з урахуванням пошуку) ----
app.get("/lamps/total", function (req, res) {
  const lamps = searchLamps(readLamps(), req.query.search);

  const total = lamps.reduce(function (sum, lamp) {
    return sum + lamp.power;
  }, 0);

  res.json({ total: total });
});

// CREATE: лампу 
app.post("/lamps", function (req, res) {
  const lamps = readLamps();

  const newLamp = {
    id: Date.now(),
    manufacturer: req.body.manufacturer,
    power: Number(req.body.power),
    diodes: Number(req.body.diodes),
    type: req.body.type
  };

  lamps.push(newLamp);
  writeLamps(lamps);

  res.status(201).json(newLamp);
});

// UPDATE: оновити існуючу лампу за id 
app.put("/lamps/:id", function (req, res) {
  const lamps = readLamps();
  const id = Number(req.params.id);

  const index = lamps.findIndex(function (lamp) {
    return lamp.id === id;
  });

  if (index === -1) {
    return res.status(404).json({ error: "Lamp not found" });
  }

  lamps[index] = {
    id: id,
    manufacturer: req.body.manufacturer,
    power: Number(req.body.power),
    diodes: Number(req.body.diodes),
    type: req.body.type
  };

  writeLamps(lamps);
  res.json(lamps[index]);
});

//  DELETE: лампи за id 
app.delete("/lamps/:id", function (req, res) {
  const lamps = readLamps();
  const id = Number(req.params.id);

  const filteredLamps = lamps.filter(function (lamp) {
    return lamp.id !== id;
  });

  if (filteredLamps.length === lamps.length) {
    return res.status(404).json({ error: "Lamp not found" });
  }

  writeLamps(filteredLamps);
  res.status(200).json({ message: "Lamp deleted" });
});

app.listen(PORT, function () {
  console.log("Server is running on http://localhost:" + PORT);
});

