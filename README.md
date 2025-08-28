# Food Recipe Website

A modern, responsive food recipe website built with React and TheMealDB API. Discover, search, and save your favorite recipes from around the world!

## 🚀 Features

- **Recipe Search**: Search for recipes by name with real-time results
- **Category Filtering**: Browse recipes by categories (Seafood, Vegetarian, Dessert, etc.)
- **Recipe Details**: View detailed recipe information including ingredients, instructions, and video tutorials
- **Favorites System**: Save and manage your favorite recipes with localStorage
- **Responsive Design**: Optimized for both mobile and desktop devices
- **Modern UI**: Clean, intuitive interface built with Tailwind CSS

## 🛠️ Tech Stack

- **Frontend**: React (JavaScript)
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **API**: TheMealDB API
- **Storage**: Local Storage for favorites

## 📱 Pages

1. **Home Page** (`/`)
   - Search bar for finding recipes
   - Category filter buttons
   - Grid display of recipe cards
   - Random recipes on initial load

2. **Recipe Detail Page** (`/recipe/:id`)
   - High-quality recipe image
   - Complete ingredients list
   - Step-by-step instructions
   - YouTube video tutorial (if available)
   - Add/remove from favorites

3. **Favorites Page** (`/favorites`)
   - Display all saved favorite recipes
   - Remove recipes from favorites
   - Clear all favorites option

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn

### Installation

1. Clone the repository or download the source code

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## 📡 API Integration

This application uses the [TheMealDB API](https://www.themealdb.com/api.php) with the following endpoints:

- **Search by name**: `https://www.themealdb.com/api/json/v1/1/search.php?s={name}`
- **Lookup by ID**: `https://www.themealdb.com/api/json/v1/1/lookup.php?i={id}`
- **Filter by category**: `https://www.themealdb.com/api/json/v1/1/filter.php?c={category}`
- **List categories**: `https://www.themealdb.com/api/json/v1/1/list.php?c=list`
- **Random meal**: `https://www.themealdb.com/api/json/v1/1/random.php`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.js       # Navigation header
│   ├── SearchBar.js    # Recipe search component
│   ├── CategoryFilter.js # Category filtering
│   ├── RecipeCard.js   # Recipe card display
│   ├── RecipeGrid.js   # Grid layout for recipes
│   ├── LoadingSpinner.js # Loading state component
│   └── ErrorMessage.js # Error display component
├── pages/              # Page components
│   ├── HomePage.js     # Main landing page
│   ├── RecipeDetailPage.js # Individual recipe view
│   └── FavoritesPage.js # Saved recipes page
├── utils/              # Utility functions
│   ├── api.js         # API service functions
│   └── localStorage.js # Local storage utilities
├── App.js             # Main app component
├── index.js           # App entry point
└── index.css          # Global styles with Tailwind
```

## ✨ Key Features

### Search & Discovery
- Real-time recipe search by name
- Browse by food categories
- Random recipe suggestions
- Responsive recipe grid layout

### Recipe Details
- High-resolution food images
- Comprehensive ingredient lists with measurements
- Detailed cooking instructions
- Embedded YouTube cooking videos
- Recipe tags and categories

### Favorites Management
- One-click save/remove favorites
- Persistent storage using localStorage
- Dedicated favorites page
- Bulk favorites management

### User Experience
- Loading spinners for better UX
- Error handling with retry options
- Responsive design for all devices
- Smooth animations and transitions

## 🎨 Design Features

- **Modern UI**: Clean, professional design with Tailwind CSS
- **Responsive Layout**: Optimized for mobile, tablet, and desktop
- **Intuitive Navigation**: Easy-to-use header navigation
- **Visual Feedback**: Hover effects, loading states, and animations
- **Accessible**: Proper ARIA labels and semantic HTML

## 🌟 Future Enhancements

- User authentication and cloud favorites sync
- Recipe rating and review system
- Cooking timer integration
- Meal planning and shopping lists
- Social sharing features
- Advanced filtering (cuisine, dietary restrictions, etc.)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Enjoy cooking with **FoodieHub**! 🍽️✨