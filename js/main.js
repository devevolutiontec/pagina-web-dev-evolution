(() => {
  const yearElement = document.getElementById("current-year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  const toggleButton = document.querySelector(".menu-toggle");
  const mainNav = document.getElementById("main-nav");

  if (toggleButton && mainNav) {
    toggleButton.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      toggleButton.setAttribute("aria-expanded", String(isOpen));
    });
  }
})();
