class WindowManager {
  constructor() {
    this.container = document.getElementById("window-layer");
    this.windows = new Map();
    this.zIndexCounter = 100;
  }

  createWindow({ id, title, icon, width = 360, height = 240, contentElement }) {
    if (this.windows.has(id)) {
      const win = this.windows.get(id);
      this.restoreWindow(id);
      this.focusWindow(id);
      return win;
    }

    const winElem = document.createElement("div");
    winElem.className = "win-window";
    winElem.id = `window-${id}`;
    
    // Proportional positioning responsive to viewport
    const vp = document.getElementById("simulator-viewport");
    const maxLeft = Math.max(10, (vp.clientWidth - width) / 2);
    const maxTop = Math.max(10, (vp.clientHeight - height) / 2);
    
    winElem.style.width = `${width}px`;
    winElem.style.height = `${height}px`;
    winElem.style.left = `${maxLeft}px`;
    winElem.style.top = `${maxTop}px`;
    winElem.style.zIndex = ++this.zIndexCounter;

    winElem.innerHTML = `
      <div class="win-titlebar">
        <div class="win-title-content">
          <span>${icon}</span>
          <span>${title}</span>
        </div>
        <div class="win-controls">
          <div class="win-btn minimize">_</div>
          <div class="win-btn maximize">□</div>
          <div class="win-btn close">✕</div>
        </div>
      </div>
      <div class="win-body"></div>
    `;

    winElem.querySelector(".win-body").appendChild(contentElement);
    this.container.appendChild(winElem);

    const winObj = {
      id,
      title,
      icon,
      element: winElem,
      isMaximized: false,
      isMinimized: false,
      prevBounds: {}
    };

    this.windows.set(id, winObj);
    this.bindWindowEvents(winObj);
    this.focusWindow(id);
    
    if (window.Taskbar) window.Taskbar.addTask(winObj);
    return winObj;
  }

  bindWindowEvents(winObj) {
    const el = winObj.element;
    const titlebar = el.querySelector(".win-titlebar");

    // Pointer-events touch drag engine
    let isDragging = false;
    let startX = 0, startY = 0, initialLeft = 0, initialTop = 0;

    titlebar.addEventListener("pointerdown", (e) => {
      if (winObj.isMaximized || e.target.classList.contains("win-btn")) return;
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      initialLeft = el.offsetLeft;
      initialTop = el.offsetTop;
      titlebar.setPointerCapture(e.pointerId);
      this.focusWindow(winObj.id);
    });

    titlebar.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      el.style.left = `${initialLeft + dx}px`;
      el.style.top = `${initialTop + dy}px`;
    });

    titlebar.addEventListener("pointerup", (e) => {
      isDragging = false;
      try { titlebar.releasePointerCapture(e.pointerId); } catch (_) {}
    });

    // Double tap titlebar to maximize / restore
    let lastTap = 0;
    titlebar.addEventListener("pointerdown", () => {
      const now = Date.now();
      if (now - lastTap < 300) {
        this.toggleMaximize(winObj.id);
      }
      lastTap = now;
    });

    // Control buttons
    el.querySelector(".minimize").addEventListener("click", () => this.minimizeWindow(winObj.id));
    el.querySelector(".maximize").addEventListener("click", () => this.toggleMaximize(winObj.id));
    el.querySelector(".close").addEventListener("click", () => this.closeWindow(winObj.id));
    el.addEventListener("pointerdown", () => this.focusWindow(winObj.id));
  }

  focusWindow(id) {
    const winObj = this.windows.get(id);
    if (!winObj) return;
    this.windows.forEach(w => w.element.classList.remove("active-window"));
    winObj.element.classList.add("active-window");
    winObj.element.style.zIndex = ++this.zIndexCounter;
    SYSTEM_STATE.focusedWindowId = id;
    if (window.Taskbar) window.Taskbar.updateActiveState(id);
  }

  minimizeWindow(id) {
    const winObj = this.windows.get(id);
    if (!winObj) return;
    winObj.isMinimized = true;
    winObj.element.classList.add("minimized");
    if (window.Taskbar) window.Taskbar.updateActiveState(null);
  }

  restoreWindow(id) {
    const winObj = this.windows.get(id);
    if (!winObj) return;
    winObj.isMinimized = false;
    winObj.element.classList.remove("minimized");
    this.focusWindow(id);
  }

  toggleMaximize(id) {
    const winObj = this.windows.get(id);
    if (!winObj) return;
    winObj.isMaximized = !winObj.isMaximized;
    winObj.element.classList.toggle("maximized", winObj.isMaximized);
  }

  closeWindow(id) {
    const winObj = this.windows.get(id);
    if (!winObj) return;
    this.container.removeChild(winObj.element);
    this.windows.delete(id);
    if (window.Taskbar) window.Taskbar.removeTask(id);
  }
}

window.WM = new WindowManager();