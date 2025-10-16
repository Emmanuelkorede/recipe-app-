import { favorites, saveFavorites } from './recipies.js';

const favoriteContainer = document.querySelector('.favorites-recipies');

function renderFavorites() {
  if (favorites.length === 0) {
    favoriteContainer.innerHTML = '<p>No favorite recipes yet 😢</p>';
    return;
  }

  let displayFavourites = '';
  favorites.forEach((fav, index) => {
    displayFavourites += `
      <div class="fav-card">
        <div class="title">${fav.title}</div>
        <div class="ingredients">${fav.ingredients}</div>
        <div class="steps">${fav.steps}</div>
        <button class="remove-fav" data-index="${index}">Remove from favorites</button>
      </div>
    `;
  });

  favoriteContainer.innerHTML = displayFavourites;

  // Remove from favorites
  document.querySelectorAll('.remove-fav').forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = btn.getAttribute('data-index');
      favorites.splice(index, 1);
      saveFavorites();
      renderFavorites();
    });
  });
}

renderFavorites();

