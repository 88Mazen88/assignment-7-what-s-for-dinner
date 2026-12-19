const recipes = [

    {
        title: "Beef Tacos",
        description: "Flavorful Mexican tacos with seasoned ground beef",
        image: "./beef.jpg",
        difficulty: "Easy",
        cuisine: "American",
        rating: 4.6,
        reviews: 278,
        prepTime: 15,
        cookTime: 20,
        servings: 4,
        ingredients: [
            "500g ground beef",
            "8 taco shells",
            "1 onion, diced",
            "2 tablespoons taco seasoning",
            "Shredded lettuce",
            "Diced tomatoes",
            "Shredded cheddar cheese",
            "Sour cream",
            "Salsa"
        ],
        instructions: [
            "Heat a large skillet over medium heat and cook the diced onion until soft, about 3 minutes.",
            "Add the ground beef and cook until browned, breaking it up with a spoon.",
            "Stir in the taco seasoning and a splash of water. Simmer for 5 minutes until the sauce thickens.",
            "Warm the taco shells in the oven for 3 to 4 minutes.",
            "Fill each shell with beef, then top with lettuce, tomatoes and cheese.",
            "Finish with sour cream and salsa and serve right away."
        ],
        nutrition: {
            calories: "450 kcal",
            protein: "28g",
            carbs: "32g",
            fat: "24g",
            fiber: "4g",
            sodium: "720mg"
        },
        tips: [
            "Drain the extra fat from the beef before adding the seasoning",
            "Warm the shells first so they stay crispy",
            "Squeeze a little fresh lime on top for extra flavor",
            "Add the toppings right before eating so nothing gets soggy"
        ]
    },

    {
        title: "Caesar Salad",
        description: "Classic salad with crispy romaine and creamy dressing",
        image: "./caesar salad.jpg",
        difficulty: "Easy",
        cuisine: "Mediterranean",
        rating: 4.4,
        reviews: 198,
        prepTime: 15,
        cookTime: 0,
        servings: 2,
        ingredients: [
            "1 large romaine lettuce",
            "1/2 cup Caesar dressing",
            "1/2 cup parmesan cheese, shaved",
            "1 cup croutons",
            "2 anchovy fillets (optional)",
            "Lemon wedges",
            "Black pepper"
        ],
        instructions: [
            "Wash the romaine lettuce and dry it very well, then tear it into bite-size pieces.",
            "Put the lettuce in a large bowl and add the Caesar dressing.",
            "Toss gently until every leaf is coated.",
            "Top with the croutons, shaved parmesan and anchovies if you like them.",
            "Add black pepper and serve with lemon wedges."
        ],
        nutrition: {
            calories: "320 kcal",
            protein: "12g",
            carbs: "18g",
            fat: "22g",
            fiber: "3g",
            sodium: "680mg"
        },
        tips: [
            "Use cold, crisp lettuce for best texture",
            "Make homemade croutons for better flavor",
            "Add grilled chicken for a complete meal",
            "Don't dress salad until ready to serve"
        ]
    },

    {
        title: "BBQ Pulled Pork",
        description: "Slow-cooked tender pork in smoky barbecue sauce",
        image: "./bbq.jpg",
        difficulty: "Easy",
        cuisine: "American",
        rating: 4.7,
        reviews: 412,
        prepTime: 15,
        cookTime: 240,
        servings: 4,
        ingredients: [
            "1kg pork shoulder",
            "1 cup BBQ sauce",
            "1/2 cup apple cider vinegar",
            "2 tablespoons brown sugar",
            "1 tablespoon paprika",
            "1 tablespoon garlic powder",
            "Burger buns",
            "Coleslaw for serving"
        ],
        instructions: [
            "Mix the paprika, garlic powder and brown sugar, then rub it all over the pork shoulder.",
            "Place the pork in a slow cooker and pour the vinegar around it.",
            "Cover and cook on low for about 8 hours, or in the oven at 150°C for 4 hours.",
            "Remove pork and shred with two forks. Discard excess fat.",
            "Return shredded pork to slow cooker, mix with BBQ sauce.",
            "Serve on toasted buns with coleslaw on top."
        ],
        nutrition: {
            calories: "620 kcal",
            protein: "48g",
            carbs: "52g",
            fat: "22g",
            fiber: "3g",
            sodium: "1180mg"
        },
        tips: [
            "Use pork shoulder for best results - it stays moist",
            "Let pork rest before shredding for juicier meat",
            "Make your own BBQ sauce for better flavor",
            "Leftovers freeze well for up to 3 months"
        ]
    },

    {
        title: "Creamy Spaghetti Carbonara",
        description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
        image: "./creamy.jpg",
        difficulty: "Easy",
        cuisine: "Italian",
        rating: 4.8,
        reviews: 234,
        prepTime: 15,
        cookTime: 20,
        servings: 4,
        ingredients: [
            "400g spaghetti",
            "150g pancetta, diced",
            "4 large eggs",
            "1/2 cup grated Pecorino Romano",
            "1/2 cup grated Parmesan",
            "Freshly ground black pepper",
            "Salt for the pasta water"
        ],
        instructions: [
            "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
            "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
            "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
            "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
            "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta constantly.",
            "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!"
        ],
        nutrition: {
            calories: "520 kcal",
            protein: "28g",
            carbs: "62g",
            fat: "18g",
            fiber: "3g",
            sodium: "680mg"
        },
        tips: [
            "Use room temperature eggs for a smoother sauce consistency",
            "Work quickly when mixing eggs with hot pasta to avoid scrambling",
            "Reserve extra pasta water - it's the secret to perfect creaminess",
            "Freshly grated cheese makes all the difference in flavor",
            "Never add cream - authentic carbonara is made with eggs only"
        ]
    }

];


// ===================== Get the elements =====================

const recipeImage = document.getElementById("recipe-image");
const recipeRating = document.getElementById("recipe-rating");
const recipeReviews = document.getElementById("recipe-reviews");
const recipePrep = document.getElementById("recipe-prep");
const recipeCook = document.getElementById("recipe-cook");
const recipeServings = document.getElementById("recipe-servings");
const recipeDifficulty = document.getElementById("recipe-difficulty");
const recipeCuisine = document.getElementById("recipe-cuisine");
const recipeTitle = document.getElementById("recipe-title");
const recipeDescription = document.getElementById("recipe-description");
const timeWarning = document.getElementById("time-warning");

// The four tab panels
const ingredientsPanel = document.getElementById("ingredients");
const instructionsPanel = document.getElementById("instructions");
const nutritionPanel = document.getElementById("nutrition");
const tipsPanel = document.getElementById("tips");

// Buttons
const newRecipeBtn = document.getElementById("new-recipe-btn");
const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

// Keeps track of which recipe is showing right now
let currentIndex = 0;


// ===================== SHOW A RECIPE ON THE PAGE =====================

function showRecipe(recipe) {

    // Basic text and image
    recipeImage.src = recipe.image;
    recipeImage.alt = recipe.title;
    recipeRating.textContent = recipe.rating;
    recipeReviews.textContent = "(" + recipe.reviews + " reviews)";
    recipePrep.textContent = recipe.prepTime + " min";
    recipeCook.textContent = recipe.cookTime + " min";
    recipeServings.textContent = recipe.servings + " people";
    recipeDifficulty.textContent = recipe.difficulty;
    recipeCuisine.textContent = recipe.cuisine;
    recipeTitle.textContent = recipe.title;
    recipeDescription.textContent = recipe.description;

    // Show the red warning only if the recipe takes more than 45 minutes
    const totalTime = recipe.prepTime + recipe.cookTime;

    if (totalTime > 45) {
        timeWarning.classList.remove("hidden");
    } else {
        timeWarning.classList.add("hidden");
    }

    // ----- Ingredients list -----
    let ingredientsHTML = "";

    for (let i = 0; i < recipe.ingredients.length; i++) {
        ingredientsHTML += `
            <div class="ingredient-item">
                <span class="number-circle">${i + 1}</span>
                <span>${recipe.ingredients[i]}</span>
            </div>
        `;
    }

    ingredientsPanel.innerHTML = ingredientsHTML;

    // ----- Instructions list -----
    let instructionsHTML = "";

    for (let i = 0; i < recipe.instructions.length; i++) {
        instructionsHTML += `
            <div class="instruction-item">
                <div class="step-number">${i + 1}</div>
                <p>${recipe.instructions[i]}</p>
            </div>
        `;
    }

    instructionsPanel.innerHTML = instructionsHTML;

    // ----- Nutrition boxes -----
    // Each box has a label, a value, an icon and a color
    const nutritionItems = [
        { label: "Calories", value: recipe.nutrition.calories, icon: "fa-fire", color: "box-orange" },
        { label: "Protein", value: recipe.nutrition.protein, icon: "fa-dumbbell", color: "box-blue" },
        { label: "Carbohydrates", value: recipe.nutrition.carbs, icon: "fa-wheat-awn", color: "box-yellow" },
        { label: "Fat", value: recipe.nutrition.fat, icon: "fa-droplet", color: "box-red" },
        { label: "Fiber", value: recipe.nutrition.fiber, icon: "fa-seedling", color: "box-green" },
        { label: "Sodium", value: recipe.nutrition.sodium, icon: "fa-cube", color: "box-pink" }
    ];

    let nutritionHTML = "";

    for (let i = 0; i < nutritionItems.length; i++) {
        nutritionHTML += `
            <div class="nutrition-item">
                <div class="nutrition-icon ${nutritionItems[i].color}">
                    <i class="fa-solid ${nutritionItems[i].icon}"></i>
                </div>
                <span>${nutritionItems[i].label}</span>
                <strong>${nutritionItems[i].value}</strong>
            </div>
        `;
    }

    nutritionPanel.innerHTML = nutritionHTML;

    // ----- Chef's tips -----
    let tipsHTML = "";

    for (let i = 0; i < recipe.tips.length; i++) {
        tipsHTML += `
            <div class="tip-item">
                <div class="tip-check">
                    <i class="fa-solid fa-check"></i>
                </div>
                <span>${recipe.tips[i]}</span>
            </div>
        `;
    }

    tipsPanel.innerHTML = tipsHTML;

    // Scroll the content back to the top for the new recipe
    document.querySelector(".tab-content").scrollTop = 0;
}


// ===================== "TRY ANOTHER RECIPE" BUTTON =====================

newRecipeBtn.addEventListener("click", function () {

    // Pick a random recipe, but never the same one that's already showing
    let newIndex = currentIndex;

    while (newIndex === currentIndex) {
        newIndex = Math.floor(Math.random() * recipes.length);
    }

    currentIndex = newIndex;
    showRecipe(recipes[currentIndex]);
});


// ===================== TABS =====================

for (let i = 0; i < tabButtons.length; i++) {

    tabButtons[i].addEventListener("click", function () {

        // Remove "active" from every tab button and every panel
        for (let j = 0; j < tabButtons.length; j++) {
            tabButtons[j].classList.remove("active");
        }

        for (let j = 0; j < tabPanels.length; j++) {
            tabPanels[j].classList.remove("active");
        }

        // Add "active" to the clicked button and its panel
        this.classList.add("active");

        const panelId = this.getAttribute("data-tab");
        document.getElementById(panelId).classList.add("active");
    });
}


// ===================== FIRST LOAD =====================

// Show the first recipe when the page opens
showRecipe(recipes[currentIndex]);