
const button = document.getElementById("button");
const button1 = document.getElementById("button1");
const button2 = document.getElementById("button2");
const text = document.getElementById("text");

let count = 0;

button2.addEventListener("click" , function () {
count = count + 1;
text.textContent = count
});

button.addEventListener("click" , function () {
count = count - 1;
text.textContent = count
});

button1.addEventListener("click" , function () {
count = count * 0;
text.textContent = count
});
