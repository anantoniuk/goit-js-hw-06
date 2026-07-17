import { randomNumber, randomColorRGB, randomItem } from "./random.js";

const num = document.querySelector("[data-num]");
const fruit = document.querySelector("[data-fruit]");
const box = document.querySelector("[data-box]");

num.textContent = randomNumber(2, 10);

num.style.color = randomColorRGB();
box.style.backgroundColor = randomColorRGB();

const fruitsArr = ["Яблуко", "Банан", "Апельсин", "Манго"];
fruit.textContent = randomItem(fruitsArr);
