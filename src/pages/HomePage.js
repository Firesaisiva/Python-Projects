import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import RecipeGrid from '../components/RecipeGrid';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { mealAPI } from '../utils/api';

const HomePage = () => {
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Load categories on component mount
  useEffect(() => {
    loadCategories();
    loadRandomRecipes();
  }, []);

  // Load categories from API
  const loadCategories = async () => {
    try {
      setIsLoadingCategories(true);
      const categoriesData = await mealAPI.getCategories();
      setCategories(categoriesData);
    } catch (error) {
      console.error('Error loading categories:', error);
    } finally {
      setIsLoadingCategories(false);
    }
  };

  // Load some random recipes for initial display
  const loadRandomRecipes = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Get multiple random meals by making several API calls
      const randomPromises = Array(8).fill().map(() => mealAPI.getRandomMeal());
      const randomMeals = await Promise.all(randomPromises);
      const validMeals = randomMeals.filter(meal => meal !== null);
      
      setRecipes(validMeals);
    } catch (error) {
      console.error('Error loading random recipes:', error);
      setError('Failed to load recipes. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle search
  const handleSearch = async (term) => {
    setSearchTerm(term);
    setSelectedCategory('');
    setHasSearched(true);
    
    if (!term.trim()) {
      loadRandomRecipes();
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      const searchResults = await mealAPI.searchByName(term);
      setRecipes(searchResults);
    } catch (error) {
      console.error('Error searching recipes:', error);
      setError('Failed to search recipes. Please try again.');
      setRecipes([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle category filter
  const handleCategoryChange = async (category) => {
    setSelectedCategory(category);
    setSearchTerm('');
    setHasSearched(true);

    if (!category) {
      loadRandomRecipes();
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      const categoryResults = await mealAPI.filterByCategory(category);
      setRecipes(categoryResults);
    } catch (error) {
      console.error('Error filtering by category:', error);
      setError('Failed to filter recipes. Please try again.');
      setRecipes([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle retry
  const handleRetry = () => {
    if (searchTerm) {
      handleSearch(searchTerm);
    } else if (selectedCategory) {
      handleCategoryChange(selectedCategory);
    } else {
      loadRandomRecipes();
    }
  };

  // Force re-render when favorites change
  const handleFavoriteToggle = () => {
    // This will trigger a re-render of the RecipeGrid component
    setRecipes([...recipes]);
  };

  const getPageTitle = () => {
    if (searchTerm) return `Search results for "${searchTerm}"`;
    if (selectedCategory) return `${selectedCategory} Recipes`;
    return hasSearched ? 'Recipes' : 'Discover Amazing Recipes';
  };

  const getEmptyMessage = () => {
    if (searchTerm) return `No recipes found for "${searchTerm}"`;
    if (selectedCategory) return `No ${selectedCategory.toLowerCase()} recipes found`;
    return 'No recipes found';
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Discover Amazing Recipes
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Search thousands of delicious recipes from around the world
        </p>
        
        {/* Search Bar */}
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          isLoading={isLoadingCategories}
        />
      </div>

      {/* Results Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {getPageTitle()}
          </h2>
          {recipes.length > 0 && !isLoading && (
            <span className="text-gray-500">
              {recipes.length} recipe{recipes.length !== 1 ? 's' : ''} found
            </span>
          )}
        </div>

        {/* Loading State */}
        {isLoading && <LoadingSpinner text="Finding delicious recipes..." />}

        {/* Error State */}
        {error && !isLoading && <ErrorMessage message={error} onRetry={handleRetry} />}

        {/* Recipes Grid */}
        {!isLoading && !error && (
          <RecipeGrid
            recipes={recipes}
            onFavoriteToggle={handleFavoriteToggle}
            emptyMessage={getEmptyMessage()}
          />
        )}
      </div>
    </div>
  );
};

export default HomePage;