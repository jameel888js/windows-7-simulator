window.AppNotepad = {
  open(initialText = "") {
    const body = document.createElement("div");
    body.className = "notepad-container";
    body.innerHTML = `
      <div class="app-menubar">
        <span class="app-menu-btn" id="np-save">Save</span>
        <span class="app-menu-btn" id="np-clear">Clear</span>
      </div>
      <textarea class="notepad-textarea" placeholder="Start typing...">${initialText || localStorage.getItem("win7_notepad") || ""}</textarea>
    `;

    const txtArea = body.querySelector(".notepad-textarea");
    body.querySelector("#np-save").addEventListener("click", () => {
      localStorage.setItem("win7_notepad", txtArea.value);
      alert("File saved locally!");
    });
    body.querySelector("#np-clear").addEventListener("click", () => {
      txtArea.value = "";
    });

    window.WM.createWindow({
      id: "notepad-" + Date.now(),
      title: "Notepad",
      icon: "📝",
      width: 320,
      height: 220,
      contentElement: body
    });
  }
};