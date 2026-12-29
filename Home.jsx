
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="home">
      <h1>Welcome to Wester Canteen</h1>
      <p>Skip the lunch queue! Browse our menu and order ahead.</p>
      <button className="primary-btn" onClick={() => navigate("/menu")}>
        Order Now
      </button>
      
    </section>
  );
}