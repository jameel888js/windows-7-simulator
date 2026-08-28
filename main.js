/* ==========================================================================
   CONFIG & GLOBAL SYSTEM SETTINGS
   Easily customize system flags, formats, users, and apps here.
   ========================================================================== */
const CONFIG = {
  username: "Owner",
  clockFormat: "12h", // "12h" or "24h"
  showBattery: true,
  showNetwork: true,
  showVolume: true,
  defaultWallpaper: "linear-gradient(135deg, #1e528e 0%, #0d2847 100%)",
  bootDurationMs: 2200,
};

window.SYSTEM_STATE = {
  activeWindows: [],
  focusedWindowId: null,
  isLoggedIn: false
};

document.addEventListener("DOMContentLoaded", () => {
  // Sync usernames in UI
  document.getElementById("login-username-label").textContent = CONFIG.username;
  document.getElementById("menu-username-label").textContent = CONFIG.username;

  // Run initial boot sequence
  setTimeout(() => {
    document.getElementById("boot-screen").classList.remove("active");
    document.getElementById("login-screen").classList.add("active");
  }, CONFIG.bootDurationMs);

  // Setup Login listeners
  const loginBtn = document.getElementById("login-submit-btn");
  const loginPass = document.getElementById("login-password");
  
  const handleLogin = () => {
    document.getElementById("login-screen").classList.remove("active");
    document.getElementById("desktop").classList.add("active");
    SYSTEM_STATE.isLoggedIn = true;
  };

  loginBtn.addEventListener("click", handleLogin);
  loginPass.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleLogin();
  });

  // Fullscreen Enabler
  const setupFullscreen = (btnId) => {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.addEventListener("click", () => {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      });
    }
  };
  setupFullscreen("fullscreen-toggle-btn");

  // Shutdown & Restart handlers
  const triggerShutdown = (msg, callback) => {
    document.getElementById("desktop").classList.remove("active");
    const shutScreen = document.getElementById("shutdown-screen");
    document.getElementById("shutdown-text").textContent = msg;
    shutScreen.classList.add("active");

    setTimeout(() => {
      shutScreen.classList.remove("active");
      if (callback) callback();
    }, 2000);
  };

  document.getElementById("btn-shutdown").addEventListener("click", () => {
    triggerShutdown("Shutting down...", () => {
      document.body.innerHTML = "<div style='color:white;text-align:center;margin-top:20%'>System Stopped. Refresh browser to power on.</div>";
    });
  });

  document.getElementById("btn-restart").addEventListener("click", () => {
    triggerShutdown("Restarting...", () => {
      document.getElementById("boot-screen").classList.add("active");
      setTimeout(() => {
        document.getElementById("boot-screen").classList.remove("active");
        document.getElementById("login-screen").classList.add("active");
      }, CONFIG.bootDurationMs);
    });
  });

  document.getElementById("btn-logoff").addEventListener("click", () => {
    triggerShutdown("Logging off...", () => {
      document.getElementById("login-screen").classList.add("active");
    });
  });
});