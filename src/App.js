import React, { useState } from 'react';
import dishes from './data/mockDishes.js';

import DishList from './components/DishList.js';
import Filters from './components/Filters.js';
import IngredientModal from './components/IngredientModal.js';

import './App.css';

function App() {
  const [selectedCategory, setSelectedCategory] = useState("MAIN COURSE");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentDish, setCurrentDish] = useState(null);
  
  const filteredDishes = dishes.filter((dish) => {
    const onSelectedCategory =
      selectedCategory === "ALL" || dish.mealType === selectedCategory;
    const onSearchTerm =
      searchTerm.trim() === "" ||
      dish.name.toLowerCase().includes(searchTerm.toLowerCase());
    const onVegOnly = !vegOnly || dish.type.toUpperCase() === "VEG";
    return onSelectedCategory && onSearchTerm && onVegOnly;
  });

  const toggleDishSelection = (id) => {
    setSelectedDishes((prev) =>
      prev.includes(id) ? prev.filter((eachId) => eachId !== id) : [...prev, id]
    );
  };

  const openModal = (dish) => {
    setCurrentDish(dish);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentDish(null);
  };

  return (
    <div className="app-container">
      <Filters
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        vegOnly={vegOnly}
        setVegOnly={setVegOnly}
        selectedDishes={selectedDishes}
      />

      <DishList 
        dishes={filteredDishes}
        selectedDishes={selectedDishes}
        onToggleSelect={toggleDishSelection}
        onViewIngredients={openModal}
      />

      <div className="footer">
        <div>
          <h1>Total Dish Selected {selectedDishes.length}</h1>
          <button>

          </button>
        </div>
        
        <button className="continue-btn">Continue</button>
      </div>

      {isModalOpen && currentDish && (
        <IngredientModal dish={currentDish} onClose={closeModal} />
      )}
    </div>
  );
}


export default App;
