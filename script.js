import {recipies , saveToStorage , favorites , saveFavorites} from './recipies.js' ;

const addReciBtn = document.querySelector('.add-recipe') ;
const recipiesContainer = document.querySelector('.recipies') ;
const searchInput = document.querySelector('.search') ;

function renderRecipies(filter = '') {
    let displayRecipies = '' ;

    recipies.filter(recipie => 
        recipie.title.toLowerCase().includes(filter.toLowerCase()) ||
        recipie.ingredients.toLowerCase().includes(filter.toLowerCase()) ||
        recipie.steps.toLowerCase().includes(filter.toLowerCase())
    ).forEach((recipie, index) => {
        const {title , ingredients , steps} = recipie ;
        displayRecipies += `
        <div class="recipie-card">
            <div class="title">${title}</div>
            <div class="ingredients">${ingredients}</div>
            <div class="steps">${steps}</div>
            <button class="favourite" data-index="${index}">Add to fav</button>
            <button class="delete-btn" data-index="${index}">Delete</button>
            <button class="edit">edit</button>
        </div>
        ` ;
    }) ;
    recipiesContainer.innerHTML = displayRecipies ;  
    saveToStorage() ;


    // save to fav
    document.querySelectorAll('.favourite').forEach((favBtn) => {
        favBtn.addEventListener('click', () => {
            const index = favBtn.getAttribute('data-index');
             const recipe = recipies[index];
             addToFavorites(recipe) ;
        }) ;
    }) ;
    
    // edit btn
    document.querySelectorAll('.edit').forEach((editbtn, index) => {
        editbtn.addEventListener('click', () => {
            const recipieCard = editbtn.closest('.recipie-card');
            const recipe = recipies[index];

            recipieCard.innerHTML = `
                <input class="edited-title" value="${recipe.title}">
                <textarea class="edited-ingredients">${recipe.ingredients}</textarea>
                <textarea class="edited-steps">${recipe.steps}</textarea>
                <div class="card-actions">
                    <button class="save">save</button>
                    <button class="cancel">cancel</button>
                </div>
            `;

            recipieCard.querySelector('.save').addEventListener('click', () => {
                const newTitle = recipieCard.querySelector('.edited-title').value;
                const newInredients = recipieCard.querySelector('.edited-ingredients').value;
                const newSteps = recipieCard.querySelector('.edited-steps').value;

                recipies[index].title = newTitle;
                recipies[index].ingredients = newInredients;
                recipies[index].steps = newSteps;

                renderRecipies(searchInput.value);
                saveToStorage();
            });

            recipieCard.querySelector('.cancel').addEventListener('click', () => {
                renderRecipies(searchInput.value);
            });
        });
    });

    // delete button
    document.querySelectorAll('.delete-btn').forEach((deleteBtn) => {
        deleteBtn.addEventListener('click', () => {
            const index = deleteBtn.getAttribute('data-index') ;
            deleteRecipie(index) ;
            saveToStorage() ;
        }) ;
    }) ;
}

// favourite 
function addToFavorites(recipe) {
    if (!favorites.some(fav => fav.title === recipe.title)) {
        favorites.push(recipe) ;
        saveFavorites() ;
        alert('added to favorites')
    } else {
        alert('this recipie is alredy in favorites') 
    }

    console.log(favorites) ;
    
}

function addRecipies() {
    const titleElement  =  document.querySelector('.recipie-tittle') ;
    const ingredientsElement  =  document.querySelector('.recipe-ingredients') ;
    const stepsElement  =  document.querySelector('.recipie-steps') ;

    const title = titleElement.value ;
    const ingredients = ingredientsElement.value ;
    const steps = stepsElement.value ;

    if (!title || !ingredients || !steps) return ;

    recipies.push({title , ingredients , steps}) ;
    renderRecipies(searchInput.value) ;
    
    titleElement.value  = '' ;
    ingredientsElement.value  = '' ;
    stepsElement.value  = '' ;
}

addReciBtn.addEventListener('click' , () => {
    addRecipies() ;
})  ;

searchInput.addEventListener('input', () => renderRecipies(searchInput.value)) ;

// delete button function 
function deleteRecipie(index) {
    recipies.splice(index , 1) ;
    renderRecipies(searchInput.value) ;
}

// initial render 
renderRecipies() ;