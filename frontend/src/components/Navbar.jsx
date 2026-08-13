import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition ${
      isActive ? "bg-navy-700 text-white" : "text-slate-300 hover:bg-navy-800 hover:text-white"
    }`;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-navy-950 border-b border-navy-700">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <div className="flex items-center gap-8">
          <span className="text-white font-bold tracking-tight text-lg">
            MISFAT <span className="text-alert">STOCK</span>
          </span>
          <div className="flex gap-2">
            <NavLink to="/" className={linkClass} end>
              Tableau de bord
            </NavLink>
            <NavLink to="/produits" className={linkClass}>
              Produits
            </NavLink>
            <NavLink to="/mouvements" className={linkClass}>
              Mouvements
            </NavLink>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-slate-400 text-sm">{user?.nom}</span>
          <button
            onClick={handleLogout}
            className="text-sm text-slate-300 hover:text-white border border-navy-700 rounded-md px-3 py-1.5 hover:bg-navy-800 transition"
          >
            Déconnexion
          </button>
        </div>
      </div>
    </nav>
  );
}
