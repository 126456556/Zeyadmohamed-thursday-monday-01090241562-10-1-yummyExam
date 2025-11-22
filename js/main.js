// Sidebar
const sidebar = document.getElementById("sidebar");
document.getElementById("openSidebar").onclick = () => sidebar.classList.add("open");
document.querySelector(".close-btn").onclick = () => sidebar.classList.remove("open");

// Start
getMeals();

// Loading
function showLoading(){ document.getElementById("loading").style.display="flex"; }
function hideLoading(){ document.getElementById("loading").style.display="none"; }

async function getMeals() {
    showLoading();
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
    let data = await res.json();
    displayMeals(data.meals);
    hideLoading();
}

function displayMeals(meals) {
    let html = "";
    meals.forEach(meal => {
        html += `
        <div class="card" onclick="getMealDetails('${meal.idMeal}')">
            <img src="${meal.strMealThumb}">
            <div class="overlay">${meal.strMeal}</div>
        </div>`;
    });
    document.getElementById("content").innerHTML = html;
}

/* =======================
       MEAL DETAILS
======================= */
async function getMealDetails(id) {
    showLoading();
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    let data = await res.json();
    let m = data.meals[0];

    document.getElementById("content").innerHTML = `
        <h2>${m.strMeal}</h2>
        <img src="${m.strMealThumb}" width="400" class="my-3">
        <p>${m.strInstructions}</p>
    `;
    hideLoading();
}

/* =======================
       CATEGORIES
======================= */
async function getCategories() {
    showLoading();
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
    let data = await res.json();

    let html = "";
    data.categories.forEach(cat => {
        html += `
        <div class="card" onclick="getCategoryMeals('${cat.strCategory}')">
            <img src="${cat.strCategoryThumb}" alt="${cat.strCategory}">

            <div class="overlay">
                <h4 style="margin:0; font-size:18px;">${cat.strCategory}</h4>
                <p style="font-size:14px; margin-top:5px;">
                    ${cat.strCategoryDescription.slice(0, 100)}...
                </p>
            </div>

        </div>`;
    });

    document.getElementById("content").innerHTML = html;
    hideLoading();
}
async function getCategoryMeals(category) {
    showLoading();
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
    let data = await res.json();
    displayMeals(data.meals);
    hideLoading();
}

/* =======================
         AREA
======================= */
async function getArea() {
    showLoading();
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list");
    let data = await res.json();

    let html = "";
    data.meals.forEach(a => {
        html += `
        <div class="card" onclick="getAreaMeals('${a.strArea}')">
            <img src="https://flagcdn.com/256x192/${a.strArea.slice(0,2).toLowerCase()}.png"
                 onerror="this.src='images/area.jpg'">
            <div class="overlay">${a.strArea}</div>
        </div>`;
    });

    document.getElementById("content").innerHTML = html;
    hideLoading();
}

async function getAreaMeals(area) {
    showLoading();
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    let data = await res.json();
    displayMeals(data.meals);
    hideLoading();
}

/* =======================
       INGREDIENTS
======================= */
async function getIngredients() {
    showLoading();
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?i=list");
    let data = await res.json();

    let html = "";
    data.meals.slice(0, 30).forEach(ing => {
        html += `
        <div class="card" onclick="getIngredientMeals('${ing.strIngredient}')">
            <img src="https://www.themealdb.com/images/ingredients/${ing.strIngredient}.png"
                 onerror="this.src='images/ingredient.jpg'">
            <div class="overlay">${ing.strIngredient}</div>
        </div>`;
    });

    document.getElementById("content").innerHTML = html;
    hideLoading();
}

async function getIngredientMeals(ingredient) {
    showLoading();
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
    let data = await res.json();
    displayMeals(data.meals);
    hideLoading();
}

/* =======================
        SEARCH PAGE
======================= */

function showSearch() {
    document.getElementById("content").innerHTML = `
        <div class="container text-center">
            <h2 class="mb-4">Search Meals</h2>

            <input type="text" class="form-control mb-3" placeholder="Search by Name..."
                   onkeyup="searchByName(this.value)">

            <input type="text" class="form-control" maxlength="1" placeholder="Search by First Letter..."
                   onkeyup="searchByLetter(this.value)">
        </div>
    `;
}

async function searchByName(name) {
    if (name.trim().length === 0) return;

    showLoading();
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);
    let data = await res.json();

    if (data.meals) displayMeals(data.meals);
    else document.getElementById("content").innerHTML = "<h3 class='text-center mt-4'>No results found</h3>";

    hideLoading();
}

async function searchByLetter(letter) {
    if (letter.trim().length === 0) return;

    showLoading();
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
    let data = await res.json();

    if (data.meals) displayMeals(data.meals);
    else document.getElementById("content").innerHTML = "<h3 class='text-center mt-4'>No results found</h3>";

    hideLoading();
}

/* =======================
        CONTACT PAGE
======================= */
function getContact() {
    document.getElementById("content").innerHTML = `
        <div class="container">
            <h2 class="text-center mb-4">Contact Us</h2>

            <div class="contact-wrapper">

                <div class="input-box">
                    <input type="text" id="name" class="form-control big-input" placeholder="Your Name">
                </div>

                <div class="input-box">
                    <input type="email" id="email" class="form-control big-input" placeholder="Your Email">
                </div>

                <div class="input-box">
                    <input type="text" id="phone" class="form-control big-input" placeholder="Phone Number">
                </div>

                <div class="input-box">
                    <input type="text" id="age" class="form-control big-input" placeholder="Your Age">
                </div>

                <div class="input-box">
                    <input type="password" id="password" class="form-control big-input" placeholder="Password">
                </div>

                <div class="input-box">
                    <input type="password" id="confirmPassword" class="form-control big-input" placeholder="Confirm Password">
                </div>

                <div class="btn-box">
                    <button onclick="sendMsg()" class="btn btn-warning px-5 py-2">Send</button>
                </div>

            </div>
        </div>
    `;
}