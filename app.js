//alert("테스트")
//let random1 = Math.floor(Math.random() * 6) + 1;
//console.log(random1);
const img1 = document.querySelector(".img1");
const img2 = document.querySelector(".img2");
let win = document.querySelector("h1");

let random1 = Math.floor(Math.random() * 6) + 1;
let random2 = Math.floor(Math.random() * 6) + 1;

img1.src = "images/dice" + random1 + ".png";
img2.src = `images/dice${random2}.png`;

if (random1 > random2) {
  win.innerHTML = "🚩Player1 Win!";
} else if (random1 < random2) {
  win.innerHTML = "Player2 Win!🚩";
} else {
  win.innerHTML = "Draw!";
}
