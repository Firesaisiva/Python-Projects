import React, { useState, useEffect } from 'react';
import RecipeGrid from '../components/RecipeGrid';
import { localStorageUtils } from '../utils/localStorage';

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = () => {
    const favoriteRecipes = localStorageUtils.getFavorites();
    setFavorites(favoriteRecipes);
  };

  const handleFavoriteToggle = () => {
    // Reload favorites when a recipe is removed
    loadFavorites();
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to remove all favorites?')) {
      localStorageUtils.clearFavorites();
      setFavorites([]);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Your Favorite Recipes
        </h1>
        <p className="text-xl text-gray-600">
          All your saved recipes in one place
        </p>
      </div>

      {/* Stats and Actions */}
      {favorites.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-3xl">❤️</div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {favorites.length}
                </p>
                <p className="text-gray-600">
                  Favorite recipe{favorites.length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            
            <button
              onClick={handleClearAll}
              className="btn-secondary flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Clear All
            </button>
          </div>
        </div>
      )}

      {/* Favorites Grid */}
      <div>
        <RecipeGrid
          recipes={favorites}
          onFavoriteToggle={handleFavoriteToggle}
          emptyMessage={
            <div className="text-center py-12">
              <div className="text-6xl mb-4">💔</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No favorites yet
              </h3>
              <p className="text-gray-500 mb-6">
                Start exploring recipes and save your favorites to see them here
              </p>
              <a href="/" className="btn-primary">
                Discover Recipes
              </a>
            </div>
          }
        />
      </div>

      {/* Tips Section */}
      {favorites.length === 0 && (
        <div className="bg-primary-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-primary-900 mb-2">
            💡 Pro Tips
          </h3>
          <ul className="text-primary-700 space-y-1">
            <li>• Click the heart icon on any recipe card to save it to favorites</li>
            <li>• Your favorites are saved locally in your browser</li>
            <li>• Access your favorites anytime from the navigation menu</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;