/* =========================================
   1. STATE & DATA
   ========================================= */
let watchListData = JSON.parse(localStorage.getItem("watchListData")) || [];


/* =========================================
   2. DOM ELEMENTS (SELECTORS)
   ========================================= */
// -- Containers --
const mainDiv = document.getElementById("mainDiv");
const movieList = document.querySelector("#movieList");
const watchlistPage = document.getElementById("watchlistPage");
const watchlistContainer = document.getElementById("watchlistContainer");

// -- Buttons & Inputs --
const watchlistBtn = document.getElementById("watchlistBtn");
const backBtn = document.getElementById("backBtn");
const themeToggle = document.getElementById("themeToggle");
let input = document.querySelector("#searchBar");
let addToWatchlist = document.querySelectorAll(".addToWatchlist");

// -- Sorting Links --
let sortNameAsc = document.querySelector("#sortNameAsc");
let sortNameDesc = document.querySelector("#sortNameDesc");
let sortRatingHigh = document.querySelector("#sortRatingHigh");
let sortRatingLow = document.querySelector("#sortRatingLow");

// -- Live NodeLists (Dynamic) --
let titles = document.querySelectorAll(".movieTitle");


/* =========================================
   3. HELPER FUNCTIONS
   ========================================= */

// Helper: Turn the NodeList of cards into a real Array for sorting
// IMPORTANT: Only grab from #movieList to avoid the "Blank Screen" bug
function getCardsArray() {
    let cards = movieList.querySelectorAll(".movieCard");
    return Array.from(cards);
}

// Helper: Save current State to Browser Memory
function savedata() {
    localStorage.setItem("watchListData", JSON.stringify(watchListData));
}


/* =========================================
   4. NAVIGATION, THEME & VIEW SWITCHING
   ========================================= */

// Theme Toggle
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // Change Button Text
    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
    }
});

// Open Watchlist
watchlistBtn.addEventListener("click", () => {
    mainDiv.style.display = "none";
    watchlistPage.style.display = "block";
});

// Close Watchlist
backBtn.addEventListener("click", () => {
    watchlistPage.style.display = "none";
    mainDiv.style.display = "block";
});


/* =========================================
   5. SEARCH & SORTING LOGIC
   ========================================= */

// -- Search Bar Logic --
input.addEventListener("input", function () {
    titles.forEach((title) => {
        // We need to check parentElement because title is inside the card
        if (title.textContent.toUpperCase().includes(input.value.toUpperCase())) {
            title.parentElement.style.display = "flex";
        } else {
            title.parentElement.style.display = "none";
        }
    });
});

// -- Sorting: A-Z --
sortNameAsc.addEventListener("click", function (e) {
    e.preventDefault();
    let cards = getCardsArray();

    cards.sort((a, b) => {
        let title1 = a.querySelector(".movieTitle").textContent.trim();
        let title2 = b.querySelector(".movieTitle").textContent.trim();
        return title1.localeCompare(title2);
    });

    cards.forEach(card => movieList.appendChild(card));
});

// -- Sorting: Z-A --
sortNameDesc.addEventListener("click", function (e) {
    e.preventDefault();
    let cards = getCardsArray();

    cards.sort((a, b) => {
        let title1 = a.querySelector(".movieTitle").textContent.trim();
        let title2 = b.querySelector(".movieTitle").textContent.trim();
        return title2.localeCompare(title1);
    });

    cards.forEach(card => movieList.appendChild(card));
});

// -- Sorting: Rating High to Low --
sortRatingHigh.addEventListener("click", function (e) {
    e.preventDefault();
    let cards = getCardsArray();

    cards.sort((a, b) => {
        let rating1 = parseFloat(a.querySelector(".movieRating").textContent.replace("⭐", ""));
        let rating2 = parseFloat(b.querySelector(".movieRating").textContent.replace("⭐", ""));
        return rating2 - rating1;
    });

    cards.forEach(card => movieList.appendChild(card));
});

// -- Sorting: Rating Low to High --
sortRatingLow.addEventListener("click", function (e) {
    e.preventDefault();
    let cards = getCardsArray();

    cards.sort((a, b) => {
        let rating1 = parseFloat(a.querySelector(".movieRating").textContent.replace("⭐", ""));
        let rating2 = parseFloat(b.querySelector(".movieRating").textContent.replace("⭐", ""));
        return rating1 - rating2;
    });

    cards.forEach(card => movieList.appendChild(card));
});


/* =========================================
   6. WATCHLIST INTERACTION (ADD)
   ========================================= */

addToWatchlist.forEach((btn) => {
    btn.addEventListener("click", function () {
        // 1. Clone the Card
        const cardClone = this.parentElement.cloneNode(true);

        // 2. Get Data
        const movieTitle = cardClone.querySelector(".movieTitle").textContent.trim();
        const movieImg = cardClone.querySelector("img").src;
        const btnClone = cardClone.querySelector(".addToWatchlist");

        // 3. Change Button to "X"
        btnClone.textContent = "X";
        btnClone.className = "removeFromWatchlist";

        btnClone.addEventListener("click", function () {
            cardClone.remove(); // Visual Remove
            watchListData = watchListData.filter((movie) => movie.title !== movieTitle); // Data Remove
            savedata();
        });

        // 4. Duplicate Check
        let isDuplicate = watchListData.some((movie) => movie.title === movieTitle);
        if (isDuplicate) {
            alert("Already in watchlist!");
            cardClone.remove();
            return;
        }

        // 5. Add to Screen & Data
        watchlistContainer.appendChild(cardClone);
        watchListData.push({
            title: movieTitle,
            image: movieImg,
        });

        savedata();
    });
});


/* =========================================
   7. INITIALIZATION (ON LOAD)
   ========================================= */

// Rebuild Watchlist from LocalStorage on refresh
watchListData.forEach((movieData) => {
    const card = document.createElement("div");
    card.className = "movieCard";

    const btn = document.createElement("button");
    btn.className = "removeFromWatchlist";
    btn.textContent = "X";

    btn.addEventListener("click", function () {
        card.remove();
        watchListData = watchListData.filter((m) => m.title !== movieData.title);
        savedata();
    });

    const img = document.createElement("img");
    img.src = `${movieData.image}`;
    img.alt = movieData.title;
    img.referrerPolicy = "no-referrer";

    const title = document.createElement("div");
    title.className = "movieTitle";
    title.textContent = `${movieData.title}`;

    card.appendChild(btn);
    card.appendChild(img);
    card.appendChild(title);

    watchlistContainer.appendChild(card);
});