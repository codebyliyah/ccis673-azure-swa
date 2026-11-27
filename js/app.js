document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll("[data-filter]");
  const items = document.querySelectorAll("#check-list li");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      buttons.forEach((b) => b.classList.add("secondary"));
      btn.classList.remove("secondary");

      items.forEach((item) => {
        const matches = filter === "all" || item.getAttribute("data-category") === filter;
        item.classList.toggle("hidden", !matches);
      });
    });
  });
});
