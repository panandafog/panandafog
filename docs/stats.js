const darkMode = window.matchMedia("(prefers-color-scheme: dark)");
const cards = [...document.querySelectorAll(".stats-grid picture")];
const snapshotNote = document.querySelector("#stats-snapshot");

function activeSource(card) {
  return card.querySelector(darkMode.matches ? "source" : "img");
}

function updateSnapshotNote() {
  snapshotNote.hidden = cards.every((card) => activeSource(card).dataset.liveState === "ready");
}

function refreshCards() {
  updateSnapshotNote();
  const theme = darkMode.matches ? "github_dark" : "github";

  for (const card of cards) {
    const source = activeSource(card);
    if (source.dataset.liveState) continue;

    const endpoint = new URL(`https://github-profile-summary-cards.vercel.app/api/cards/${card.dataset.card}`);
    endpoint.searchParams.set("username", "panandafog");
    endpoint.searchParams.set("theme", theme);
    if (card.dataset.card === "productive-time") endpoint.searchParams.set("utcOffset", "3");

    const liveImage = new Image();
    source.dataset.liveState = "loading";
    liveImage.onload = () => {
      source.setAttribute(source.tagName === "SOURCE" ? "srcset" : "src", endpoint.href);
      source.dataset.liveState = "ready";
      updateSnapshotNote();
    };
    liveImage.onerror = () => {
      delete source.dataset.liveState;
    };
    liveImage.src = endpoint.href;
  }
}

window.addEventListener("load", refreshCards, { once: true });
darkMode.addEventListener("change", refreshCards);
