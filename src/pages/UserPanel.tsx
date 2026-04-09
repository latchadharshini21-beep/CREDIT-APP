import { useState } from "react";
import { CARDS, CreditCard } from "@/lib/models";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const UserPanel = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [cards] = useState<CreditCard[]>(CARDS.filter(c => c.userId === user?.id));

  const cardTypeColor: Record<string, string> = {
    "Visa": "#1a1f71",
    "Mastercard": "#eb001b",
    "Rupay": "#097969",
  };

  const cardTypeBg: Record<string, string> = {
    "Visa": "linear-gradient(135deg, #1a1f71 0%, #2d3cab 100%)",
    "Mastercard": "linear-gradient(135deg, #eb001b 0%, #f79e1b 100%)",
    "Rupay": "linear-gradient(135deg, #097969 0%, #2ecc71 100%)",
  };

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ margin: 0, color: "#1a1a2e" }}>💳 Welcome, {user?.name}!</h1>
        <p style={{ color: "#718096", margin: "0.25rem 0 0" }}>Manage your credit cards and payments</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        {[
          { label: "My Cards", value: cards.length, color: "#0f3460", icon: "💳" },
          { label: "Active Cards", value: cards.filter(c => c.active).length, color: "#48bb78", icon: "✅" },
          { label: "Total Balance", value: `₹${cards.reduce((sum, c) => sum + c.balance, 0).toLocaleString()}`, color: "#ed8936", icon: "💰" },
        ].map(stat => (
          <div key={stat.label} style={{ background: "white", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", borderLeft: `4px solid ${stat.color}` }}>
            <div style={{ fontSize: "1.5rem" }}>{stat.icon}</div>
            <p style={{ color: "#718096", margin: "0.5rem 0 0.25rem", fontSize: "0.9rem" }}>{stat.label}</p>
            <h2 style={{ margin: 0, color: "#1a1a2e" }}>{stat.value}</h2>
          </div>
        ))}
      </div>

      {/* Cards */}
      <h2 style={{ color: "#1a1a2e", marginBottom: "1rem" }}>My Cards</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.5rem", marginBottom: "2rem" }}>
        {cards.map(card => (
          <div key={card.id} style={{ borderRadius: "16px", overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.2)" }}>
            {/* Card Front */}
            <div style={{ background: cardTypeBg[card.cardType], padding: "1.5rem", color: "white", position: "relative" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
                <span style={{ fontSize: "1.2rem", fontWeight: "700" }}>{card.cardType}</span>
                <span style={{ background: card.active ? "rgba(255,255,255,0.2)" : "rgba(255,0,0,0.3)", padding: "0.2rem 0.6rem", borderRadius: "999px", fontSize: "0.8rem" }}>
                  {card.active ? "Active" : "Blocked"}
                </span>
              </div>
              <p style={{ fontFamily: "monospace", fontSize: "1.2rem", letterSpacing: "0.2rem", margin: "0 0 1.5rem" }}>{card.cardNumber}</p>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <p style={{ fontSize: "0.7rem", opacity: 0.7, margin: "0 0 0.2rem" }}>CARD HOLDER</p>
                  <p style={{ fontWeight: "600", margin: 0 }}>{card.cardHolder}</p>
                </div>
                <div>
                  <p style={{ fontSize: "0.7rem", opacity: 0.7, margin: "0 0 0.2rem" }}>EXPIRES</p>
                  <p style={{ fontWeight: "600", margin: 0 }}>{card.expiry}</p>
                </div>
              </div>
            </div>
            {/* Card Info */}
            <div style={{ background: "white", padding: "1rem 1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                <span style={{ color: "#718096", fontSize: "0.9rem" }}>Balance Used</span>
                <span style={{ fontWeight: "600", color: "#1a1a2e" }}>₹{card.balance.toLocaleString()} / ₹{card.limit.toLocaleString()}</span>
              </div>
              <div style={{ background: "#e2e8f0", borderRadius: "999px", height: "8px", marginBottom: "1rem" }}>
                <div style={{ background: cardTypeColor[card.cardType], borderRadius: "999px", height: "8px", width: `${(card.balance / card.limit) * 100}%` }} />
              </div>
              <button
                onClick={() => navigate("/payment", { state: { cardId: card.id } })}
                disabled={!card.active}
                style={{ width: "100%", padding: "0.6rem", background: card.active ? cardTypeBg[card.cardType] : "#e2e8f0", color: card.active ? "white" : "#a0aec0", border: "none", borderRadius: "8px", cursor: card.active ? "pointer" : "not-allowed", fontWeight: "600" }}
              >
                {card.active ? "Make Payment" : "Card Blocked"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserPanel;