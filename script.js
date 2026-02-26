let score = 0;
let level = 1;
let clicks = 0;

const scoreEl = document.getElementById("score");
const levelEl = document.getElementById("level");
const coin = document.getElementById("coin");
const plus = document.getElementById("plus");

const backgrounds = [
    "linear-gradient(135deg,#1e3c72,#2a5298)",
    "linear-gradient(135deg,#42275a,#734b6d)",
    "linear-gradient(135deg,#134e5e,#71b280)",
    "linear-gradient(135deg,#000428,#004e92)",
    "linear-gradient(135deg,#373B44,#4286f4)"
];

const coinColors = [
    "drop-shadow(0 0 10px gold)",
    "drop-shadow(0 0 10px orange)",
    "drop-shadow(0 0 10px cyan)",
    "drop-shadow(0 0 10px lime)",
    "drop-shadow(0 0 15px red)"
];

coin.addEventListener("click", () => {
    score += 1000;
    clicks++;

    scoreEl.textContent = score;

    // +10 animatsiya
    plus.classList.remove("show");
    void plus.offsetWidth;
    plus.classList.add("show");

    // Har 50 bosishda level
    if(clicks % 50 === 0){
        level++;
        levelEl.textContent = level;

        // fon o'zgaradi
        document.body.style.background = backgrounds[level % backgrounds.length];

        // tanga rangi o'zgaradi
        coin.style.filter = coinColors[level % coinColors.length];
    }
});