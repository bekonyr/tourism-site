function toggleMenu(event) {
  event.stopPropagation();
  const nav = document.getElementById('nav');
  nav.classList.toggle('active');

  if (nav.classList.contains('active')) {
    document.addEventListener('click', closeMenuOutside);
  } else {
    document.removeEventListener('click', closeMenuOutside);
  }
}

function closeMenuOutside(e) {
  const nav = document.getElementById('nav');
  const burger = document.querySelector('.burger-menu');
  if (!nav.contains(e.target) && !burger.contains(e.target)) {
    nav.classList.remove('active');
    document.removeEventListener('click', closeMenuOutside);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('.burger-menu').addEventListener('click', toggleMenu);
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
