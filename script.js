document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(
    ".hero-header, .image-section"
  );

  const whatsappBtn = document.querySelector(".btn-whatsapp");

  /* ===============================
     TÍTULO DINÂMICO
  =============================== */
  document.title =
    "Orlando by Guigo " +
    new Date().getFullYear() +
    " - Guiamento Virtual";

  /* ===============================
     BOTÃO WHATSAPP
  =============================== */
  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", () => {
      console.log("Clique no WhatsApp");
    });
  }

  /* ===============================
     ESTADO INICIAL
  =============================== */
  sections.forEach((section) => {
    section.classList.add("hidden-section");
  });

  /* ===============================
     ENTRADA COM INTERSECTION
  =============================== */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show-section");
        }
      });
    },
    {
      threshold: 0.18
    }
  );

  sections.forEach((section) => {
    observer.observe(section);
  });

  /* ===============================
     FADE + SCALE NO SCROLL
  =============================== */
  function animateScroll() {
    const h = window.innerHeight;

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();

      const center = rect.top + rect.height / 2;
      const distance = Math.abs(h / 2 - center);

      const progress = 1 - distance / (h * 0.9);

      const opacity = Math.max(progress, 0.35);
      const scale = 0.96 + opacity * 0.04;

      section.style.opacity = opacity;
      section.style.transform =
        `scale(${scale}) translateZ(0)`;
    });
  }

  /* ===============================
     PARALLAX HERO
  =============================== */
  const hero = document.querySelector(".hero-header");

  function parallaxHero() {
    if (!hero) return;

    const offset = window.scrollY * 0.35;
    hero.style.backgroundPosition =
      `center ${offset}px`;
  }

  /* ===============================
     EVENTS
  =============================== */
  window.addEventListener(
    "scroll",
    () => {
      animateScroll();
      parallaxHero();
    },
    { passive: true }
  );

  window.addEventListener("resize", animateScroll);

  animateScroll();
});

/* =========================================
   ANIMAÇÃO DAS SECTIONS
========================================= */

const sections = document.querySelectorAll(".image-section");

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if (entry.isIntersecting) {
      entry.target.classList.add("show-section");
    }

  });

}, {
  threshold: 0.15
});

sections.forEach((section) => {

  section.classList.add("hidden-section");

  observer.observe(section);
});

/* =========================================
   FEEDBACK SLIDER
========================================= */

const track = document.querySelector(".slider-track");

const cards = document.querySelectorAll(".card");

const nextBtn = document.querySelector(".next");

const prevBtn = document.querySelector(".prev");

const dotsContainer = document.querySelector(".slider-dots");

let currentIndex = 0;

let autoSlide;

/* =========================================
   CREATE DOTS
========================================= */

cards.forEach((_, index) => {

  const dot = document.createElement("span");

  if(index === 0){
    dot.classList.add("active");
  }

  dot.addEventListener("click", () => {

    currentIndex = index;

    updateSlider();

    restartAutoSlide();
  });

  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".slider-dots span");

/* =========================================
   UPDATE SLIDER
========================================= */

function updateSlider(){

  const translateValue = currentIndex * 100;

  track.style.transform =
    `translate3d(-${translateValue}%, 0, 0)`;

  dots.forEach(dot => {
    dot.classList.remove("active");
  });

  dots[currentIndex].classList.add("active");
}

/* =========================================
   NEXT
========================================= */

function nextSlide(){

  currentIndex++;

  if(currentIndex >= cards.length){
    currentIndex = 0;
  }

  updateSlider();
}

/* =========================================
   PREV
========================================= */

function prevSlide(){

  currentIndex--;

  if(currentIndex < 0){
    currentIndex = cards.length - 1;
  }

  updateSlider();
}

/* =========================================
   BUTTON EVENTS
========================================= */

nextBtn.addEventListener("click", () => {

  nextSlide();

  restartAutoSlide();
});

prevBtn.addEventListener("click", () => {

  prevSlide();

  restartAutoSlide();
});

/* =========================================
   AUTO PLAY
========================================= */

function startAutoSlide(){

  autoSlide = setInterval(() => {

    nextSlide();

  }, 5500);
}

function restartAutoSlide(){

  clearInterval(autoSlide);

  startAutoSlide();
}

startAutoSlide();

/* =========================================
   TOUCH MOBILE
========================================= */

let touchStartX = 0;

let touchEndX = 0;

track.addEventListener("touchstart", (e) => {

  touchStartX = e.changedTouches[0].screenX;

}, { passive:true });

track.addEventListener("touchend", (e) => {

  touchEndX = e.changedTouches[0].screenX;

  handleSwipe();

}, { passive:true });

function handleSwipe(){

  const swipeDistance = touchStartX - touchEndX;

  if(swipeDistance > 50){

    nextSlide();

    restartAutoSlide();
  }

  if(swipeDistance < -50){

    prevSlide();

    restartAutoSlide();
  }
}

/* =========================================
   RESIZE FIX
========================================= */

window.addEventListener("resize", () => {

  updateSlider();
});

/* =========================================
   INIT
========================================= */

updateSlider();