const siteHeader = document.querySelector(".site-header");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const filterButtons = document.querySelectorAll(".filter-chip");
const productCards = document.querySelectorAll(".product-card");
const mobileLinks = mobileMenu.querySelectorAll("a");
const sliderTrack = document.getElementById("sliderTrack");
const sliderDots = document.querySelectorAll("#sliderDots .slider-dot");
const totalSlides = sliderDots.length;
let currentSlide = 0;

function syncHeaderState() {
  if (!siteHeader) {
    return;
  }

  siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
}

syncHeaderState();
window.addEventListener("scroll", syncHeaderState, { passive: true });

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("is-open");
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("is-open");
      menuToggle.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function updateSlider(index) {
  if (!sliderTrack || !totalSlides) {
    return;
  }

  currentSlide = (index + totalSlides) % totalSlides;
  sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

  sliderDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === currentSlide);
  });
}

if (sliderTrack && totalSlides) {
  sliderDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      updateSlider(Number(dot.dataset.slide));
    });
  });

  setInterval(() => {
    updateSlider(currentSlide + 1);
  }, 5000);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const activeFilter = button.dataset.filter;

    filterButtons.forEach((chip) => chip.classList.remove("is-active"));
    button.classList.add("is-active");

    productCards.forEach((card) => {
      const shouldShow =
        activeFilter === "all" || card.dataset.category === activeFilter;

      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});
