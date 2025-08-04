document.addEventListener('DOMContentLoaded', () => {
  const burgerBtn = document.getElementById('burger-btn');
  const menuList = document.getElementById('menu-list');

  burgerBtn.addEventListener('click', () => {
    menuList.classList.toggle('active');
  });

  // Бош жерди басса меню жабылат
  document.addEventListener('click', (e) => {
    if (!menuList.contains(e.target) && !burgerBtn.contains(e.target)) {
      menuList.classList.remove('active');
    }
  });
});


// 🌐 Тил которуу
const translations = {
  ky: {
    home: "Башкы бет",
    about: "Кыргызстан жөнүндө",
    places: "Кооз жерлер",
    contact: "Байланыш",
    "hero-title": "Кыргызстан — Жаратылыш керемети",
    "hero-text": "Көркөм тоолор, тунук көлдөр, бай маданият менен тааныш!",
    "start-tour": "Саякатты башта",
    footer: "Кыргызстан Туризми"
  },
  ru: {
    home: "Главная",
    about: "О Кыргызстане",
    places: "Красивые места",
    contact: "Контакты",
    "hero-title": "Кыргызстан — Чудо природы",
    "hero-text": "Живописные горы, чистые озёра и богатая культура!",
    "start-tour": "Начать тур",
    footer: "Туризм Кыргызстана"
  },
  en: {
    home: "Home",
    about: "About Kyrgyzstan",
    places: "Beautiful Places",
    contact: "Contact",
    "hero-title": "Kyrgyzstan — Nature's Wonder",
    "hero-text": "Explore scenic mountains, clear lakes, and rich culture!",
    "start-tour": "Start Tour",
    footer: "Kyrgyzstan Tourism"
  }
};

function setLanguage(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = translations[lang][key];
  });

  document.querySelectorAll('.lang').forEach(el => el.classList.remove('active'));
  document.querySelector(`.lang[onclick*='${lang}']`).classList.add('active');
}
