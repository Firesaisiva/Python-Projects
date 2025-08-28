import React from 'react';
import { Link } from 'react-router-dom';
import { localStorageUtils } from '../utils/localStorage';

const RecipeCard = ({ meal, onFavoriteToggle }) => {
  const isFavorite = localStorageUtils.isFavorite(meal.idMeal);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isFavorite) {
      localStorageUtils.removeFromFavorites(meal.idMeal);
    } else {
      localStorageUtils.addToFavorites(meal);
    }
    
    // Trigger re-render if callback provided
    if (onFavoriteToggle) {
      onFavoriteToggle();
    }
  };

  return (
    <Link to={`/recipe/${meal.idMeal}`} className="recipe-card block">
      <div className="relative">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full h-48 object-cover"
          loading="lazy"
        />
        <button
          onClick={handleFavoriteClick}
          className="absolute top-2 right-2 p-2 bg-white bg-opacity-90 rounded-full shadow-md hover:bg-opacity-100 transition-all duration-200"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <span className={`text-lg ${isFavorite ? 'text-red-500' : 'text-gray-400'}`}>
            {isFavorite ? '❤️' : '🤍'}
          </span>
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">
          {meal.strMeal}
        </h3>
        {meal.strCategory && (
          <span className="inline-block bg-primary-100 text-primary-700 text-xs px-2 py-1 rounded-full">
            {meal.strCategory}
          </span>
        )}
        {meal.strArea && (
          <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full ml-2">
            {meal.strArea}
          </span>
        )}
      </div>
    </Link>
  );
};

export default RecipeCard;