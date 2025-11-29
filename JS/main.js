const toggleIcon = document.getElementById('toggleIcon');
const sidebar = document.querySelector('.side-navbar');
const links = document.querySelectorAll('.links li');
const spinner = document.querySelector(".spinner");
const HomeContainer = document.querySelector(".home-container");
const NowPlayingContainer = document.querySelector(".nowPlaying-container");
const TopRatedContainer = document.querySelector(".topRated-container");
const PopularContainer = document.querySelector(".popular-container");
const TrendingContainer = document.querySelector(".trending-container");
const UpcomingContainer = document.querySelector(".upcoming-container");
const searchInput = document.getElementById("search");
const searchMovies = document.querySelector(".searchMoviesContainer");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const phoneInput = document.getElementById("phoneInput");
const ageInput = document.getElementById("ageInput");
const passwordInput = document.getElementById("passwordInput");
const rePasswordInput = document.getElementById("rePasswordInput");
const contactBtn = document.querySelector(".sub-btn")
// Sidebar toggle
if (toggleIcon && sidebar) {
    toggleIcon.addEventListener('click', function () {

        toggleIcon.classList.toggle('fa-xmark');
        toggleIcon.classList.toggle('fa-bars');

        if (sidebar.classList.contains('close')) {
            sidebar.classList.remove('close');
            sidebar.classList.add('open');

            setTimeout(() => {
                links.forEach((link, index) => {
                    link.style.transition = `all 0.4s ease-in-out ${index * 0.07}s`;
                    link.style.top = '0';
                    link.style.opacity = '1';
                });
            }, 5);

        } else {
            links.forEach((link) => {
                link.style.transition = `all 0.3s ease-in-out`;
                link.style.top = '300px';
                link.style.opacity = '0';
            });

            setTimeout(() => {
                sidebar.classList.remove('open');
                sidebar.classList.add('close');
            }, 10);
        }
    });
}
let isSearching = false; 


const mainContainers = [
    HomeContainer,
    NowPlayingContainer,
    TopRatedContainer,
    PopularContainer,
    TrendingContainer,
    UpcomingContainer
];

if (searchInput && searchMovies) {
    searchInput.addEventListener('keyup', async function() {
        const query = searchInput.value.trim();

        if (!query) {
            searchMovies.innerHTML = "";
            return;
        }

        const spinner = document.querySelector(".spinner");
        if (spinner) spinner.style.display = "block";

        try {
            const res = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=eba8b9a7199efdcb0ca1f96879b83c44&query=${query}`);
            const data = await res.json();
            const movies = data.results;

            let html = `<div class="row g-4 mt-3 text-white px-4">`;

            if (movies.length > 0) {
                movies.forEach(movie => {
                    html += `
                        <div class="col-md-4">
                            <div class="item mx-3">
                                <div class="item-img position-relative">
                                    <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" 
                                        class="w-100 rounded" alt="${movie.title}">

                                    <div class="layer text-white">
                                        <h1 class="text-center">${movie.title}</h1>
                                        <p>${trimDescription(movie.overview)}</p>
                                        <h6>${movie.release_date || ""}</h6>

                                        <div class="stars mb-4">
                                            ${getStars(movie.vote_average)}
                                        </div>

                                        <div class="rating-circle mt-5 rounded-circle d-inline p-2">
                                            ${movie.vote_average.toFixed(1)}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;
                });
            } else {
                html += `<p class="text-white">No movies found for "${query}"</p>`;
            }

            html += `</div>`;
            searchMovies.innerHTML = html;

        } catch (err) {
            console.error(err);
            searchMovies.innerHTML = `<p class="text-white">Failed to fetch movies.</p>`;
        } finally {
            if (spinner) spinner.style.display = "none";
        }
    });
}


function getStars(vote) {
    let stars = "";
    let rating = Math.round(vote / 2); // تحويل لـ 5 نجوم

    for (let i = 0; i < rating; i++) {
        stars += `<i class="fa-solid fa-star" style="color: gold;"></i>`;
    }
    return stars;
}

// ==========================
// Get Movies
// ==========================
async function getMovies() {
    // 🌟 السبينر يظهر قبل الريكوست
    spinner.style.display = "block";

    let response = await fetch("https://api.themoviedb.org/3/movie/popular?api_key=eba8b9a7199efdcb0ca1f96879b83c44");
    let data = await response.json();

    // 🌟 السبينر يختفي بعد ما الريسبونس يرجع
    spinner.style.display = "none";

    return data.results;
}
// ==========================
// Trim Description
// ==========================
function trimDescription(text) {
    if (!text) return "";
    let words = text.split(" ");
    return words.length <= 20 ? text : words.slice(0, 20).join(" ") + " ...";
}
// ==========================
// Display Movies
// ==========================
async function displayMovies() {
    if (!spinner || !HomeContainer) return;
    try {
        let movies = await getMovies();

        let box = `<div class="row g-4 mt-3 text-white px-4">`;

        for (let i = 0; i < movies.length; i++) {
            box += `
                <div class="col-md-4">
                    <div class="item mx-3">
                        <div class="item-img position-relative">
                            <img src="https://image.tmdb.org/t/p/w500${movies[i].poster_path}" 
                                class="w-100 rounded" alt="movie">

                            <div class="layer text-white">
                                <h1 class="text-center">${movies[i].title}</h1>
                                <p>${trimDescription(movies[i].overview)}</p>
                                <h6>${movies[i].release_date}</h6>

                                <div class="stars mb-4">
                                    ${getStars(movies[i].vote_average)}
                                </div>

                                <div class="rating-circle mt-5 rounded-circle d-inline p-2">
                                    ${movies[i].vote_average.toFixed(1)}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        box += `</div>`;
        HomeContainer.innerHTML = box;

    } catch (error) {
        console.log(error);
        HomeContainer.innerHTML = `<p class="text-white">Error loading movies.</p>`;
    }
}
displayMovies();

async function displayNowPlayings() {
    if (!spinner || !NowPlayingContainer) return;

    spinner.style.display = "block";

    try {
        let response = await fetch("https://api.themoviedb.org/3/movie/now_playing?api_key=eba8b9a7199efdcb0ca1f96879b83c44");
        let data = await response.json();
        let movies = data.results;

        let box = `<div class="row g-4 mt-3 text-white px-4">`;

        for (let i = 0; i < movies.length; i++) {
            box += `
                <div class="col-md-4">
                    <div class="item mx-3">
                        <div class="item-img position-relative">
                            <img src="https://image.tmdb.org/t/p/w500${movies[i].poster_path}" 
                                class="w-100 rounded" alt="movie">

                            <div class="layer text-white">
                                <h1 class="text-center">${movies[i].title}</h1>
                                <p>${trimDescription(movies[i].overview)}</p>
                                <h6>${movies[i].release_date}</h6>

                                <div class="stars mb-4">
                                    ${getStars(movies[i].vote_average)}
                                </div>
                                <div class="rating-circle mt-5 rounded-circle d-inline p-2">
                                    ${movies[i].vote_average.toFixed(1)}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        box += `</div>`;
        NowPlayingContainer.innerHTML = box;   // ✔✔ صح

    } catch (error) {
        console.log(error);
        NowPlayingContainer.innerHTML = `<p class="text-white">Error loading movies.</p>`;
    }

    spinner.style.display = "none";
}
displayNowPlayings();
async function displayTopRated() {
    if (!spinner || !TopRatedContainer) return;

    spinner.style.display = "block";

    try {
        let response = await fetch("https://api.themoviedb.org/3/movie/top_rated?api_key=eba8b9a7199efdcb0ca1f96879b83c44");
        let data = await response.json();
        let movies = data.results;

        let box = `<div class="row g-4 mt-3 text-white px-4">`;

        for (let i = 0; i < movies.length; i++) {
            box += `
                <div class="col-md-4">
                    <div class="item mx-3">
                        <div class="item-img position-relative">
                            <img src="https://image.tmdb.org/t/p/w500${movies[i].poster_path}" 
                                class="w-100 rounded" alt="movie">

                            <div class="layer text-white">
                                <h1 class="text-center">${movies[i].title}</h1>
                                <p>${trimDescription(movies[i].overview)}</p>
                                <h6>${movies[i].release_date}</h6>

                                <div class="stars mb-4">
                                    ${getStars(movies[i].vote_average)}
                                </div>
                                <div class="rating-circle mt-5 rounded-circle d-inline p-2">
                                    ${movies[i].vote_average.toFixed(1)}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        box += `</div>`;
        TopRatedContainer.innerHTML = box;   // ✔✔ صح

    } catch (error) {
        console.log(error);
        TopRatedContainer.innerHTML = `<p class="text-white">Error loading movies.</p>`;
    }

    spinner.style.display = "none";
}
displayTopRated();
async function displayPopular() {
    if (!spinner || !PopularContainer) return;

    spinner.style.display = "block";

    try {
        let response = await fetch("https://api.themoviedb.org/3/movie/popular?api_key=eba8b9a7199efdcb0ca1f96879b83c44");
        let data = await response.json();
        let movies = data.results;

        let box = `<div class="row g-4 mt-3 text-white px-4">`;

        for (let i = 0; i < movies.length; i++) {
            box += `
                <div class="col-md-4">
                    <div class="item mx-3">
                        <div class="item-img position-relative">
                            <img src="https://image.tmdb.org/t/p/w500${movies[i].poster_path}" 
                                class="w-100 rounded" alt="movie">

                            <div class="layer text-white">
                                <h1 class="text-center">${movies[i].title}</h1>
                                <p>${trimDescription(movies[i].overview)}</p>
                                <h6>${movies[i].release_date}</h6>

                                <div class="stars mb-4">
                                    ${getStars(movies[i].vote_average)}
                                </div>
                                <div class="rating-circle mt-5 rounded-circle d-inline p-2">
                                    ${movies[i].vote_average.toFixed(1)}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        box += `</div>`;
        PopularContainer.innerHTML = box;   // ✔✔ صح

    } catch (error) {
        console.log(error);
        PopularContainer.innerHTML = `<p class="text-white">Error loading movies.</p>`;
    }

    spinner.style.display = "none";
}
displayPopular();
async function displayTrending() {
    if (!spinner || !TrendingContainer) return;

    spinner.style.display = "block";

    try {
        let response = await fetch("https://api.themoviedb.org/3/trending/all/day?api_key=eba8b9a7199efdcb0ca1f96879b83c44");
        let data = await response.json();
        let movies = data.results;

        let box = `<div class="row g-4 mt-3 text-white px-4">`;

        for (let i = 0; i < movies.length; i++) {
            box += `
                <div class="col-md-4">
                    <div class="item mx-3">
                        <div class="item-img position-relative">
                            <img src="https://image.tmdb.org/t/p/w500${movies[i].poster_path}" 
                                class="w-100 rounded" alt="movie">

                            <div class="layer text-white">
                                <h1 class="text-center">${movies[i].title}</h1>
                                <p>${trimDescription(movies[i].overview)}</p>
                                <h6>${movies[i].release_date}</h6>

                                <div class="stars mb-4">
                                    ${getStars(movies[i].vote_average)}
                                </div>
                                <div class="rating-circle mt-5 rounded-circle d-inline p-2">
                                    ${movies[i].vote_average.toFixed(1)}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        box += `</div>`;
        TrendingContainer.innerHTML = box;   // ✔✔ صح

    } catch (error) {
        console.log(error);
        TrendingContainer.innerHTML = `<p class="text-white">Error loading movies.</p>`;
    }

    spinner.style.display = "none";
}
displayTrending();
async function displayUpcoming() {
    if (!spinner || !UpcomingContainer) return;

    spinner.style.display = "block";

    try {
        let response = await fetch("https://api.themoviedb.org/3/movie/upcoming?api_key=eba8b9a7199efdcb0ca1f96879b83c44");
        let data = await response.json();
        let movies = data.results;

        let box = `<div class="row g-4 mt-3 text-white px-4">`;

        for (let i = 0; i < movies.length; i++) {
            box += `
                <div class="col-md-4">
                    <div class="item mx-3">
                        <div class="item-img position-relative">
                            <img src="https://image.tmdb.org/t/p/w500${movies[i].poster_path}" 
                                class="w-100 rounded" alt="movie">

                            <div class="layer text-white">
                                <h1 class="text-center">${movies[i].title}</h1>
                                <p>${trimDescription(movies[i].overview)}</p>
                                <h6>${movies[i].release_date}</h6>

                                <div class="stars mb-4">
                                    ${getStars(movies[i].vote_average)}
                                </div>
                                <div class="rating-circle mt-5 rounded-circle d-inline p-2">
                                    ${movies[i].vote_average.toFixed(1)}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        box += `</div>`;
        UpcomingContainer.innerHTML = box;   // ✔✔ صح

    } catch (error) {
        console.log(error);
        UpcomingContainer.innerHTML = `<p class="text-white">Error loading movies.</p>`;
    }

    spinner.style.display = "none";
}
displayUpcoming();


const defaultBgColor = contactBtn.style.backgroundColor || "#0d6efd";
const defaultColor = contactBtn.style.color || "white";

function validateProduct(element) {
    const regex = {
        "nameInput": /^[a-zA-Z\s]*$/,
        "emailInput": /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "phoneInput": /^\d{10,11}$/,
        "ageInput" : /^(?:1[01][0-9]|120|[1-9][0-9]?)$/,
        "passwordInput": /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
        "rePasswordInput": /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/
    };

    if(passwordInput.value && rePasswordInput.value){
        if(passwordInput.value === rePasswordInput.value && regex["passwordInput"].test(passwordInput.value)){
            rePasswordInput.nextElementSibling.classList.replace("d-block","d-none");
        } else {
            rePasswordInput.nextElementSibling.classList.replace("d-none","d-block");
        }
    }

    if(regex[element.id].test(element.value)){
        element.nextElementSibling.classList.replace("d-block" , "d-none");
    } else {
        element.nextElementSibling.classList.replace("d-none" , "d-block");
    }

    updateButtonStyle();
}

function updateButtonStyle() {
    const allValid = 
        /^[a-zA-Z\s]*$/.test(nameInput.value) &&
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(emailInput.value) &&
        /^\d{10,11}$/.test(phoneInput.value) &&
        /^(?:1[01][0-9]|120|[1-9][0-9]?)$/.test(ageInput.value) &&
        /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(passwordInput.value) &&
        passwordInput.value === rePasswordInput.value;

    if(allValid){
        contactBtn.style.backgroundColor = defaultBgColor;
        contactBtn.style.color = defaultColor;
    } else {
        contactBtn.style.backgroundColor = "red";
        contactBtn.style.color = "white";
    }
}

contactBtn.addEventListener("click", (e) => {
    const allValid = 
        /^[a-zA-Z\s]*$/.test(nameInput.value) &&
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(emailInput.value) &&
        /^\d{10,11}$/.test(phoneInput.value) &&
        /^(?:1[01][0-9]|120|[1-9][0-9]?)$/.test(ageInput.value) &&
        /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(passwordInput.value) &&
        passwordInput.value === rePasswordInput.value;

    if(!allValid){
        e.preventDefault();
        contactBtn.classList.add("shake");
        setTimeout(() => contactBtn.classList.remove("shake"), 500);
    }
});

const inputs =[nameInput, emailInput, phoneInput, ageInput, passwordInput, rePasswordInput]
for(let x of inputs)
    x.addEventListener("keyup", ()=> validateProduct(x));
