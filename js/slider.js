const cardsContainer = document.getElementById("cards-container");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let heroes = [];
let selectedHeroes = [];
let currentIndex = 0;

function getVisibleCount() {
  return window.innerWidth <= 900 ? 2 : 3;
}

fetch("./data/heroes.json")
  .then(res => res.json())
  .then(data => {
    heroes = data;
    selectedHeroes = shuffleArray(heroes).slice(0, 12);
    renderCards();
    updateSlider(); 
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

function renderCards() {
  cardsContainer.innerHTML = "";
  selectedHeroes.forEach(hero => {
    const card = document.createElement("a");
    card.href = `./hero.html?id=${hero.id}`;
    card.classList.add("card");
    card.innerHTML = `
      <img src="${hero.photo}" class="card__img" alt="${hero.surname} ${hero.name}">
      <div class="card__footer">
        <h3 class="card__text">${hero.surname} ${hero.name} ${hero.patronymic}</h3>
      </div>
    `;
    cardsContainer.appendChild(card);
  });
}

function updateSlider() {
  const visible = getVisibleCount();
  const cards = document.querySelectorAll(".card");
  if (cards.length === 0) return;

  const cardWidth = cards[0].offsetWidth;
  const gap = getActualGap(); 
  const totalCardWidth = cardWidth + gap;

  const pageIndex = Math.floor(currentIndex / visible);
  const pageWidth = visible * cardWidth + (visible - 1) * gap + gap;
  const offset = -pageIndex * pageWidth;

  cardsContainer.style.transform = `translateX(${offset}px)`;

  const circles = document.querySelectorAll(".circle");
  const totalPages = Math.ceil(selectedHeroes.length / visible);
  circles.forEach((c, i) => {
    c.classList.toggle("circle__main", i === pageIndex && i < totalPages);
  });
}

function getActualGap() {
  const container = document.querySelector('.cards-container');
  if (!container) return 70; 

  const style = getComputedStyle(container);
  const gapValue = parseInt(style.gap) || 70;
  return gapValue;
}

function goToPrev() {
  const visible = getVisibleCount();
  const totalPages = Math.ceil(selectedHeroes.length / visible);
  const currentPage = Math.floor(currentIndex / visible);
  if (currentPage > 0) {
    currentIndex = (currentPage - 1) * visible;
    updateSlider();
  }
}

function goToNext() {
  const visible = getVisibleCount();
  const totalPages = Math.ceil(selectedHeroes.length / visible);
  const currentPage = Math.floor(currentIndex / visible);
  if (currentPage < totalPages - 1) {
    currentIndex = (currentPage + 1) * visible;
    updateSlider();
  }
}

prevBtn?.addEventListener("click", goToPrev);
nextBtn?.addEventListener("click", goToNext);

if (window.innerWidth > 900) {
  const cardsWrapper = document.querySelector('.cards-wrapper');
  cardsWrapper?.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (e.deltaY > 0) {
      goToNext();
    } else {
      goToPrev();
    }
  });
}

window.addEventListener('resize', () => {
  const visible = getVisibleCount();
  const currentPage = Math.floor(currentIndex / visible);
  currentIndex = currentPage * visible;
  updateSlider();
});