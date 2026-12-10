document.getElementById("currentyear").textContent = new Date().getFullYear();

document.getElementById("lastModified").textContent = document.lastModified;


const recipes = [
    {
        name:"5 Ingredient Pizza",
        category:"dessert",
        ingredients: ["1 can of tomato soup","One package ramen noodles (any flavor)"],
        instructions: [
            "Cook noodles (dont drain)", "Add soup concentrate (no flavor packet)", "Then let it simmer for 5 minutes and enjoy"
        ]


    },

    {
        name:"Tomato Ramen Noodle Soup",
        category:"dessert",
        ingredients: ["1 can of tomato soup","One package ramen noodles (any flavor)"],
        instructions:[
            "Cook noodles (dont drain)", "Add soup concentrate (no flavor packet)", "Then let it simmer for 5 minutes and enjoy"
        ]


    },

    {
        name:"Tomato Ramen",
        category:"dessert",
        ingredients: ["1 can of tomato soup","One package ramen noodles (any flavor)"],
        instructions:[
            "Cook noodles (dont drain)", "Add soup concentrate (no flavor packet)", "Then let it simmer for 5 minutes and enjoy"
        ]


    },

    {
        name:"Tomato Ramen Noodle Soup",
        category:"dessert",
        ingredients: ["1 can of tomato soup","One package ramen noodles (any flavor)"],
        instructions:[
            "Cook noodles (dont drain)", "Add soup concentrate (no flavor packet)", "Then let it simmer for 5 minutes and enjoy"
        ]


    },

    {
        name:"Tomato Ramen Noodle Soup",
        category:"ramen",
        ingredients: ["1 can of tomato soup","One package ramen noodles (any flavor)"],
        instructions:[
            "Cook noodles (dont drain)", "Add soup concentrate (no flavor packet)", "Then let it simmer for 5 minutes and enjoy"
        ]


    },

    {
        name:"Tomato Ramen Noodle Soup",
        category:"ramen",
        ingredients: ["1 can of tomato soup","One package ramen noodles (any flavor)"],
        instructions:[
            "Cook noodles (dont drain)", "Add soup concentrate (no flavor packet)", "Then let it simmer for 5 minutes and enjoy"
        ]


    },

    {
        name:"Tomato Ramen Noodle Soup",
        category:"ramen",
        ingredients: ["1 can of tomato soup","One package ramen noodles (any flavor)"],
        instructions:[
            "Cook noodles (dont drain)", "Add soup concentrate (no flavor packet)", "Then let it simmer for 5 minutes and enjoy"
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


callAll.addEventListener("click", () => filterRecipes("all"));
callRamen.addEventListener("click", () => filterRecipes("ramen"));
callDessert.addEventListener("click", () => filterRecipes("dessert"));

const savedCategory = localStorage.getItem("selectedCategory") || "all";
filterRecipes(savedCategory);


