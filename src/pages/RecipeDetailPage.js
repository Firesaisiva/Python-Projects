import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { mealAPI } from '../utils/api';
import { localStorageUtils } from '../utils/localStorage';

const RecipeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (id) {
      loadRecipe(id);
      setIsFavorite(localStorageUtils.isFavorite(id));
    }
  }, [id]);

  const loadRecipe = async (mealId) => {
    try {
      setIsLoading(true);
      setError(null);
      const recipeData = await mealAPI.getMealById(mealId);
      
      if (recipeData) {
        setRecipe(recipeData);
      } else {
        setError('Recipe not found');
      }
    } catch (error) {
      console.error('Error loading recipe:', error);
      setError('Failed to load recipe. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFavoriteToggle = () => {
    if (!recipe) return;
    
    if (isFavorite) {
      localStorageUtils.removeFromFavorites(recipe.idMeal);
      setIsFavorite(false);
    } else {
      localStorageUtils.addToFavorites(recipe);
      setIsFavorite(true);
    }
  };

  const handleRetry = () => {
    loadRecipe(id);
  };

  const getIngredients = () => {
    if (!recipe) return [];
    
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      
      if (ingredient && ingredient.trim()) {
        ingredients.push({
          ingredient: ingredient.trim(),
          measure: measure ? measure.trim() : ''
        });
      }
    }
    return ingredients;
  };

  const getYouTubeVideoId = (url) => {
    if (!url) return null;
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
    return match ? match[1] : null;
  };

  if (isLoading) {
    return <LoadingSpinner text="Loading recipe details..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={handleRetry} />;
  }

  if (!recipe) {
    return <ErrorMessage message="Recipe not found" />;
  }

  const ingredients = getIngredients();
  const youtubeVideoId = getYouTubeVideoId(recipe.strYoutube);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center text-gray-600 hover:text-gray-900 transition-colors"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      {/* Recipe Header */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
        <div className="relative">
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="w-full h-64 md:h-96 object-cover"
          />
          <button
            onClick={handleFavoriteToggle}
            className="absolute top-4 right-4 p-3 bg-white bg-opacity-90 rounded-full shadow-lg hover:bg-opacity-100 transition-all duration-200"
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <span className={`text-2xl ${isFavorite ? 'text-red-500' : 'text-gray-400'}`}>
              {isFavorite ? '❤️' : '🤍'}
            </span>
          </button>
        </div>
        
        <div className="p-6">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {recipe.strMeal}
          </h1>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {recipe.strCategory && (
              <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
                {recipe.strCategory}
              </span>
            )}
            {recipe.strArea && (
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                {recipe.strArea}
              </span>
            )}
            {recipe.strTags && recipe.strTags.split(',').map((tag, index) => (
              <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                {tag.trim()}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Ingredients */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Ingredients</h2>
            <ul className="space-y-2">
              {ingredients.map((item, index) => (
                <li key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                  <span className="text-gray-900">{item.ingredient}</span>
                  {item.measure && (
                    <span className="text-gray-600 text-sm font-medium">{item.measure}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Instructions */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Instructions</h2>
            <div className="prose max-w-none">
              {recipe.strInstructions.split('\n').map((paragraph, index) => (
                paragraph.trim() && (
                  <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                    {paragraph.trim()}
                  </p>
                )
              ))}
            </div>
          </div>

          {/* YouTube Video */}
          {youtubeVideoId && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Video Tutorial</h2>
              <div className="aspect-video">
                <iframe
                  src={`https://www.youtube.com/embed/${youtubeVideoId}`}
                  title={`${recipe.strMeal} recipe video`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full rounded-lg"
                ></iframe>
              </div>
            </div>
          )}

          {/* External Link */}
          {recipe.strSource && (
            <div className="mt-6">
              <a
                href={recipe.strSource}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center btn-primary"
              >
                View Original Recipe
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetailPage;