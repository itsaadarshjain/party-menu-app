function DishCard({ dish, onAddDish, onRemoveDish, isSelected, onViewIngredients }) {
  return (
    <div className="dish-card">
      <div className="dish-info">
        <h1>{dish.name}</h1>
        <p>{dish.description}</p>
        <button className="ingredient-btn" onClick={onViewIngredients}>
            Ingredient
        </button>
      </div>
      <img src={dish.image} alt={dish.name} className="dish-img" />
      isSelected ? 
      <button
        className={isSelected ? "remove-btn" : "add-btn"}
        onClick={onAddDish(dish.id)}
      >
        {isSelected ? "Remove" : "Add +"}
      </button> : <button
        className={isSelected ? "remove-btn" : "add-btn"}
        onClick={onRemoveDish(dish.id)}
      >
        {isSelected ? "Remove" : "Add +"}
      </button>
    </div>
  );
}

export default DishCard