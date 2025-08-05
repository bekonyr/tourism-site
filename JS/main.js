document.addEventListener("DOMContentLoaded", () => {
  const burgerBtn = document.getElementById("burger");
  const burgerContent = document.getElementById("burger-content");

  burgerBtn.addEventListener("click", () => {
    burgerContent.classList.toggle("active");
  });
});
