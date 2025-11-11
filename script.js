// Valore iniziale
let counter = 0;

// Creazione contenitore
const container = document.createElement("div");
container.classList.add("container");

// Titolo
const title = document.createElement("h1");
title.textContent = "Contatore";
container.appendChild(title);

// Visualizzazione valore
const value = document.createElement("div");
value.id = "value";
value.textContent = counter;
container.appendChild(value);

// Bottone +
const btnPlus = document.createElement("button");
btnPlus.textContent = "+";
btnPlus.classList.add("increase");
container.appendChild(btnPlus);

// Bottone -
const btnMinus = document.createElement("button");
btnMinus.textContent = "-";
btnMinus.classList.add("decrease");
container.appendChild(btnMinus);

// Eventi click
btnPlus.addEventListener("click", () => {
  counter++;
  value.textContent = counter;
});

btnMinus.addEventListener("click", () => {
  counter--;
  value.textContent = counter;
});

// Aggiunge il tutto alla pagina
document.body.appendChild(container);