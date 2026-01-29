document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const heroId = params.get("id");

  if (!heroId) {
    alert("Нет id в URL");
    return;
  }

  try {
    const response = await fetch("./data/heroes.json");
    const heroes = await response.json();
    const hero = heroes.find(h => h.id === heroId);

    if (!hero) {
      alert("Герой не найден");
      return;
    }

    const fields = [
      "surname", "name", "patronymic", "rank",
      "birthDate", "deathDate", "birthPlace", "servicePlace",
      "militaryPath", "awards", "achievements",
      "treePlace", "tree", "coordinates", "initiative"
    ];

    fields.forEach(key => {
      const el = document.getElementById(key);
      if (el) el.textContent = hero[key] || "Не известно";
    });

    document.getElementById("hero-photo").src = hero.photo;
    document.getElementById("videoLink").src = hero.videoLink;

  } catch (err) {
    console.error("Ошибка загрузки героя:", err);
  }
});
