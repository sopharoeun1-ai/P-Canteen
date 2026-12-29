import { useState } from "react";
import { menu } from "../data/menu";
import FoodCard from "../Components/FoodCard";

export default function Menu({ addToCart }) {
  const [search, setSearch] = useState("");

  const filteredMenu = menu.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <h2>Our Menu</h2>
      <input
        type="text"
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {filteredMenu.length === 0 ? (
        <p className="empty-message">No food found</p>
      ) : (
        <div className="menu-grid">
          {filteredMenu.map((item) => (
            <FoodCard key={item.id} item={item} addToCart={addToCart} />
          ))}
        </div>
      )}
    </section>
  );
}