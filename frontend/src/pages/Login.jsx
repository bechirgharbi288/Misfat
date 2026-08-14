import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, AlertCircle, ArrowRight, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
/* ============================================================
   MISFAT FILTRATION — Login
   Palette : navy #0f1d42 · orange #f94f03
   Fonts   : Poppins (marque / titres) · Inter (interface)

   ============================================================ */

const FONT_IMPORT_URL =
  "https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap";

function MisfatMark({ tone = "dark", size = 40 }) {
  // tone "dark"  -> pour fond clair (trait + moitié gauche en navy)
  // tone "light" -> pour fond navy (trait blanc, moitié gauche invisible/fondue)
  const stroke = tone === "dark" ? "#0f1d42" : "#ffffff";
  const leftFill = tone === "dark" ? "#0f1d42" : "#0f1d42";
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <rect x="6" y="6" width="88" height="88" stroke={stroke} strokeWidth="7" />
      <g clipPath="url(#misfat-circle-clip)">
        <rect x="14" y="14" width="36" height="72" fill={leftFill} opacity={tone === "dark" ? 1 : 0.18} />
        <rect x="50" y="14" width="36" height="72" fill="#f94f03" />
      </g>
      <defs>
        <clipPath id="misfat-circle-clip">
          <circle cx="50" cy="50" r="31" />
        </clipPath>
      </defs>
    </svg>
  );
}

function MisfatLogo({ tone = "dark", markSize = 40 }) {
  const wordColor = tone === "dark" ? "text-[#0f1d42]" : "text-white";
  const subColor = tone === "dark" ? "text-[#0f1d42]/70" : "text-white/70";
  return (
    <div className="flex items-center gap-3 select-none">
      <MisfatMark tone={tone} size={markSize} />
      <div className="leading-none">
        <div className={`flex items-baseline ${wordColor}`} style={{ fontFamily: "'Poppins', sans-serif" }}>
          <span className="text-[26px] font-extrabold tracking-tight">misfat</span>
          <span className="text-[10px] font-bold ml-0.5 self-start mt-1">®</span>
        </div>
        <div
          className={`text-[10px] font-semibold tracking-[0.42em] mt-1 ${subColor}`}
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          FILTRATION
        </div>
      </div>
    </div>
  );
}

/* Signature graphic — coupe d'une cartouche filtrante plissée,
   ancrée au vocabulaire visuel de la marque (filtration industrielle). */
function FilterRingSignature() {
  return (
    <svg
      viewBox="0 0 520 520"
      className="absolute -left-24 -bottom-24 w-[560px] h-[560px] opacity-90"
      aria-hidden="true"
    >
      <circle cx="260" cy="260" r="230" fill="none" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1" />
      <circle cx="260" cy="260" r="190" fill="none" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1" />
      <circle cx="260" cy="260" r="150" fill="none" stroke="#f94f03" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="2 6" />
      <circle cx="260" cy="260" r="112" fill="none" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1" />
      {Array.from({ length: 36 }).map((_, i) => {
        const angle = (i * 360) / 36;
        const rad = (angle * Math.PI) / 180;
        const r1 = 112;
        const r2 = 150;
        const x1 = 260 + r1 * Math.cos(rad);
        const y1 = 260 + r1 * Math.sin(rad);
        const x2 = 260 + r2 * Math.cos(rad);
        const y2 = 260 + r2 * Math.sin(rad);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#ffffff"
            strokeOpacity={i % 3 === 0 ? "0.22" : "0.08"}
            strokeWidth="1"
          />
        );
      })}
      <circle cx="260" cy="260" r="46" fill="#0f1d42" stroke="#f94f03" strokeWidth="2" />
      <circle cx="260" cy="260" r="6" fill="#f94f03" />
    </svg>
  );
}

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");

      await new Promise((resolve, reject) =>
        setTimeout(() => {
          if (password.length < 4) reject({ response: { data: { message: "Identifiants invalides" } } });
          else resolve();
        }, 900)
      );
    } catch (err) {
      setError(err.response?.data?.message || "Erreur de connexion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{`@import url('${FONT_IMPORT_URL}');`}</style>

      {/* ---------- Panneau de marque ---------- */}
      <div className="hidden lg:flex lg:w-[46%] relative overflow-hidden bg-[#0f1d42]">
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <FilterRingSignature />

        <div className="relative z-10 flex flex-col justify-between w-full p-12">
          <MisfatLogo tone="light" markSize={44} />

          <div className="max-w-sm">
            <div
              className="text-[11px] font-semibold tracking-[0.3em] text-[#f94f03] mb-4"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              GESTION DES STOCKS
            </div>
            <h2
              className="text-white text-[28px] leading-[1.25] font-bold mb-4"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Systèmes de filtration industrielle
            </h2>
            <p className="text-white/60 text-sm leading-relaxed">
              Suivez les cartouches, filtres et composants en stock sur l'ensemble
              de vos dépôts, en temps réel.
            </p>
          </div>

          <div className="flex items-center gap-8 text-white/40 text-[11px] tracking-[0.2em]" style={{ fontFamily: "'Poppins', sans-serif" }}>
            <span>MISFAT.TN</span>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <span>PLATEFORME INTERNE</span>
          </div>
        </div>
      </div>

      {/* ---------- Panneau formulaire ---------- */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-white">
        <div className="w-full max-w-[380px]">
          <div className="mb-10 lg:hidden">
            <MisfatMark tone="dark" size={44} />
          </div>

          <div className="hidden lg:block mb-10">
            <MisfatLogo tone="dark" markSize={40} />
          </div>

          <div className="mb-8">
            <h1
              className="text-[#0f1d42] text-2xl font-bold tracking-tight"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Connexion
            </h1>
            <p className="text-slate-500 text-sm mt-1.5">
              Entrez vos identifiants pour accéder au tableau de bord.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {error && (
              <div className="flex items-start gap-2.5 bg-[#f94f03]/[0.06] border border-[#f94f03]/25 text-[#c23f02] text-sm rounded-md px-3.5 py-3">
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="block text-[11px] font-semibold tracking-[0.14em] text-[#0f1d42]/70 mb-2"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                EMAIL
              </label>
              <div className="relative">
                <Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0f1d42]/35" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-[#0f1d42]/15 rounded-md pl-10 pr-3.5 py-2.5 text-[#0f1d42] text-sm placeholder:text-slate-400 outline-none transition focus:border-[#f94f03] focus:ring-2 focus:ring-[#f94f03]/15"
                  placeholder="vous@misfat.tn"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="block text-[11px] font-semibold tracking-[0.14em] text-[#0f1d42]/70"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  MOT DE PASSE
                </label>
                <button
                  type="button"
                  className="text-[11px] font-medium text-[#f94f03] hover:text-[#c23f02] transition"
                >
                  Mot de passe oublié ?
                </button>
              </div>
              <div className="relative">
                <Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0f1d42]/35" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white border border-[#0f1d42]/15 rounded-md pl-10 pr-10 py-2.5 text-[#0f1d42] text-sm placeholder:text-slate-400 outline-none transition focus:border-[#f94f03] focus:ring-2 focus:ring-[#f94f03]/15"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#0f1d42]/35 hover:text-[#0f1d42]/60 transition"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#f94f03] hover:bg-[#d5450a] text-white font-semibold rounded-md py-2.5 text-sm transition disabled:opacity-50 disabled:cursor-not-allowed mt-2"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Connexion...
                </>
              ) : (
                <>
                  Se connecter
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-[12px] text-slate-400 mt-10">
            Accès réservé au personnel MISFAT · besoin d'aide ?{" "}
            <span className="text-[#0f1d42] font-medium">Contactez l'IT</span>
          </p>
        </div>
      </div>
    </div>
  );
}