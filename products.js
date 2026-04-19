const siteHeader = document.querySelector(".site-header");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const productSearch = document.getElementById("productSearch");
const productFilters = document.querySelectorAll("#productFilters .filter-chip");
const productCards = document.querySelectorAll("#productGrid .product-card");
const mobileLinks = mobileMenu?.querySelectorAll("a") || [];

let activeFilter = "all";
let activeQuery = "";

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

function updateProducts() {
  let visibleCount = 0;

  productCards.forEach((card) => {
    const category = card.dataset.category;
    const name = (card.dataset.name || "").toLowerCase();
    const text = card.textContent.toLowerCase();
    const matchesFilter = activeFilter === "all" || category === activeFilter;
    const matchesQuery =
      !activeQuery || name.includes(activeQuery) || text.includes(activeQuery);
    const shouldShow = matchesFilter && matchesQuery;

    card.classList.toggle("is-hidden", !shouldShow);

    if (shouldShow) {
      visibleCount += 1;
    }
  });
}

productFilters.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    productFilters.forEach((chip) => chip.classList.remove("is-active"));
    button.classList.add("is-active");

    updateProducts();
  });
});

productSearch?.addEventListener("input", (event) => {
  activeQuery = event.target.value.trim().toLowerCase();
  updateProducts();
});

updateProducts();
