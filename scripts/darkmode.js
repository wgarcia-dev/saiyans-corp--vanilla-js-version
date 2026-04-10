const $iconMode = document.querySelector(".header-icon");

const darkmode = () => {
  document.body.classList.add("dark");
  $iconMode.classList.replace("fa-sun", "fa-moon");
  localStorage.setItem("theme", "dark");
};

const lightmode = () => {
  document.body.classList.remove("dark");
  $iconMode.classList.replace("fa-moon", "fa-sun");
  localStorage.setItem("theme", "light");
};

$iconMode.addEventListener("click", function () {
  if (this.classList.contains("fa-sun")) {
    console.log("Hola desde sun");
    darkmode();
    return;
  }

  if (this.classList.contains("fa-moon")) {
    console.log("Hola desde moon");
    lightmode();
    return;
  }
});

document.addEventListener("DOMContentLoaded", (_) => {
  const theme = localStorage.getItem("theme") || "light";

  if (theme === "dark") darkmode();
  else lightmode();
});
