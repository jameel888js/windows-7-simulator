window.AppExplorer = {
  open(initialPath = "C:") {
    const body = document.createElement("div");
    body.className = "explorer-container";
    body.innerHTML = `
      <div class="explorer-nav">
        <div class="explorer-path-bar" id="exp-path">${initialPath}</div>
      </div>
      <div class="explorer-body">
        <div class="explorer-sidebar">
          <div class="start-link" data-path="C:">💻 Computer</div>
          <div class="start-link" data-path="C:/Users/User/Documents">📁 Documents</div>
          <div class="start-link" data-path="C:/Users/User/Pictures">🖼️ Pictures</div>
        </div>
        <div class="explorer-view" id="exp-view"></div>
      </div>
    `;

    const view = body.querySelector("#exp-view");
    const pathBar = body.querySelector("#exp-path");

    const renderPath = (targetPath) => {
      pathBar.textContent = targetPath;
      view.innerHTML = "";
      const node = getNodeByPath(targetPath);

      if (node && node.children) {
        Object.keys(node.children).forEach(key => {
          const item = node.children[key];
          const div = document.createElement("div");
          div.className = "folder-item";
          div.innerHTML = `
            <div style="font-size:24px">${item.type === "folder" ? "📁" : "📄"}</div>
            <div>${item.name}</div>
          `;
          div.addEventListener("dblclick", () => {
            if (item.type === "folder") {
              renderPath(`${targetPath}/${item.name}`);
            } else if (item.name.endsWith(".txt")) {
              window.AppNotepad.open(item.content);
            }
          });
          view.appendChild(div);
        });
      }
    };

    body.querySelectorAll(".explorer-sidebar .start-link").forEach(link => {
      link.addEventListener("click", () => renderPath(link.dataset.path));
    });

    renderPath(initialPath);

    window.WM.createWindow({
      id: "explorer-" + Date.now(),
      title: "Windows Explorer",
      icon: "📁",
      width: 360,
      height: 240,
      contentElement: body
    });
  }
};