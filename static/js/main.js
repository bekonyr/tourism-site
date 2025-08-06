document.addEventListener("DOMContentLoaded", () => {
  const burgerBtn = document.getElementById("burger-btn");
  const burgerContent = document.getElementById("burger-content");
  const overlay = document.getElementById("overlay");

  function closeMenu() {
    burgerBtn.classList.remove("active");
    burgerContent.classList.remove("active");
    overlay.classList.remove("active");
    history.replaceState(null, null, location.pathname); // URL'ди тазалоо
  }

  burgerBtn.addEventListener("click", () => {
    const isOpen = burgerContent.classList.contains("active");
    if (!isOpen) {
      history.pushState({ menuOpen: true }, ""); // Back басканда жабылсын
    }
    burgerBtn.classList.toggle("active");
    burgerContent.classList.toggle("active");
    overlay.classList.toggle("active");
  });

  overlay.addEventListener("click", closeMenu);

 
});

// тил алмаштыруу 

document.addEventListener("DOMContentLoaded", () => {
  const langBtn = document.getElementById("lang-btn");
  const langMenu = document.getElementById("lang-menu");

  langBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    langMenu.classList.toggle("active");
  });

  // экрандын башка жерин басканда жабуу
  document.addEventListener("click", (e) => {
    if (!langMenu.contains(e.target)) {
      langMenu.classList.remove("active");
    }
  });
});
