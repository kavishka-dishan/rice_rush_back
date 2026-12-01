const FoodTable = ({ foods, onDelete, onEdit, onAvailabilityChange, }) => {

  return (
    <div className="food-table-wrapper">
      <table className="food-table">
        <thead>
          <tr>
            <th>Food</th>
            <th>Category</th>
            <th>Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {foods.map((food) => (
            <tr key={food._id}>
              <td>
                <div className="food-info">
                  <img
                  src={`http://localhost:5000${food.image}`}
                    alt={food.name}
                    className="food-image"
                  />

                  <div>
                    <strong>{food.name}</strong>
                    <p>{food.description}</p>
                  </div>
                </div>
              </td>

              <td>{food.category}</td>

              <td>Rs. {food.price.toLocaleString()}</td>

              <td>
                <button
                  className={`availability-btn ${
                    food.available ? "available" : "unavailable"
                  }`}
                  onClick={() =>
                    onAvailabilityChange(
                      food._id,
                      !food.available
                    )
                  }
                >
                  {food.available
                    ? "Available"
                    : "Unavailable"}
                </button>
              </td>

              <td>
                <div className="food-actions">
                  <button
                    className="edit-btn"
                    onClick={() => onEdit(food)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => onDelete(food._id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FoodTable;