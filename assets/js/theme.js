(function () {
  var root = document.documentElement;
  var button = document.querySelector("[data-theme-toggle]");
  if (!button) return;

  var query = window.matchMedia("(prefers-color-scheme: dark)");

  function preferred() {
    return query.matches ? "dark" : "light";
  }

  function current() {
    var chosen = root.getAttribute("data-theme");
    if (chosen === "light" || chosen === "dark") return chosen;
    return preferred();
  }

  function paint(theme) {
    var nextIsDark = theme === "dark";
    button.textContent = nextIsDark ? "Light" : "Dark";
    button.setAttribute("aria-pressed", nextIsDark ? "true" : "false");
    button.setAttribute("aria-label", nextIsDark ? "Switch to light mode" : "Switch to dark mode");
  }

  paint(current());

  button.addEventListener("click", function () {
    var next = current() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (error) {}
    paint(next);
  });

  query.addEventListener("change", function () {
    if (!root.hasAttribute("data-theme")) paint(preferred());
  });
})();
