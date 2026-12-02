const statusMessage = document.querySelector("#stats-status");
const cards = [...document.querySelectorAll(".stats-grid picture")];

function updateCard(card, image) {
  card.hidden = image.naturalWidth === 0;
  statusMessage.hidden = cards.some((item) => !item.hidden);
}

for (const card of cards) {
  const image = card.querySelector("img");
  const update = () => updateCard(card, image);

  image.addEventListener("load", update);
  image.addEventListener("error", update);
  update();
}

window.setTimeout(() => {
  statusMessage.textContent = "The live cards are taking longer than usual to load.";
}, 5000);
