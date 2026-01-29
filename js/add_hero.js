console.log("add_hero.js загружен");

document.addEventListener('DOMContentLoaded', () => {
  console.log("add_hero.js загружен в dom");
  const heroForm = document.getElementById("heroForm");
  const submitBtn = document.getElementById("submitBtn"); 

  function showToast(message, isError = false, duration = 2500, onHidden = null) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.style.display = 'block';
    toast.textContent = message;
    toast.style.backgroundColor = isError ? '#e74c3c' : '#2ecc71';
    toast.classList.add('show');

    setTimeout(() => {
      console.log("приветт");
      toast.classList.remove('show');
      if (onHidden && typeof onHidden === 'function') {
        onHidden();
        console.log("привет после убирания");
      }
    }, duration);
  }

  if (!heroForm || !submitBtn) {
    console.error("Форма или кнопка не найдены!");
    return;
  }

  submitBtn.addEventListener('click', async () => {
    const formData = new FormData(heroForm);

    const requiredFields = [
      "military", "field1", "field2", "field3", "field4",
      "field13", "field14", "field15", "field16", "field20"
    ];

    let valid = true;
    requiredFields.forEach(name => {
      const input = heroForm.querySelector(`[name="${name}"]`);
      let isEmpty = false;

      if (name === "field13") {
        isEmpty = !input.files || input.files.length === 0;
      } else {
        isEmpty = !input || !input.value.trim();
      }

      if (isEmpty) {
        valid = false;
        if (name !== "field13") {
          input.style.borderBottom = "5px solid red";
        } else {
          const fileLable = document.getElementsByClassName('file-label')[0];
          console.log(fileLable);
          if (fileLable) {
            fileLable.classList += ' error';
            console.log("ыы");
          }
        }
      } else {
        if (name !== "field13") {
          input.style.border = "";
        } else {
          const fileLable = input.closest('.file-label');
          if (fileLable) {
            fileLable.classList -= ' error';
          }
        }
      }
    });

    if (!valid) {
      showToast("Заполните все обязательные поля!", true, 2500);
      return;
    }

    try {
      const heroFormData = new FormData();
      const textFields = [
        "military", "field1", "field2", "field3", "field4", "field5",
        "field6", "field7", "field9", "field10", "field11", "field12"
      ];
      
      textFields.forEach(field => {
        const value = formData.get(field) || "";
        heroFormData.append(field, value);
      });

      const photoFile = formData.get("field13");
      if (photoFile instanceof File && photoFile.name) {
        heroFormData.append("photo", photoFile);
      }

      console.log("Отправка героя на сервер...");

      const heroResponse = await fetch("http://127.0.0.1:5501/saveHero", {
        method: "POST",
        body: heroFormData
      });

      if (!heroResponse.ok) {
        const errorText = await heroResponse.text();
        throw new Error(`Ошибка сохранения героя: ${heroResponse.status} — ${errorText}`);
      }

      const heroResult = await heroResponse.json();
      console.log("Герой сохранён:", heroResult);

      const user = {
        surname: formData.get("field14") || "",
        name: formData.get("field15") || "",
        patronymic: formData.get("field16") || "",
        relation: formData.get("field17") || "",
        organization: formData.get("field18") || "",
        phone: formData.get("field19") || "",
        email: formData.get("field20") || "",
        heroAdded: `${formData.get("field1") || ""} ${formData.get("field2") || ""} ${formData.get("field3") || ""}`,
        addedAt: new Date().toISOString()
      };

      console.log("Отправка данных пользователя...");

      const userResponse = await fetch("http://127.0.0.1:5501/saveUser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user)
      });

      if (!userResponse.ok) {
        throw new Error(`Ошибка сохранения пользователя: ${userResponse.status}`);
      }

      const userResult = await userResponse.json();
      console.log("Пользователь сохранён:", userResult);

      showToast("Данные успешно сохранены!", false, 2500, () => {
        heroForm.reset();
        const photoLabel = document.getElementById('photoLabel');
        if (photoLabel) {
          photoLabel.textContent = "Фотография *";
        }
      });

    } catch (err) {
      console.error("Ошибка при сохранении:", err);
      showToast("Ошибка при сохранении данных!", true, 2500);
    }
  });

  console.log("конец h");
  console.log("Форма в DOM:", heroForm);
});