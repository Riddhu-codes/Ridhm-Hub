const menuButton = document.querySelector(".menu-button");
const mobileMenu = document.querySelector(".mobile-menu");
const searchButton = document.querySelector(".search-button");
const searchOverlay = document.querySelector(".search-overlay");
const searchClose = document.querySelector(".search-close");
const searchInput = document.querySelector("#search-input");
const searchForm = document.querySelector(".search-form");
const toast = document.querySelector(".toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

menuButton.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  mobileMenu.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("menu-open", open);
  menuButton.innerHTML = open
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    mobileMenu.setAttribute("aria-hidden", "true");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
    document.body.classList.remove("menu-open");
  });
});

searchButton.addEventListener("click", () => {
  searchOverlay.classList.add("open");
  searchOverlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("overlay-open");
  window.setTimeout(() => searchInput.focus(), 220);
});

function closeSearch() {
  searchOverlay.classList.remove("open");
  searchOverlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("overlay-open");
  searchButton.focus();
}

searchClose.addEventListener("click", closeSearch);
searchOverlay.addEventListener("click", (event) => {
  if (event.target === searchOverlay) closeSearch();
});

document.querySelectorAll(".filter-pill").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-pill").forEach((pill) => pill.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const cartCount = document.querySelector(".cart-count");
let savedCount = 0;
document.querySelectorAll(".save-button").forEach((button) => {
  button.addEventListener("click", () => {
    const cardName = button.closest(".product-card").dataset.name;
    const saved = button.classList.toggle("saved");
    button.innerHTML = saved
      ? '<i class="fa-solid fa-heart"></i>'
      : '<i class="fa-regular fa-heart"></i>';
    savedCount += saved ? 1 : -1;
    cartCount.textContent = String(savedCount);
    cartCount.setAttribute("aria-label", `${savedCount} saved creations`);
    showToast(saved ? `${cardName} added to saved creations` : `${cardName} removed`);
  });
});

document.querySelector(".cart-button").addEventListener("click", () => {
  showToast(savedCount ? `${savedCount} creation${savedCount === 1 ? "" : "s"} saved` : "No creations saved yet");
});

const modal = document.querySelector(".image-modal");
const modalImage = modal.querySelector("img");
const modalTitle = modal.querySelector("h2");
document.querySelectorAll(".gallery-card").forEach((card) => {
  card.addEventListener("click", () => {
    modalImage.src = card.dataset.image;
    modalImage.alt = card.dataset.title;
    modalTitle.textContent = card.dataset.title;
    modal.showModal();
  });
});
document.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && searchOverlay.classList.contains("open")) closeSearch();
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const term = searchInput.value.trim().toLowerCase();
  closeSearch();
  if (!term) return;
  document.querySelector("#creations").scrollIntoView({ behavior: "smooth" });
  document.querySelectorAll(".product-card").forEach((card) => {
    const matches = card.dataset.name.toLowerCase().includes(term) ||
      card.dataset.category.toLowerCase().includes(term);
    card.classList.toggle("hidden", term ? !matches : false);
  });
  showToast(term ? `Showing results for “${searchInput.value.trim()}”` : "");
});

document.querySelector("#year").textContent = new Date().getFullYear();
