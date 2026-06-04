import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { cartCount } = useCart();

  const handleLogout = async () => {
    await logout();
    if (user?.role === "admin") alert("Vous êtes sortie du côté admin ✅");
    navigate("/login");
  };

  return (
    <nav>
      <Link to="/" className="brand">💎 Jawharat Bladi</Link>

      <div className="nav-links">
        <NavLink to="/">🏠 Accueil</NavLink>
        <NavLink to="/products">💍 Produits</NavLink>
        <NavLink to="/cart">🛒 Panier <span className="counter-badge">{cartCount}</span></NavLink>
        <NavLink to="/custom-design">🎨 Design personnalisé</NavLink>
        {user?.role === "admin" && <NavLink to="/admin">📦 Admin</NavLink>}
        {user ? (
          <button className="nav-button" onClick={handleLogout}>Logout</button>
        ) : (
          <NavLink to="/login">🔐 Login</NavLink>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
