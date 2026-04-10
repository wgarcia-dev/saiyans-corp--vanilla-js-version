// API de dragon ball Z

const $fragment = document.createDocumentFragment();
const $modal = document.querySelector("#modal");
const $template = document.querySelector("#characters-template");
const $charactersContainer = document.querySelector(".characters-container");
let currentPage = 1;
let hasMore = true;

async function getDbzWarriors(page = 1) {
  if (!hasMore) return;

  try {
    const response = await fetch(
      `https://dragonball-api.com/api/characters?page=${page}`,
    );
    if (!response.ok) throw { messageError: "La petición ha fallado 😅" };
    const data = await response.json();

    if (data.items.length === 0) {
      hasMore = false;
      return;
    }

    data.items.forEach((warrior) => {
      const cloneTemplate = $template.content.cloneNode(true);
      const $characters = document.createElement("div");
      $characters.classList.add("character-card");

      cloneTemplate.querySelector(".characters-name").textContent =
        warrior.name ?? "Unknown";
      cloneTemplate.querySelector(".characters-image").src =
        warrior.image ?? "../assets/images/anonimo.avif";
      cloneTemplate.querySelector(".characters-ki").textContent =
        warrior.ki ?? "999999";
      cloneTemplate.querySelector(".characters-maxKi").textContent =
        warrior.maxKi ?? "9999";
      cloneTemplate.querySelector(".characters-race").textContent =
        warrior.race ?? "Unknown";

      $characters.dataset.name = warrior.name;
      $characters.dataset.description = warrior.description;

      $characters.append(cloneTemplate);
      $fragment.append($characters);
    });

    $charactersContainer.append($fragment);
  } catch (error) {
    const messageError = error.messageError || "Ocurrió un error";

    $charactersContainer.insertAdjacentHTML(
      "afterend",
      `<h2 style='color: red; text-align: center; margin-top: 4px; letter-spacing: 1.5px; font-weight: 800'>${messageError}</h2>`,
    );
  }
}

document.addEventListener("click", (event) => {
  if (event.target.matches(".characters-btn")) {
    const $card = event.target.closest(".character-card");
    const name = $card.dataset.name;
    const description = $card.dataset.description;
    console.log(event.target.parentElement);

    $modal.querySelector("h2").textContent = name;
    $modal.querySelector("p").textContent = description;
    $modal.showModal();
  }
});

document.addEventListener("DOMContentLoaded", (_) => {
  getDbzWarriors();

  addEventListener("scroll", (_) => {
    let { clientHeight, scrollHeight, scrollTop } = document.documentElement;

    if (scrollTop + clientHeight >= scrollHeight - 100) {
      currentPage++;
      getDbzWarriors(currentPage);
    }
  });
});
