import { Routes, Route } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import PrivateRoute from "./components/PrivateRoute.jsx";
import Navbar from "./components/Navbar.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Produits from "./pages/Produits.jsx";
import Mouvements from "./pages/Mouvements.jsx";
import Users from "./pages/Users.jsx";

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      {children}
    </div>
  );
}

export default function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/produits"
        element={
          <PrivateRoute>
            <Layout>
              <Produits />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/mouvements"
        element={
          <PrivateRoute>
            <Layout>
              <Mouvements />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/users"
        element={
          <PrivateRoute>
            <Layout>
              <Users />
            </Layout>
          </PrivateRoute>
        }
      />
    </Routes>
    
  );
}
