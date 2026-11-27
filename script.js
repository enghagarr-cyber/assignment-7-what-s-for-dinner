/* ------------------------------------------------------------------
   Recipes data (array of objects).
   Image file names go in the images/ folder.
   NOTE: fields marked "verify" were not visible to me - compare with
   the live site and correct them.
------------------------------------------------------------------- */
const recipes = [
  {
    id: 1,
    title: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "images/carbonara.png",
    rating: 4.8,
    reviews: 234,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [ // verify
      "400g spaghetti pasta",
      "200g pancetta, diced",
      "4 large eggs",
      "100g Parmesan cheese, grated",
      "2 garlic cloves",
      "Black pepper",
      "Salt"
    ],
    instructions: [ // verify
      "Boil spaghetti in salted water until al dente.",
      "Fry pancetta until crispy, then add garlic.",
      "Whisk eggs with grated Parmesan and black pepper.",
      "Toss hot pasta with pancetta off the heat.",
      "Stir in the egg mixture quickly until creamy, then serve."
    ],
    nutrition: { calories: "520 kcal", protein: "28g", carbs: "62g", fat: "18g", fiber: "3g", sodium: "680mg" },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Save a cup of pasta water to loosen the sauce", // verify
      "Remove the pan from heat before adding eggs to avoid scrambling" // verify
    ]
  },
  {
    id: 2,
    title: "Caprese Sandwich",
    description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    image: "images/caprese-sandwich.jpg",
    rating: 4.5,
    reviews: 189,
    prepTime: 10,
    cookTime: 5,
    servings: 2,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper"
    ],
    instructions: [
      "Slice ciabatta bread in half horizontally.",
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread.",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper."
    ],
    nutrition: { calories: "480 kcal", protein: "22g", carbs: "48g", fat: "22g", fiber: "3g", sodium: "680mg" },
    tips: [
      "Use ripe, in-season tomatoes for best flavor",
      "Buffalo mozzarella is traditional but harder to slice",
      "Toast bread lightly - not too crispy",
      "Add prosciutto or salami for a heartier sandwich"
    ]
  },
  {
    id: 3,
    title: "Beef Tacos",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    image: "images/beef-tacos.jpg",
    rating: 4.6,
    reviews: 278,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [ // first 9 seen on the live site; verify if there are more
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
    instructions: [ // verify
      "Cook diced onion in a pan until soft.",
      "Add ground beef and cook until browned.",
      "Stir in taco seasoning and a splash of water, simmer 5 minutes.",
      "Warm the taco shells in the oven.",
      "Fill shells with beef and top with lettuce, tomatoes, cheese, sour cream and salsa."
    ],
    nutrition: { calories: "450 kcal", protein: "26g", carbs: "32g", fat: "24g", fiber: "4g", sodium: "720mg" }, // verify
    tips: [ // verify
      "Warm the shells for extra crunch",
      "Drain excess fat from the beef before seasoning",
      "Add a squeeze of lime for freshness"
    ]
  },
  {
    id: 4,
    title: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    image: "images/french-onion-soup.jpg",
    rating: 4.7,
    reviews: 267,
    prepTime: 15,
    cookTime: 60,
    servings: 4,
    difficulty: "Intermediate",
    cuisine: "Mediterranean",
    ingredients: [ // verify
      "6 large onions, thinly sliced",
      "3 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup dry white wine",
      "4 slices baguette",
      "200g Gruyere cheese, grated",
      "Fresh thyme",
      "Salt and pepper"
    ],
    instructions: [ // verify
      "Melt butter and cook the onions slowly for 40 minutes until deeply caramelized.",
      "Add wine and let it reduce.",
      "Pour in the broth and thyme, then simmer for 15 minutes.",
      "Ladle soup into oven-safe bowls and top with baguette and cheese.",
      "Broil until the cheese is melted and bubbly."
    ],
    nutrition: { calories: "380 kcal", protein: "18g", carbs: "34g", fat: "18g", fiber: "4g", sodium: "890mg" }, // verify
    tips: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning"
    ]
  }
];

/* ---------------- DOM ---------------- */
const $ = id => document.getElementById(id);
let currentIndex = -1;

const nutritionItems = [
  { key: "calories", label: "Calories",      icon: "fa-fire",       bg: "bg-orange-l", color: "c-orange-d" },
  { key: "protein",  label: "Protein",       icon: "fa-dumbbell",   bg: "bg-blue-l",   color: "c-blue" },
  { key: "carbs",    label: "Carbohydrates", icon: "fa-wheat-awn",  bg: "bg-yellow-l", color: "c-yellow" },
  { key: "fat",      label: "Fat",           icon: "fa-droplet",    bg: "bg-red-l",    color: "c-red" },
  { key: "fiber",    label: "Fiber",         icon: "fa-seedling",   bg: "bg-green-l",  color: "c-green" },
  { key: "sodium",   label: "Sodium",        icon: "fa-cube",       bg: "bg-pink-l",   color: "c-pink" }
];

function showRecipe(r) {
  $("recipeImage").src = r.image;
  $("recipeImage").alt = r.title;
  $("rating").textContent = r.rating;
  $("reviews").textContent = `(${r.reviews} reviews)`;
  $("prepTime").textContent = `${r.prepTime} min`;
  $("cookTime").textContent = `${r.cookTime} min`;
  $("servings").textContent = `${r.servings} people`;
  $("difficulty").textContent = r.difficulty;
  $("cuisine").textContent = r.cuisine;
  $("recipeTitle").textContent = r.title;
  $("recipeDesc").textContent = r.description;

  // Extended preparation warning (> 45 minutes total)
  $("warning").classList.toggle("d-none", r.prepTime + r.cookTime <= 45);

  $("ingredientsList").innerHTML = r.ingredients
    .map((item, i) => `<li><span class="dot">${i + 1}</span>${item}</li>`).join("");

  $("stepsList").innerHTML = r.instructions
    .map((step, i) => `<li><span class="step-num">${i + 1}</span>${step}</li>`).join("");

  $("nutritionGrid").innerHTML = nutritionItems.map(n => `
    <div class="col-12 col-sm-6 nutrition-col">
      <div class="nut">
        <span class="nut-icon ${n.bg}"><i class="fa-solid ${n.icon} ${n.color}"></i></span>
        <span class="nut-label">${n.label}</span>
        <strong>${r.nutrition[n.key]}</strong>
      </div>
    </div>`).join("");

  $("tipsList").innerHTML = r.tips
    .map(t => `<li><i class="fa-solid fa-circle-check"></i>${t}</li>`).join("");

  // Back to the Ingredients tab and scroll the card to the top
  bootstrap.Tab.getOrCreateInstance(document.querySelector('#recipeTabs button[data-bs-target="#tab-ingredients"]')).show();
  document.querySelector(".card-scroll").scrollTop = 0;
}

function randomRecipe() {
  let i;
  do { i = Math.floor(Math.random() * recipes.length); } while (i === currentIndex && recipes.length > 1);
  currentIndex = i;
  showRecipe(recipes[i]);
}

$("tryBtn").addEventListener("click", randomRecipe);
randomRecipe();
