window.AppPaint = {
  open() {
    const body = document.createElement("div");
    body.className = "paint-container";
    body.innerHTML = `
      <div class="paint-toolbar">
        <label>Color: <input type="color" id="p-color" value="#0055ff"></label>
        <label>Size: <input type="range" id="p-size" min="1" max="20" value="3"></label>
        <button id="p-clear" class="aero-button-sm" style="color:#000">Clear</button>
      </div>
      <div class="paint-canvas-holder">
        <canvas class="paint-canvas" width="300" height="180"></canvas>
      </div>
    `;

    const canvas = body.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    let painting = false;

    const startDraw = (e) => {
      painting = true;
      draw(e);
    };
    const endDraw = () => {
      painting = false;
      ctx.beginPath();
    };
    const draw = (e) => {
      if (!painting) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      ctx.lineWidth = body.querySelector("#p-size").value;
      ctx.lineCap = "round";
      ctx.strokeStyle = body.querySelector("#p-color").value;

      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
    };

    canvas.addEventListener("pointerdown", startDraw);
    canvas.addEventListener("pointerup", endDraw);
    canvas.addEventListener("pointermove", draw);

    body.querySelector("#p-clear").addEventListener("click", () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    });

    window.WM.createWindow({
      id: "paint-" + Date.now(),
      title: "Paint",
      icon: "🎨",
      width: 340,
      height: 260,
      contentElement: body
    });
  }
};