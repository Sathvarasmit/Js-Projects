const cards = document.querySelectorAll(".cards");
const Button = document.querySelector("#shuffleBtn");
const parent = document.querySelector(".parent");
let isrunning = false;
let firstCard;
let secondCard;
let firstCardElement;
let secondCardElement;
let isChecking = false;
let arr = ["", "", "", "", "", "", "", ""];
let img = document.querySelectorAll(".image");

// 1. CREATE A "MASTER DECK"
// We save all the initial image sources here once, so we never lose them.
const deck = [];
img.forEach((image) => {
  deck.push(image.getAttribute("src"));
});

initializeGame();

function initializeGame() {
  cards.forEach((cards) =>
    cards.addEventListener("click", function (e) {
      if (isChecking) {
        return;
      }
      let img = this.querySelector(".image");
      let src = img.getAttribute("src");
      img.classList.toggle("image");
      let cellIndex = this.getAttribute("cellIndex");
      isrunning = true;
      updateindex(cellIndex, src, img);
    })
  );
}

function updateindex(index, image, imgElement) {
  arr[index] = image;
  if (!firstCard) {
    firstCard = image;
    firstCardElement = imgElement;
  } else if (!secondCard) {
    secondCard = image;
    secondCardElement = imgElement;
    matchpairs();
  }
}

function matchpairs() {
  isChecking = true;
  if (firstCard == secondCard) {
    let h2 = document.createElement("h2");
    h2.textContent = " Hurray Matched";
    document.body.append(h2);
    setTimeout(() => {
      h2.remove();
      firstCard = null;
      secondCard = null;
      firstCardElement = null;
      secondCardElement = null;
      isChecking = false;
    }, 1000); // Note: 3 seconds is quite long, but I kept your logic
  } else {
    let h2 = document.createElement("h2");
    h2.textContent = "oh not matched";
    document.body.append(h2);
    setTimeout(() => {
      h2.remove();
      firstCardElement.classList.toggle("image");
      secondCardElement.classList.toggle("image");
      firstCard = null;
      secondCard = null;
      firstCardElement = null;
      secondCardElement = null;
      isChecking = false;
    }, 1000);
  }
}

// 2. FIXED SHUFFLE LOGIC
Button.addEventListener("click", function () {
  // Only shuffle if the game is finished (arr is full)
  if (!arr.includes("")) {
    // Hide all images first
    img.forEach((img) => {
      img.classList.add("image");
    });

    // Shuffle the MASTER DECK, not the 'arr'
    deck.sort(() => Math.random() - 0.5);

    // Update HTML images with the new shuffled deck
    for (let i = 0; i < deck.length; i++) {
      img[i].setAttribute("src", deck[i]);
    }

    // IMPORTANT: Reset 'arr' to empty so the game logic starts fresh!
    arr = ["", "", "", "", "", "", "", ""];

    // Reset game variables
    firstCard = null;
    secondCard = null;
    firstCardElement = null;
    secondCardElement = null;
  }
});
