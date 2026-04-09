import { useState } from "react";
import { CARDS, TRANSACTIONS, USERS, CreditCard } from "@/lib/models";

const AdminDashboard = () => {
  const [cards, setCards] = useState<CreditCard[]>(CARDS);
  const [showForm, setShowForm] = useState(false);
  const [newCard, setNewCard] = useState({ cardHolder: "", cardNumber: "", expiry: "", cardType: "Visa", limit: "", userId: "2" });

  const handleAdd = () => {
    if (!newCard.cardHolder || !newCard.cardNumber) return;
    const card: CreditCard = {
      id: String(cards.length + 1),
      userId: newCard.userId,
      cardNumber: newCard.cardNumber,
      cardHolder: newCard.cardHolder,
      expiry: newCard.expiry,
      cardType: newCard.cardType as "Visa" | "Mastercard" | "Rupay",
      balance: 0,
      limit: Number(newCard.limit),
      active: true,
    };
    setCards(prev => [...prev, card]);
    setNewCard({ cardHolder: "", cardNumber: "", expiry: "", cardType: "Visa", limit: "", userId: "2" });
    setShowForm(false);
  };

  const toggleCard = (id: string) => {
    setCards(prev => prev.map(c => c.id === id ? { ...c, active: !c.active } : c));
  };

  const deleteCard = (id: string) => {
    setCards(prev => prev.filter(c => c.id !== id));
  };

  const getUserName = (userId: string) => USERS.find(u => u.id === userId)?.name || "Unknown";

  const cardTypeColor: Record<string, string> = {
    "Visa": "#1a1f71",
    "Mastercard": "#eb001b",
    "Rupay": "#097969",
  };

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ margin: 0, color: "#1a1a2e" }}>💳 Admin Dashboard</h1>
          <p style={{ color: "#718096", margin: "0.25rem 0 0" }}>Manage credit cards and transactions</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{ padding: "0.6rem 1.2rem", background: "linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600" }}
        >
          + Add Card
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        {[
          { label: "Total Cards", value: cards.length, color: "#0f3460", icon: "💳" },
          { label: "Active Cards", value: cards.filter(c => c.active).length, color: "#48bb78", icon: "✅" },
          { label: "Total Transactions", value: TRANSACTIONS.length, color: "#ed8936", icon: "💰" },
          { label: "Successful", value: TRANSACTIONS.filter(t => t.status === "success").length, color: "#667eea", icon: "🎯" },
        ].map(stat => (
          <div key={stat.label} style={{ background: "white", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", borderLeft: `4px solid ${stat.color}` }}>
            <div style={{ fontSize: "1.5rem" }}>{stat.icon}</div>
            <p style={{ color: "#718096", margin: "0.5rem 0 0.25rem", fontSize: "0.9rem" }}>{stat.label}</p>
            <h2 style={{ margin: 0, color: "#1a1a2e" }}>{stat.value}</h2>
          </div>
        ))}
      </div>

      {/* Add Card Form */}
      {showForm && (
        <div style={{ background: "white", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", marginBottom: "2rem" }}>
          <h3 style={{ marginTop: 0, color: "#1a1a2e" }}>Add New Card</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {[
              { label: "Card Holder", key: "cardHolder", placeholder: "John Smith" },
              { label: "Card Number", key: "cardNumber", placeholder: "4111 1111 1111 1111" },
              { label: "Expiry", key: "expiry", placeholder: "12/27" },
              { label: "Credit Limit (₹)", key: "limit", placeholder: "50000" },
            ].map(field => (
              <div key={field.key}>
                <label style={{ display: "block", marginBottom: "0.4rem", fontWeight: "500", color: "#4a5568" }}>{field.label}</label>
                <input
                  value={newCard[field.key as keyof typeof newCard]}
                  onChange={e => setNewCard(prev => ({ ...prev, [field.key]: e.target.value }))}
                  placeholder={field.placeholder}
                  style={{ width: "100%", padding: "0.6rem", border: "2px solid #e2e8f0", borderRadius: "8px", boxSizing: "border-box" }}
                />
              </div>
            ))}
            <div>
              <label style={{ display: "block", marginBottom: "0.4rem", fontWeight: "500", color: "#4a5568" }}>Card Type</label>
              <select
                value={newCard.cardType}
                onChange={e => setNewCard(prev => ({ ...prev, cardType: e.target.value }))}
                style={{ width: "100%", padding: "0.6rem", border: "2px solid #e2e8f0", borderRadius: "8px", boxSizing: "border-box" }}
              >
                <option value="Visa">Visa</option>
                <option value="Mastercard">Mastercard</option>
                <option value="Rupay">Rupay</option>
              </select>
            </div>
          </div>
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button onClick={handleAdd} style={{ padding: "0.6rem 1.2rem", background: "#48bb78", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600" }}>Save Card</button>
            <button onClick={() => setShowForm(false)} style={{ padding: "0.6rem 1.2rem", background: "#e2e8f0", border: "none", borderRadius: "8px", cursor: "pointer" }}>Cancel</button>
          </div>
        </div>
      )}

      {/* Cards Table */}
      <div style={{ background: "white", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", overflow: "hidden", marginBottom: "2rem" }}>
        <h2 style={{ padding: "1rem 1.5rem", margin: 0, borderBottom: "1px solid #e2e8f0", color: "#1a1a2e" }}>All Cards</h2>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f7fafc" }}>
              {["Card Holder", "Card Number", "Type", "Balance", "Limit", "Status", "Actions"].map(h => (
                <th key={h} style={{ padding: "1rem", textAlign: "left", fontWeight: "600", color: "#4a5568" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cards.map(card => (
              <tr key={card.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: "1rem" }}>
                  <p style={{ fontWeight: "600", margin: 0 }}>{card.cardHolder}</p>
                  <p style={{ fontSize: "0.8rem", color: "#718096", margin: 0 }}>{getUserName(card.userId)}</p>
                </td>
                <td style={{ padding: "1rem", fontFamily: "monospace", color: "#4a5568" }}>{card.cardNumber}</td>
                <td style={{ padding: "1rem" }}>
                  <span style={{ background: cardTypeColor[card.cardType], color: "white", padding: "0.2rem 0.6rem", borderRadius: "999px", fontSize: "0.8rem" }}>{card.cardType}</span>
                </td>
                <td style={{ padding: "1rem", fontWeight: "600", color: "#1a1a2e" }}>₹{card.balance.toLocaleString()}</td>
                <td style={{ padding: "1rem", color: "#4a5568" }}>₹{card.limit.toLocaleString()}</td>
                <td style={{ padding: "1rem" }}>
                  <span style={{ background: card.active ? "#c6f6d5" : "#fed7d7", color: card.active ? "#276749" : "#9b2335", padding: "0.2rem 0.6rem", borderRadius: "999px", fontSize: "0.8rem" }}>
                    {card.active ? "Active" : "Blocked"}
                  </span>
                </td>
                <td style={{ padding: "1rem" }}>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button onClick={() => toggleCard(card.id)} style={{ padding: "0.3rem 0.7rem", background: "#fefcbf", color: "#975a16", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "0.8rem" }}>
                      {card.active ? "Block" : "Unblock"}
                    </button>
                    <button onClick={() => deleteCard(card.id)} style={{ padding: "0.3rem 0.7rem", background: "#fed7d7", color: "#9b2335", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "0.8rem" }}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* All Transactions */}
      <div style={{ background: "white", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", overflow: "hidden" }}>
        <h2 style={{ padding: "1rem 1.5rem", margin: 0, borderBottom: "1px solid #e2e8f0", color: "#1a1a2e" }}>All Transactions</h2>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f7fafc" }}>
              {["Description", "Amount", "Card", "Status", "Date"].map(h => (
                <th key={h} style={{ padding: "1rem", textAlign: "left", fontWeight: "600", color: "#4a5568" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TRANSACTIONS.map(tx => (
              <tr key={tx.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: "1rem", fontWeight: "500" }}>{tx.description}</td>
                <td style={{ padding: "1rem", fontWeight: "700", color: "#1a1a2e" }}>₹{tx.amount.toLocaleString()}</td>
                <td style={{ padding: "1rem", color: "#718096", fontFamily: "monospace", fontSize: "0.85rem" }}>
                  {CARDS.find(c => c.id === tx.cardId)?.cardNumber.slice(-4).padStart(16, "*") || "Unknown"}
                </td>
                <td style={{ padding: "1rem" }}>
                  <span style={{ background: tx.status === "success" ? "#c6f6d5" : tx.status === "failed" ? "#fed7d7" : "#fefcbf", color: tx.status === "success" ? "#276749" : tx.status === "failed" ? "#9b2335" : "#975a16", padding: "0.2rem 0.6rem", borderRadius: "999px", fontSize: "0.8rem" }}>
                    {tx.status}
                  </span>
                </td>
                <td style={{ padding: "1rem", color: "#718096" }}>{tx.date} {tx.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;