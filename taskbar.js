window.Taskbar = {
  tasksContainer: null,

  init() {
    this.tasksContainer = document.getElementById("taskbar-tasks");
    this.startClock();
    
    // Show Desktop peek
    document.getElementById("show-desktop-peek").addEventListener("click", () => {
      window.WM.windows.forEach(w => window.WM.minimizeWindow(w.id));
    });
  },

  startClock() {
    const clockTime = document.getElementById("clock-time");
    const clockDate = document.getElementById("clock-date");

    const update = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, '0');

      if (CONFIG.clockFormat === "12h") {
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        clockTime.textContent = `${hours}:${minutes} ${ampm}`;
      } else {
        clockTime.textContent = `${String(hours).padStart(2, '0')}:${minutes}`;
      }

      clockDate.textContent = now.toISOString().split('T')[0];
    };
    
    update();
    setInterval(update, 1000);
  },

  addTask(winObj) {
    const item = document.createElement("div");
    item.className = "taskbar-item active";
    item.id = `task-${winObj.id}`;
    item.innerHTML = `<span>${winObj.icon}</span><span>${winObj.title}</span>`;

    item.addEventListener("click", () => {
      if (winObj.isMinimized || SYSTEM_STATE.focusedWindowId !== winObj.id) {
        window.WM.restoreWindow(winObj.id);
      } else {
        window.WM.minimizeWindow(winObj.id);
      }
    });

    this.tasksContainer.appendChild(item);
  },

  updateActiveState(activeId) {
    document.querySelectorAll(".taskbar-item").forEach(t => t.classList.remove("active"));
    if (activeId) {
      const el = document.getElementById(`task-${activeId}`);
      if (el) el.classList.add("active");
    }
  },

  removeTask(id) {
    const el = document.getElementById(`task-${id}`);
    if (el) this.tasksContainer.removeChild(el);
  }
};

document.addEventListener("DOMContentLoaded", () => window.Taskbar.init());