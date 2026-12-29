import { useParams, Link } from "react-router-dom";
import { menu } from "../data/menu";

export default function FoodDetail({ addToCart }) {
  const { id } = useParams();
  const item = menu.find((food) => food.id === Number(id));

  // Task 3.4: Using `if` for conditional rendering
  if (!item) {
    return (
      <section className="not-found">
        <h2>Item not found</h2>
        <Link to="/menu">Back to Menu</Link>
      </section>
    );
  }

  return (
    <section className="food-detail">
      {item.img ? (
        <img className="detail-image" src={item.img} alt={item.name} />
      ) : (
        <div className="detail-icon">{item.icon}</div>
      )}
      <h2>{item.name}</h2>
      <p>Category: {item.category}</p>
      <p className="price">Price: ${item.price.toFixed(2)}</p>

      {!item.available && <p className="status sold-out">Sold Out</p>}

      <div className="detail-actions">
        <button
          disabled={!item.available}
          onClick={() => addToCart(item)}
        >
          Add to Cart
        </button>
        <Link to="/menu" className="detail-link">
          Back to Menu
        </Link>
      </div>
    </section>
  );
}