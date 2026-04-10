const $whatsappContainerForm = document.querySelector(
  ".whatsapp-form-container",
);
const $btnWhatsApp = document.querySelector(".whatsapp-button");

const $headerProfile = document.querySelector(".header-menu-profile");
const $headerContainer = document.querySelector(".header-menu-container");
const $headerCheckbox = document.querySelector("#header-menu-checkbox");

const $whatsappForm = document.querySelector("#whatsappForm");
const $whatsappCheckbox = document.querySelector("#whatsapp-button-checkbox");

document.addEventListener("click", (event) => {
  if (
    !$whatsappContainerForm.contains(event.target) &&
    !$btnWhatsApp.contains(event.target)
  ) {
    $whatsappCheckbox.checked = false;
  }

  if (
    !$headerContainer.contains(event.target) &&
    !$headerProfile.contains(event.target)
  ) {
    $headerCheckbox.checked = false;
  }
});

document.addEventListener("submit", (event) => {
  if (event.target === $whatsappForm) {
    event.preventDefault();
    // Colorar el número de precedencia
    const whatsappNumber = "NUMERO_DE_TELEFONO";
    const message = $whatsappForm.querySelector("#whatsappInput").value;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    open(url, "_blank");
  }
});
