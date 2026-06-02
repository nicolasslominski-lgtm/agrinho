let money = Number(localStorage.getItem("money")) || 0;

let clickPower = Number(localStorage.getItem("clickPower")) || 1;

let autoClickers = Number(localStorage.getItem("autoClickers")) || 0;

let factories = Number(localStorage.getItem("factories")) || 0;

let clickCost = Number(localStorage.getItem("clickCost")) || 10;
let autoCost = Number(localStorage.getItem("autoCost")) || 50;
let factoryCost = Number(localStorage.getItem("factoryCost")) || 200;

const moneyEl = document.getElementById("money");
const clickPowerEl = document.getElementById("clickPower");
const mpsEl = document.getElementById("mps");

function updateUI() {
  moneyEl.textContent = Math.floor(money);

  clickPowerEl.textContent = clickPower;

  mpsEl.textContent =
    autoClickers * 1 +
    factories * 5;

  document.getElementById("clickCost").textContent =
    Math.floor(clickCost);

  document.getElementById("autoCost").textContent =
    Math.floor(autoCost);

  document.getElementById("factoryCost").textContent =
    Math.floor(factoryCost);
}

function saveGame() {
  localStorage.setItem("money", money);
  localStorage.setItem("clickPower", clickPower);
  localStorage.setItem("autoClickers", autoClickers);
  localStorage.setItem("factories", factories);
  localStorage.setItem("clickCost", clickCost);
  localStorage.setItem("autoCost", autoCost);
  localStorage.setItem("factoryCost", factoryCost);
}

document.getElementById("clickBtn")
.addEventListener("click", () => {
  money += clickPower;
  updateUI();
});

document.getElementById("upgradeClick")
.addEventListener("click", () => {
  if (money >= clickCost) {
    money -= clickCost;

    clickPower += 1;

    clickCost = Math.floor(clickCost * 1.7);

    updateUI();
  }
});

document.getElementById("autoClicker")
.addEventListener("click", () => {
  if (money >= autoCost) {
    money -= autoCost;

    autoClickers++;

    autoCost = Math.floor(autoCost * 1.8);

    updateUI();
  }
});

document.getElementById("factory")
.addEventListener("click", () => {
  if (money >= factoryCost) {
    money -= factoryCost;

    factories++;

    factoryCost = Math.floor(factoryCost * 2);

    updateUI();
  }
});

setInterval(() => {
  money += autoClickers;
  money += factories * 5;

  updateUI();
}, 1000);

setInterval(saveGame, 5000);

updateUI();