document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-button");
  const startMenu = document.getElementById("start-menu");
  const pinnedContainer = document.getElementById("start-pinned-apps");

  // Toggle Start Menu
  startBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    startMenu.classList.toggle("hidden");
  });

  // Close on Outside Click
  document.addEventListener("pointerdown", (e) => {
    if (!startMenu.contains(e.target) && !startBtn.contains(e.target)) {
      startMenu.classList.add("hidden");
    }
  });

  // Populate Pinned Apps
  DESKTOP_SHORTCUTS.forEach(sc => {
    const item = document.createElement("div");
    item.className = "start-app-item";
    item.innerHTML = `<span>${sc.icon}</span><span>${sc.title}</span>`;
    item.addEventListener("click", () => {
      launchApp(sc);
      startMenu.classList.add("hidden");
    });
    pinnedContainer.appendChild(item);
  });

  // Start menu system links
  document.querySelectorAll(".start-link").forEach(link => {
    link.addEventListener("click", () => {
      const app = link.dataset.app;
      const path = link.dataset.path;
      if (app === "explorer") window.AppExplorer.open(path);
      startMenu.classList.add("hidden");
    });
  });
});