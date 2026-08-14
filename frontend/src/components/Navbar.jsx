import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { LogOut, LayoutDashboard, Package, ArrowLeftRight, Users } from "lucide-react";

function MisfatMark({ size = 38 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="6"
        y="6"
        width="88"
        height="88"
        stroke="#ffffff"
        strokeWidth="7"
      />

      <g clipPath="url(#misfat-circle-clip)">
        <rect
          x="14"
          y="14"
          width="36"
          height="72"
          fill="#0f1d42"
          opacity="0.18"
        />

        <rect
          x="50"
          y="14"
          width="36"
          height="72"
          fill="#f94f03"
        />
      </g>

      <defs>
        <clipPath id="misfat-circle-clip">
          <circle cx="50" cy="50" r="31" />
        </clipPath>
      </defs>
    </svg>
  );
}

function MisfatLogo() {
  return (
    <div className="flex items-center gap-3 select-none">
      <MisfatMark size={38} />

      <div className="leading-none">
        <div
          className="flex items-baseline text-white"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          <span className="text-[22px] font-extrabold tracking-tight">
            misfat
          </span>

          <span className="text-[9px] font-bold ml-0.5 self-start mt-1">
            ®
          </span>
        </div>

        <div
          className="text-[8px] font-semibold tracking-[0.38em] mt-1 text-white/60"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          FILTRATION
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `relative flex items-center gap-2 px-3.5 py-2 rounded-md text-[13px] font-medium transition-all duration-200 ${
      isActive
        ? "bg-[#f94f03] text-white shadow-sm"
        : "text-white/65 hover:bg-white/[0.07] hover:text-white"
    }`;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      className="bg-[#0f1d42] border-b border-white/[0.08] shadow-sm"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">

          {/* Logo + Navigation */}
          <div className="flex items-center gap-8">
            <NavLink to="/" className="shrink-0">
              <MisfatLogo />
            </NavLink>

            <div className="hidden md:flex items-center gap-1">
              <NavLink to="/" className={linkClass} end>
                <LayoutDashboard size={15} />
                <span>Tableau de bord</span>
              </NavLink>

              <NavLink to="/produits" className={linkClass}>
                <Package size={15} />
                <span>Produits</span>
              </NavLink>

              <NavLink to="/mouvements" className={linkClass}>
                <ArrowLeftRight size={15} />
                <span>Mouvements</span>
              </NavLink>

              <NavLink to="/users" className={linkClass}>
                <Users size={15} />
                <span>Utilisateurs</span>
              </NavLink>
            </div>
          </div>

          {/* User + Logout */}
          <div className="flex items-center gap-4">

            <div className="hidden sm:flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#f94f03]/10 border border-[#f94f03]/30 flex items-center justify-center">
                <span className="text-[#f94f03] text-xs font-bold">
                  {user?.nom?.charAt(0)?.toUpperCase() || "U"}
                </span>
              </div>

              <div className="leading-tight">
                <div className="text-white text-[13px] font-medium">
                  {user?.nom || "Utilisateur"}
                </div>

                <div className="text-white/40 text-[10px] tracking-wide">
                  PLATEFORME INTERNE
                </div>
              </div>
            </div>

            <div className="h-7 w-px bg-white/10 hidden sm:block" />

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-[12px] font-medium text-white/60 hover:text-white border border-white/10 hover:border-[#f94f03]/50 rounded-md px-3 py-2 hover:bg-[#f94f03]/10 transition-all duration-200"
            >
              <LogOut size={15} />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}