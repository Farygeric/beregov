document.addEventListener('DOMContentLoaded', () => {
    const select = document.getElementById("select");
    const arrow = document.getElementById("selectArrow");
    const photoInput = document.getElementById("photo");
    const photoLabel = document.getElementById("photoLabel");
    console.log("привет дом")

  if (select && arrow) {
    let isOpen = false;
    select.addEventListener("click", () => {
      isOpen = !isOpen;
      arrow.classList.toggle("rotated", isOpen);
    });

    document.addEventListener("click", (e) => {
      if (!select.contains(e.target)) {
        isOpen = false;
        arrow.classList.remove("rotated");
      }
    });
  }

  if (photoInput && photoLabel) {
    photoInput.addEventListener("change", () => {
      if (photoInput.files?.length > 0) {
        photoLabel.textContent = photoInput.files[0].name;
      } else {
        photoLabel.textContent = "Фотография *";
      }
    });
  }
  console.log("скрипт к")
});