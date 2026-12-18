// якщо це сторінка Edit - підставляємо дані лампи з посилання
const params = new URLSearchParams(window.location.search);
let currentId = null;

if (params.has("manufacturer")) {
  currentId = params.get("id");
  document.querySelector("#manufacturer").value = params.get("manufacturer");
  document.querySelector("#power").value = params.get("power");
  document.querySelector("#diodes").value = params.get("diodes");
  document.querySelector("#type").value = params.get("type");
}

const form = document.querySelector("#lampForm");
const overlay = document.querySelector("#overlay");
const modalTitle = document.querySelector("#modalTitle");
const modalText = document.querySelector("#modalText");
const modalClose = document.querySelector("#modalClose");

// показати модальне вікно з текстом помилок 
function showModal(title, messages) {
  modalTitle.textContent = title;
  modalText.innerHTML = messages.map(function (msg) {
    return "<p>" + msg + "</p>";
  }).join("");
  overlay.classList.add("show");
}

function hideModal() {
  overlay.classList.remove("show");
}

modalClose.addEventListener("click", hideModal);
overlay.addEventListener("click", function (e) {
  if (e.target === overlay) hideModal();
});

// перевірка форми 
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const inputs = form.querySelectorAll("input, select");
  const errors = [];

  inputs.forEach(function (field) {
    if (!field.checkValidity()) {
      errors.push(field.dataset.error);
    }
  });

  if (errors.length > 0) {
    showModal("Oh snap! Fix these fields:", errors);
    return;
  }
 // збираю дані з форми
const mode = form.dataset.mode;
const lampData = {
  manufacturer: document.querySelector("#manufacturer").value,
  power: document.querySelector("#power").value,
  diodes: document.querySelector("#diodes").value,
  type: document.querySelector("#type").value
};

if (mode === "create") {
  // CREATE: відправлю POST-запит на сервер 
  fetch("http://localhost:3000/lamps", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lampData)
  })
    .then(function (response) {
      return response.json();
    })
    .then(function () {
      showModal("Success", ["Lamp created successfully!"]);
      form.reset();
    })
    .catch(function (error) {
      showModal("Error", ["Could not reach the server."]);
      console.error(error);
    });
} else {
  // UPDATE: відправлю PUT-запит на сервер 
  fetch("http://localhost:3000/lamps/" + currentId, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lampData)
  })
    .then(function (response) {
      return response.json();
    })
    .then(function () {
      showModal("Success", ["Lamp updated successfully!"]);
    })
    .catch(function (error) {
      showModal("Error", ["Could not reach the server."]);
      console.error(error);
    });
}
  
});









