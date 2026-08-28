const DESKTOP_SHORTCUTS = [
  { id: "comp", title: "Computer", icon: "💻", app: "explorer", path: "C:" },
  { id: "docs", title: "Documents", icon: "📁", app: "explorer", path: "C:/Users/User/Documents" },
  { id: "paint", title: "Paint", icon: "🎨", app: "paint" },
  { id: "notepad", title: "Notepad", icon: "📝", app: "notepad" },
  { id: "calc", title: "Calculator", icon: "🔢", app: "calculator" },
  { id: "bin", title: "Recycle Bin", icon: "🗑️", app: "explorer", path: "C:" }
];

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("desktop-icons");

  DESKTOP_SHORTCUTS.forEach(sc => {
    const item = document.createElement("div");
    item.className = "desktop-icon";
    item.innerHTML = `
      <div class="icon-graphic">${sc.icon}</div>
      <div class="icon-title">${sc.title}</div>
    `;

    // Tap & Double tap launcher for smartphones
    let lastTap = 0;
    item.addEventListener("pointerdown", () => {
      document.querySelectorAll(".desktop-icon").forEach(i => i.classList.remove("selected"));
      item.classList.add("selected");
      
      const currentTime = new Date().getTime();
      const tapLength = currentTime - lastTap;
      if (tapLength < 350 && tapLength > 0) {
        launchApp(sc);
      }
      lastTap = currentTime;
    });

    container.appendChild(item);
  });

  // Clicking on background deselects icons
  document.getElementById("desktop").addEventListener("pointerdown", (e) => {
    if (e.target.id === "desktop" || e.target.id === "desktop-icons") {
      document.querySelectorAll(".desktop-icon").forEach(i => i.classList.remove("selected"));
    }
  });
});

function launchApp(shortcut) {
  if (shortcut.app === "notepad") window.AppNotepad.open();
  if (shortcut.app === "calculator") window.AppCalculator.open();
  if (shortcut.app === "paint") window.AppPaint.open();
  if (shortcut.app === "explorer") window.AppExplorer.open(shortcut.path);
}