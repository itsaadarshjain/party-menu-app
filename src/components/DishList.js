import DishCard from "./DishCard";

function DishList({
  dishes,
  onAddDish,
  onRemoveDish,
  selectedDishes,
  onViewIngredients
}) {
  return (
    <div className="dish-list">
      {dishes.map((dish) => (
        <DishCard
          key={dish.id}
          dish={dish}
          isSelected={selectedDishes.includes(dish.id)}
          onAddDish={() => (onAddDish.id)}
          onRemoveDish={() => (onRemoveDish.id)}
          onViewIngredients={() => onViewIngredients(dish)}
        />
      ))}
    </div>
  );
}

export default DishList
