const API_URL = "http://localhost:3000/lamps";

// картинки підбираю за типом лампи (бо сервер картинок не зберігає)
const imagesByType = {
  "Table lamp": "images/table.jpg",
  "Ceiling lamp": "images/ceiling.jpg",
  "Wall lamp": "images/wall.jpg",
  "Outdoor lamp": "images/outdoor.jpg"
};

const cardsContainer = document.querySelector("#cardsContainer");
const searchInput = document.querySelector("#searchInput");
const clearBtn = document.querySelector("#clearBtn");
const sortToggle = document.querySelector("#sortToggle");
const countBtn = document.querySelector("#countBtn");
const totalResult = document.querySelector("#totalResult");

// відображення карток
function renderLamps(arr) {
  cardsContainer.innerHTML = "";
  arr.map(function (lamp) {
    const cardHTML = `
      <div class="card">
        <img src="${imagesByType[lamp.type]}" alt="${lamp.type}">
        <div class="card-body">
          <div class="card-info">
            <h3>${lamp.manufacturer}</h3>
            <p><span>Type:</span> <b>${lamp.type}</b></p>
            <p><span>Power:</span> <b>${lamp.power} W</b></p>
            <p><span>LED bulbs:</span> <b>${lamp.diodes}</b></p>
          </div>
          <div class="card-buttons">
            <a href="edit.html?id=${lamp.id}&manufacturer=${encodeURIComponent(lamp.manufacturer)}&power=${lamp.power}&diodes=${lamp.diodes}&type=${encodeURIComponent(lamp.type)}" class="edit-btn">Edit</a>
            <button class="remove-btn" data-id="${lamp.id}">Remove</button>
          </div>
        </div>
      </div>
    `;
    cardsContainer.insertAdjacentHTML("beforeend", cardHTML);
  });
}

let isShown = false;

// READ: просимо в сервера список ламп.
// Ми лише передаємо параметри (що шукати і чи сортувати), а все решту робить сервер
function loadLamps() {
  const params = new URLSearchParams();
  params.set("search", searchInput.value);
  if (sortToggle.checked) {
    params.set("sort", "power_desc");
  }

  fetch(API_URL + "?" + params.toString())
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      renderLamps(data);
    })
    .catch(function (error) {
      console.error("Помилка завантаження ламп:", error);
    });

  // список змінився, тож стара сума вже неактуальна - ховаємо її
  totalResult.textContent = "";
  isShown = false;
}

loadLamps();

// пошук за виробником
searchInput.addEventListener("input", loadLamps);

// очищення поля пошуку
clearBtn.addEventListener("click", function () {
  searchInput.value = "";
  loadLamps();
});

// сортування за потужністю
sortToggle.addEventListener("change", loadLamps);

// підрахунок загальної потужності (показати / сховати)
countBtn.addEventListener("click", function () {
  if (isShown) {
    totalResult.textContent = "";
    isShown = false;
    return;
  }

  const params = new URLSearchParams();
  params.set("search", searchInput.value);

  fetch(API_URL + "/total?" + params.toString())
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      totalResult.textContent = "Total power: " + data.total + " W";
      isShown = true;
    })
    .catch(function (error) {
      console.error("Помилка підрахунку:", error);
    });
});

// DELETE: видалення лампи при натисканні Remove
cardsContainer.addEventListener("click", function (e) {
  if (e.target.classList.contains("remove-btn")) {
    const id = e.target.dataset.id;

    fetch(API_URL + "/" + id, {
      method: "DELETE"
    })
      .then(function () {
        loadLamps();
      })
      .catch(function (error) {
        console.error("Помилка видалення:", error);
      });
  }
});



























