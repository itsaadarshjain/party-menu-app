function IngredientModal({ dish, onClose }) {
  return (
    <div className="modal">
      <div className="modal-content">
        <button className="close" onClick={onClose}>
          ×
        </button>
        <img src={dish.image} alt={dish.name} className="modal-img" />
        <h3>{dish.name}</h3>
        <p>{dish.description}</p>
        <h4>Ingredients</h4>
        <ul>
          {dish.ingredients?.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default IngredientModal