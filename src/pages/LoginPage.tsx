import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch {
      setError("Invalid email or password!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)" }}>
      <div style={{ background: "white", padding: "2.5rem", borderRadius: "16px", boxShadow: "0 20px 60px rgba(0,0,0,0.3)", width: "100%", maxWidth: "420px" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ fontSize: "3rem" }}>💳</div>
          <h1 style={{ color: "#1a1a2e", marginBottom: "0.5rem" }}>CreditPay</h1>
          <p style={{ color: "#718096" }}>Sign in to your account</p>
        </div>

        {error && (
          <div style={{ background: "#fed7d7", color: "#9b2335", padding: "0.75rem", borderRadius: "8px", marginBottom: "1rem", textAlign: "center" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600", color: "#4a5568" }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@credit.com"
              required
              style={{ width: "100%", padding: "0.75rem", border: "2px solid #e2e8f0", borderRadius: "8px", fontSize: "1rem", boxSizing: "border-box" }}
            />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600", color: "#4a5568" }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{ width: "100%", padding: "0.75rem", border: "2px solid #e2e8f0", borderRadius: "8px", fontSize: "1rem", boxSizing: "border-box" }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{ width: "100%", padding: "0.75rem", background: "linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)", color: "white", border: "none", borderRadius: "8px", fontSize: "1rem", cursor: "pointer", fontWeight: "600" }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div style={{ marginTop: "1.5rem", padding: "1rem", background: "#f7fafc", borderRadius: "8px", fontSize: "0.85rem", color: "#718096" }}>
          <p style={{ margin: "0.2rem 0" }}><strong>Admin:</strong> admin@credit.com / admin123</p>
          <p style={{ margin: "0.2rem 0" }}><strong>User:</strong> user@credit.com / user123</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;