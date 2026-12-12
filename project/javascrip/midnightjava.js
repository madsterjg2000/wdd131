document.getElementById("currentyear").textContent = new Date().getFullYear();

document.getElementById("lastModified").textContent = document.lastModified;


const recipes = [
    {
        name:"Tomato Ramen Noodle Soup",
        category:"ramen",
        ingredients: ["1 Can of tomato soup","One package ramen noodles (any flavor)"],
        instructions: [
            "Cook noodles (dont drain)", "Add tomato soup concentrate (no flavor packet)", "Then let it simmer for 5 minutes and enjoy"
        ]


    },

    {
        name:"Pizza Skewers",
        category:"all",
        ingredients: ["2 cups cherry tomatoes"," 8 sticks of string cheese cut in three","1 cup pitted kalamate olives","8 ounces pepperoni", "10 wooded skewers"],
        instructions:[
            "skewer and enjoy, mix and match or add tomato sause on the side"
        ]


    },

    {
        name:"Maple and brown sugar ramenmeal",
        category:"dessert",
        ingredients: ["1 package any flavor ramen noodles","1 tablespoon brown sugar", "1tablespoon syrup", "1 cup milk"],
        instructions:[
            "Cook noodles (dont drain)", "Add soup concentrate (no flavor packet)", "Then let it simmer for 5 minutes and enjoy"
        ]


    },

    {
        name:"Ham and turkey lettuce wraps",
        category:"all",
        ingredients: ["lunch ham, lunch turkey", "large lettuces leaves", "cheese of your choice"," Add ranch if you want"],
        instructions:[
            "Cut ham ,turkey and cheese in half, line in large lettuces leaves verticle, roll all together and enjoy"
        ]


    },

    {
        name:"Creamy Grape Salad",
        category:"dessert",
        ingredients: ["1 can of tomato soup","One package ramen noodles (any flavor)"],
        instructions:[
            "Cook noodles (dont drain)", "Add soup concentrate (no flavor packet)", "Then let it simmer for 5 minutes and enjoy"
        ]


    },

    {
        name:"Three Bean Ramen Salad",
        category:"ramen",
        ingredients: ["One package ramen noodles (any flavor)", "1/2 cup green beens ", "1/2 kidney beans "," 1/2 cup lima beans","1/4 cup italian dressing"],
        instructions:[
            "Cook noodles (drain)", "Add beans", "Then add the dressing."
        ]


    },

    {
        name:"Creamy Mushrooms with chicken",
        category:"ramen",
        ingredients: ["1 can of Tomato soup","One package ramen noodles (any flavor)", "1 can Cream of Mushroom Soup","1 3-ounce Can Chicken "],
        instructions:[
            "Cook noodles (and drain)", "Heat soup concentrate (no flavor packet) and chicken over medium heat for 5 minutes.", " Enjoy"
        ]


    },

    {
        name:"Tomato Ramen Noodle Soup",
        category:"ramen",
        ingredients: ["1 can of tomato soup","One package ramen noodles (any flavor)"],
        instructions:[
            "Cook noodles (dont drain)", "Add soup concentrate (no flavor packet)", "Then let it simmer for 5 minutes and enjoy"
        ]


    }
];

const recipeBox = document.querySelector("#recipe-box");
const callAll = document.querySelector("#call-all");
const callRamen = document.querySelector("#call-ramen");
const callDessert = document.querySelector("#call-dessert");

function displayRecipes(recipeList) {
    recipeBox.innerHTML = "";
    
    recipeList.forEach((recipe) => {
        const ingredientsHTML = recipe.ingredients.map(item => `<li>${item}</li>`).join("");
        const instructionsHTML = recipe.instructions.map(step => `<li>${step}</li>`).join("");



        recipeBox.innerHTML += `
        <article class="recipe-section">
            <h3>${recipe.name}</h3>
            <h4>Ingredient</h4>
            <ul>${ingredientsHTML}</ul>
            <h4>instructions</h4>
            <ol>${instructionsHTML}</ol>
        </article>
        
        `;




    });



}

function filterRecipes(category) {
    localStorage.setItem("selectedCategory", category);

    if(category === "all") {
        displayRecipes(recipes);

    } else {
        const filtered = recipes.filter (recipe => recipe.category === category);
        displayRecipes(filtered);

    }


}

if (recipeBox && callAll && callRamen && callDessert) {

callAll.addEventListener("click", () => filterRecipes("all"));
callRamen.addEventListener("click", () => filterRecipes("ramen"));
callDessert.addEventListener("click", () => filterRecipes("dessert"));

const savedCategory = localStorage.getItem("selectedCategory") || "all";
filterRecipes(savedCategory);

}
