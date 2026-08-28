window.AppCalculator = {
  open() {
    const body = document.createElement("div");
    body.className = "calc-container";
    body.innerHTML = `
      <div class="calc-display" id="calc-disp">0</div>
      <div class="calc-grid">
        <button class="calc-btn">7</button><button class="calc-btn">8</button><button class="calc-btn">9</button><button class="calc-btn">/</button>
        <button class="calc-btn">4</button><button class="calc-btn">5</button><button class="calc-btn">6</button><button class="calc-btn">*</button>
        <button class="calc-btn">1</button><button class="calc-btn">2</button><button class="calc-btn">3</button><button class="calc-btn">-</button>
        <button class="calc-btn">C</button><button class="calc-btn">0</button><button class="calc-btn">=</button><button class="calc-btn">+</button>
      </div>
    `;

    const disp = body.querySelector("#calc-disp");
    let expr = "";

    body.querySelectorAll(".calc-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const val = btn.textContent;
        if (val === "C") {
          expr = "";
          disp.textContent = "0";
        } else if (val === "=") {
          try {
            expr = String(Function(`'use strict'; return (${expr})`)());
            disp.textContent = expr;
          } catch {
            disp.textContent = "Error";
            expr = "";
          }
        } else {
          expr += val;
          disp.textContent = expr;
        }
      });
    });

    window.WM.createWindow({
      id: "calc",
      title: "Calculator",
      icon: "🔢",
      width: 260,
      height: 240,
      contentElement: body
    });
  }
};