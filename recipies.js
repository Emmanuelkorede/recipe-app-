 export const recipies = JSON.parse(localStorage.getItem('recipies')) || [] ; 
 export const favorites = JSON.parse(localStorage.getItem('favorites')) || [] ;

// saveToStorage 
 export function saveToStorage() {
    localStorage.setItem('recipies', JSON.stringify(recipies)) ;
}

export function saveFavorites() {
    localStorage.setItem('favorites', JSON.stringify(favorites)) ;
}