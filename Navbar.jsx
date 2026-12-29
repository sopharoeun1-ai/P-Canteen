import { NavLink } from "react-router-dom";

export default function Navbar({ totalItems }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">Wester Canteen</div>
      <div className="nav-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
          Home
        </NavLink>
        <NavLink to="/menu" className={({ isActive }) => (isActive ? "active" : "")}>
          Menu
        </NavLink>
        <NavLink to="/cart" className={({ isActive }) => (isActive ? "active" : "")}>
          Cart {totalItems > 0 && <span className="badge">{totalItems}</span>}
        </NavLink>
      </div>
    </nav>
  );
}