import { Link } from "react-router-dom";

function FoodCard({ item, addToCart }) {
  return (
    <article className="food-card">
      {item.img ? (
        <img className="food-image" src={item.img} alt={item.name} />
      ) : (
        <span className="food-icon">{item.icon}</span>
      )}
      <h2>{item.name}</h2>
      <p>{item.category}</p>
      <p>${item.price.toFixed(2)}</p>
      {!item.available && <span className="sold-out">Sold Out</span>}
      <div>
        <button type="button" className="add-button" disabled={!item.available} onClick={() => addToCart(item)}>
          Add to Cart
        </button>
      </div>
      <Link className="view-link" to={`/menu/${item.id}`}>
        View details
      </Link>
    </article>
  )
}

export default FoodCard