const gridContainer = document.querySelector(".grid-container");
const moreBtn = document.querySelector(".more__button");

let displayedHeroes = []; 
const batchSize = 9;     

const urlParams = new URLSearchParams(window.location.search);
const query = urlParams.get("query")?.toLowerCase() || "";

fetch("./data/heroes.json")
  .then(res => res.json())
  .then(data => {
    allHeroes = data.filter(hero => {
      if (!query) return true;
      const fullName = `${hero.surname} ${hero.name} ${hero.patronymic}`.toLowerCase();
      return fullName.includes(query);
    });

    allHeroes = shuffleArray(allHeroes); 
    displayedHeroes = [];
    gridContainer.innerHTML = "";       
    loadMoreHeroes();                    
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

function loadMoreHeroes() {
  const remaining = allHeroes.filter(h => !displayedHeroes.includes(h));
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

  if (displayedHeroes.length >= allHeroes.length) {
    moreBtn.style.display = "none";
  } else {
    moreBtn.style.display = "block"; 
  }
}

moreBtn.addEventListener("click", () => {
  loadMoreHeroes();
});
