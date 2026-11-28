const boxes = document.querySelectorAll(".box");
const colorText = document.querySelector("#colorText");
const easyBtn = document.querySelector("#easy");
const mediumBtn = document.querySelector("#medium");
const hardBtn = document.querySelector("#hard");

let count = 3;
let correctColor = "";

function randomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function newRound() {
  boxes.forEach(function (box, i) {
    if (i < count) {
      box.style.backgroundColor = randomColor();
    } else {
      box.style.backgroundColor = "white";
    }
  });

  const index = Math.floor(Math.random() * count);
  correctColor = boxes[index].style.backgroundColor;
  colorText.textContent = correctColor;
}

function setLevel(newCount, btn) {
  count = newCount;
  easyBtn.classList.remove("active");
  mediumBtn.classList.remove("active");
  hardBtn.classList.remove("active");
  btn.classList.add("active");
  newRound();
}

easyBtn.addEventListener("click", function () {
  setLevel(3, easyBtn);
});

mediumBtn.addEventListener("click", function () {
  setLevel(6, mediumBtn);
});

hardBtn.addEventListener("click", function () {
  setLevel(9, hardBtn);
});

boxes.forEach(function (box) {
  box.addEventListener("click", function () {
    if (box.style.backgroundColor === "white") {
      return;
    }

    if (box.style.backgroundColor === correctColor) {
      Swal.fire({ title: "სწორია! 🎉", icon: "success" });
      newRound();
    } else {
      Swal.fire({ title: "არასწორია 😢", icon: "error" });
    }
  });
});

newRound();
