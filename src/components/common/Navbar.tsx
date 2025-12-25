import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { useSearch } from "../../context/SearchContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const { query, setQuery } = useSearch();

  const count = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <nav className="bg-blue-600 p-4 flex items-center gap-6">
<Link to="/" className="leading-tight whitespace-nowrap">
  <div className="text-2xl font-extrabold tracking-wide">
    FlipShop🛍️
  </div>

  <div className="text-xs text-white/30 font-medium -mt-1">
     Amul Tomar
  </div>
</Link>

      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search products..."
        className="flex-1 px-4 py-2 rounded outline-none"
      />

      <span className="text-white">👋🏼{user?.name}</span>

      <Link to="/cart" className="text-white font-medium">
        Cart 🛒{count}
      </Link>

      <button
        onClick={logout}
        className="bg-white text-blue-600 px-3 py-1 rounded"
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
