const app = document.getElementById("app");
const modeButton = document.getElementById("mode-button");
const quoteButton = document.getElementById("quote-button");
const status = document.getElementById("status");
const quoteOutput = document.getElementById("quote-output");
const meterFill = document.getElementById("meter-fill");
const board = document.getElementById("arena-board");
const tiltItems = document.querySelectorAll("[data-tilt]");
const magneticButtons = document.querySelectorAll(".magnetic-button");

const quotes = [
  "Брад, сегодня ты выглядишь так, будто сам монтаж качалки решил стать человеком.",
  "Настрой как у Ronnie Coleman, вайб как у топового эдита, а праздник вообще твой.",
  "Даже Tren Twins бы сказали: вот это плотность, вот это подача, вот это брад.",
  "Mellstroy energy, но в версии classy: шумно по эмоции, стильно по визуалу.",
  "Если бы серый цвет умел качаться, он бы выглядел как эта открытка для тебя.",
];

const boardStates = [
  ["ЛУЧШИЙ БРАД", "HYPER EDIT", "GRAY SUPREMACY", "BULKING LEGEND"],
  ["YEAH BUDDY", "MEME MONOLITH", "DAN TO BRAD", "AURA OVERLOAD"],
  ["STEEL MODE", "BROAD SHOULDERS", "ELITE VIBES", "GYM CINEMA"],
];

let turbo = false;
let quoteIndex = 0;
let boardIndex = 0;

function setMousePosition(event) {
  const x = (event.clientX / window.innerWidth) * 100;
  const y = (event.clientY / window.innerHeight) * 100;

  document.documentElement.style.setProperty("--mouse-x", `${x}%`);
  document.documentElement.style.setProperty("--mouse-y", `${y}%`);

  if (app) {
    const xOffset = (event.clientX / window.innerWidth - 0.5) * 18;
    const yOffset = (event.clientY / window.innerHeight - 0.5) * 18;
    app.style.transform = `translate3d(${xOffset * -0.2}px, ${yOffset * -0.2}px, 0)`;
  }
}

function updateTilt(event, element) {
  const rect = element.getBoundingClientRect();
  const px = (event.clientX - rect.left) / rect.width;
  const py = (event.clientY - rect.top) / rect.height;
  const rotateY = (px - 0.5) * 12;
  const rotateX = (0.5 - py) * 12;
  element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
}

function resetTilt(element) {
  element.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
}

function updateQuote() {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  const value = 72 + quoteIndex * 6;

  if (quoteOutput) {
    quoteOutput.textContent = quotes[quoteIndex];
  }

  if (meterFill) {
    meterFill.style.width = `${Math.min(value, 100)}%`;
  }

  if (status) {
    status.textContent = "Новый панчлайн загружен. Уровень брад-энергии вырос.";
  }
}

function updateBoard() {
  boardIndex = (boardIndex + 1) % boardStates.length;
  const lines = board?.querySelectorAll(".board-line") ?? [];

  lines.forEach((line, index) => {
    line.textContent = boardStates[boardIndex][index];
  });
}

function toggleTurbo() {
  turbo = !turbo;
  document.body.classList.toggle("turbo", turbo);

  if (modeButton) {
    modeButton.textContent = turbo ? "Выключить турбо-режим" : "Врубить турбо-режим";
  }

  if (status) {
    status.textContent = turbo
      ? "Турбо-режим активирован. Сайт стал ещё злее, холоднее и эпичнее."
      : "Обычный режим вернулся, но аура всё ещё на месте.";
  }

  updateBoard();
}

function setupMagneticButtons() {
  magneticButtons.forEach((button) => {
    button.addEventListener("mousemove", (event) => {
      const rect = button.getBoundingClientRect();
      const offsetX = event.clientX - rect.left - rect.width / 2;
      const offsetY = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${offsetX * 0.18}px, ${offsetY * 0.18}px)`;
    });

    button.addEventListener("mouseleave", () => {
      button.style.transform = "translate(0px, 0px)";
    });
  });
}

window.addEventListener("mousemove", setMousePosition);

tiltItems.forEach((item) => {
  item.addEventListener("mousemove", (event) => updateTilt(event, item));
  item.addEventListener("mouseleave", () => resetTilt(item));
});

setupMagneticButtons();

modeButton?.addEventListener("click", toggleTurbo);
quoteButton?.addEventListener("click", updateQuote);

window.setInterval(() => {
  updateBoard();
}, 3800);
