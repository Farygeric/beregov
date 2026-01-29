let isHovered = false;

const searchForm = document.querySelector(".search__form");
const searchInput = searchForm.querySelector(".search__input");
const label = searchForm.querySelector(".search__lable-text");
const gridContainer = document.querySelector(".grid-container");
const moreBtn = document.querySelector(".more__button");

let allHeroes = [];       
let displayedHeroes = [];
let batchSize = 9;        

const urlParams = new URLSearchParams(window.location.search);
let query = urlParams.get("query")?.toLowerCase() || "";
if (query) searchInput.value = query;

function updateLabel() {
  if (searchInput.value.length > 0 || document.activeElement === searchInput || isHovered) {
    console.log(window.innerWidth);
    if (window.innerWidth <= 400) {
      label.style.transform = "translateY(-1px)";
      label.style.fontSize = "14px";
    } else if (window.innerWidth <= 900) {
      label.style.fontSize = "16px";
    } else {
      label.style.fontSize = "22px";
    }
    label.style.opacity = searchInput.value.length > 0 ? "0" : "1";
  } else {
    if (window.innerWidth <= 400) {
      label.style.transform = "translateY(10%)";
      label.style.fontSize = "18px";
    } else if (window.innerWidth <= 900) {
      label.style.transform = "translateY(5%)";
      label.style.fontSize = "24px";
    } else {
      label.style.fontSize = "28px";
    }
    label.style.opacity = "1";
  }
}

searchForm.addEventListener("mouseenter", () => { isHovered = true; updateLabel(); });
searchForm.addEventListener("mouseleave", () => { isHovered = false; updateLabel(); });
searchInput.addEventListener("focus", updateLabel);
searchInput.addEventListener("blur", updateLabel);
searchInput.addEventListener("input", updateLabel);
updateLabel();

function updateBatchSize() {
  if (window.innerWidth < 550) {
    batchSize = 3;
  } else if (window.innerWidth < 900) {
    batchSize = 6;
  } else {
    batchSize = 9;
  }
}

fetch("./data/heroes.json")
  .then(res => res.json())
  .then(data => {
    allHeroes = shuffleArray(data);
    if (window.location.pathname.endsWith("result.html")) {
      displayedHeroes = [];
      gridContainer.innerHTML = "";
      updateBatchSize();
      loadMoreHeroes(); 
    }
  })
  .catch(err => console.error("Ошибка загрузки heroes.json:", err));

function shuffleArray(array) {
  let shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function getFilteredHeroes(searchQuery) {
  if (!searchQuery) return allHeroes;
  return allHeroes.filter(hero => {
    const fullName = `${hero.surname} ${hero.name} ${hero.patronymic}`.toLowerCase();
    return fullName.includes(searchQuery);
  });
}

function loadMoreHeroes() {
  updateBatchSize(); 
  const filteredHeroes = getFilteredHeroes(query);
  const remaining = filteredHeroes.slice(displayedHeroes.length);
  const nextBatch = remaining.slice(0, batchSize);

  nextBatch.forEach(hero => {
    const card = document.createElement("a");
    card.href = `./hero.html?id=${hero.id}`;
    card.classList.add("card");
    card.innerHTML = `
      <img src="${hero.photo}" class="card__img" alt="${hero.surname} ${hero.name}">
      <div class="card__footer">
        <h3 class="card__text">${hero.surname} ${hero.name} ${hero.patronymic}</h3>
      </div>
    `;
    gridContainer.appendChild(card);
    displayedHeroes.push(hero);
  });

  moreBtn.style.display = displayedHeroes.length < filteredHeroes.length ? "block" : "none";
}

function performSearch() {
  query = searchInput.value.trim().toLowerCase();

  if (!window.location.pathname.endsWith("result.html")) {
    window.location.href = `result.html?query=${encodeURIComponent(query)}`;
  } else {
    displayedHeroes = [];
    gridContainer.innerHTML = "";
    updateBatchSize();
    loadMoreHeroes();
  }
}

searchInput.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); performSearch(); }});
moreBtn.addEventListener("click", () => { loadMoreHeroes(); });

window.addEventListener("resize", () => {
  updateBatchSize();
});
