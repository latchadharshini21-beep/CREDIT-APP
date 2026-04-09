import { BrowserRouter, Routes, Route, Navigate, NavLink, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import LoginPage from "@/pages/LoginPage";
import AdminDashboard from "@/pages/AdminDashboard";
import UserPanel from "@/pages/UserPanel";
import PaymentPage from "@/pages/PaymentPage";
import TransactionHistory from "@/pages/TransactionHistory";

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    padding: "0.5rem 1rem",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "500",
    background: isActive ? "linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)" : "transparent",
    color: isActive ? "white" : "#4a5568",
  });

  return (
    <nav style={{ background: "white", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontWeight: "700", fontSize: "1.2rem", color: "#1a1a2e" }}>💳 CreditPay</span>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        {isAdmin ? (
          <>
            <NavLink to="/dashboard" style={linkStyle}>Dashboard</NavLink>
            <NavLink to="/transactions" style={linkStyle}>Transactions</NavLink>
          </>
        ) : (
          <>
            <NavLink to="/cards" style={linkStyle}>My Cards</NavLink>
            <NavLink to="/payment" style={linkStyle}>Pay</NavLink>
            <NavLink to="/transactions" style={linkStyle}>History</NavLink>
          </>
        )}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <span style={{ color: "#718096", fontSize: "0.9rem" }}>👤 {user?.name}</span>
        <button
          onClick={handleLogout}
          style={{ padding: "0.4rem 1rem", background: "#fc8181", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "500" }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

const ProtectedLayout = () => {
  const { user, isAdmin } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8" }}>
      <Navbar />
      <Routes>
        <Route index element={<Navigate to={isAdmin ? "/dashboard" : "/cards"} replace />} />
        <Route path="dashboard" element={isAdmin ? <AdminDashboard /> : <Navigate to="/cards" replace />} />
        <Route path="cards" element={!isAdmin ? <UserPanel /> : <Navigate to="/dashboard" replace />} />
        <Route path="payment" element={!isAdmin ? <PaymentPage /> : <Navigate to="/dashboard" replace />} />
        <Route path="transactions" element={<TransactionHistory />} />
      </Routes>
    </div>
  );
};

const App = () => (
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/*" element={<ProtectedLayout />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
);

export default App;