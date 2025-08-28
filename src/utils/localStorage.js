// Utility functions for localStorage operations
const FAVORITES_KEY = 'food-recipe-favorites';

export const localStorageUtils = {
  // Get favorites from localStorage
  getFavorites: () => {
    try {
      const favorites = localStorage.getItem(FAVORITES_KEY);
      return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
      console.error('Error getting favorites from localStorage:', error);
      return [];
    }
  },

  // Add meal to favorites
  addToFavorites: (meal) => {
    try {
      const favorites = localStorageUtils.getFavorites();
      const isAlreadyFavorite = favorites.some(fav => fav.idMeal === meal.idMeal);
      
      if (!isAlreadyFavorite) {
        const updatedFavorites = [...favorites, meal];
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error adding to favorites:', error);
      return false;
    }
  },

  // Remove meal from favorites
  removeFromFavorites: (mealId) => {
    try {
      const favorites = localStorageUtils.getFavorites();
      const updatedFavorites = favorites.filter(fav => fav.idMeal !== mealId);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
      return true;
    } catch (error) {
      console.error('Error removing from favorites:', error);
      return false;
    }
  },

  // Check if meal is in favorites
  isFavorite: (mealId) => {
    try {
      const favorites = localStorageUtils.getFavorites();
      return favorites.some(fav => fav.idMeal === mealId);
    } catch (error) {
      console.error('Error checking if meal is favorite:', error);
      return false;
    }
  },

  // Clear all favorites
  clearFavorites: () => {
    try {
      localStorage.removeItem(FAVORITES_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing favorites:', error);
      return false;
    }
  }
};

export default localStorageUtils;