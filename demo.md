# Food Recipe Website Demo Guide

Welcome to the Food Recipe Website! Here's how to explore all the features:

## 🚀 Quick Start

1. Start the development server:
   ```bash
   npm start
   ```

2. Open your browser and go to `http://localhost:3000`

## 🔍 Features to Test

### 1. Homepage Features
- **Search Recipes**: Try searching for popular dishes like:
  - "chicken"
  - "pasta"
  - "curry"
  - "beef"
  - "fish"

- **Category Filtering**: Click on different category buttons:
  - Seafood
  - Vegetarian
  - Dessert
  - Beef
  - Chicken
  - Pork

### 2. Recipe Details
- Click on any recipe card to view full details
- Features to check:
  - ✅ High-quality recipe image
  - ✅ Complete ingredients list with measurements
  - ✅ Step-by-step cooking instructions
  - ✅ YouTube video tutorial (when available)
  - ✅ Recipe tags and categories
  - ✅ Add/remove from favorites (heart icon)

### 3. Favorites System
- Add recipes to favorites by clicking the heart icon
- Navigate to "Favorites" in the header
- Remove recipes from favorites
- Test the "Clear All" functionality

### 4. Responsive Design
- Test on different screen sizes:
  - Mobile (320px - 768px)
  - Tablet (768px - 1024px)
  - Desktop (1024px+)

### 5. Error Handling
- Try searching for something that doesn't exist like "xyzabc"
- Test what happens when you temporarily disconnect from the internet

## 🎯 Recommended Test Flow

1. **Landing Experience**: 
   - Load the homepage and see random recipes
   - Notice the clean, modern design

2. **Search Functionality**:
   - Search for "chicken" to see multiple results
   - Try category filtering with "Dessert"

3. **Recipe Exploration**:
   - Click on an interesting recipe
   - Scroll through ingredients and instructions
   - Watch the YouTube video if available

4. **Favorites Management**:
   - Save 3-5 recipes to favorites
   - Go to the Favorites page
   - Remove one recipe
   - Add more recipes from the homepage

5. **Mobile Testing**:
   - Resize your browser to mobile width
   - Test touch interactions
   - Verify responsive navigation

## 🌟 What Makes This Special

- **Real-time API Integration**: All data comes from TheMealDB
- **Persistent Favorites**: Uses localStorage to remember your choices
- **Modern UX**: Smooth animations and loading states
- **Comprehensive Recipe Data**: Ingredients, instructions, videos, and more
- **Responsive Design**: Works perfectly on all devices

## 🚀 Performance Features

- **Optimized Images**: Lazy loading for recipe images
- **Error Boundaries**: Graceful error handling
- **Loading States**: Visual feedback during API calls
- **Responsive Grid**: Adaptive layout for different screen sizes

Enjoy exploring the world of recipes! 🍽️✨