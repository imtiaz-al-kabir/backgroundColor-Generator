let button1 = document.getElementById("btn1");
let button2 = document.getElementById("btn2");
let color = "#051937";
let color2 = "#A8EB12";

button1.addEventListener("click", () => {
  let hexCode = "123456789abcdef";
  color = "#";
  for (let i = 0; i < 6; i++) {
    color = color + hexCode[Math.floor(Math.random() * 16)];
  }
  document.body.style.backgroundImage = `linear-gradient(to right ,${color}, ${color2})`;
});
button2.addEventListener("click", () => {
  let hexCode = "123456789abcdef";
  color2 = "#";
  for (let i = 0; i < 6; i++) {
    color2 = color2 + hexCode[Math.floor(Math.random() * 16)];
  }
  document.body.style.backgroundImage = `linear-gradient(to right ,${color}, ${color2})`;
});
