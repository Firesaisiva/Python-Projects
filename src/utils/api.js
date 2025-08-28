import axios from 'axios';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// API functions for TheMealDB endpoints
export const mealAPI = {
  // Search meals by name
  searchByName: async (name) => {
    try {
      const response = await api.get(`/search.php?s=${name}`);
      return response.data.meals || [];
    } catch (error) {
      console.error('Error searching meals by name:', error);
      throw error;
    }
  },

  // Get meal details by ID
  getMealById: async (id) => {
    try {
      const response = await api.get(`/lookup.php?i=${id}`);
      return response.data.meals ? response.data.meals[0] : null;
    } catch (error) {
      console.error('Error getting meal by ID:', error);
      throw error;
    }
  },

  // Filter meals by category
  filterByCategory: async (category) => {
    try {
      const response = await api.get(`/filter.php?c=${category}`);
      return response.data.meals || [];
    } catch (error) {
      console.error('Error filtering meals by category:', error);
      throw error;
    }
  },

  // Get all categories
  getCategories: async () => {
    try {
      const response = await api.get('/list.php?c=list');
      return response.data.meals || [];
    } catch (error) {
      console.error('Error getting categories:', error);
      throw error;
    }
  },

  // Get random meal
  getRandomMeal: async () => {
    try {
      const response = await api.get('/random.php');
      return response.data.meals ? response.data.meals[0] : null;
    } catch (error) {
      console.error('Error getting random meal:', error);
      throw error;
    }
  }
};

export default mealAPI;