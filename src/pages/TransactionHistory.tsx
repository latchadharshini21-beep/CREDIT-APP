import { useState } from "react";
import { TRANSACTIONS, CARDS } from "@/lib/models";
import { useAuth } from "@/contexts/AuthContext";

const TransactionHistory = () => {
  const { user, isAdmin } = useAuth();
  const [filter, setFilter] = useState("all");

  const myTransactions = isAdmin
    ? TRANSACTIONS
    : TRANSACTIONS.filter(t => t.userId === user?.id);

  const filtered = filter === "all"
    ? myTransactions
    : myTransactions.filter(t => t.status === filter);

  const totalSuccess = myTransactions.filter(t => t.status === "success").reduce((sum, t) => sum + t.amount, 0);
  const totalFailed = myTransactions.filter(t => t.status === "failed").reduce((sum, t) => sum + t.amount, 0);
  const totalPending = myTransactions.filter(t => t.status === "pending").reduce((sum, t) => sum + t.amount, 0);

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ margin: 0, color: "#1a1a2e" }}>📊 Transaction History</h1>
        <p style={{ color: "#718096", margin: "0.25rem 0 0" }}>
          {isAdmin ? "All transactions" : "Your transaction history"}
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        {[
          { label: "Total Transactions", value: myTransactions.length, color: "#0f3460", icon: "💳" },
          { label: "Success Amount", value: `₹${totalSuccess.toLocaleString()}`, color: "#48bb78", icon: "✅" },
          { label: "Failed Amount", value: `₹${totalFailed.toLocaleString()}`, color: "#fc8181", icon: "❌" },
          { label: "Pending Amount", value: `₹${totalPending.toLocaleString()}`, color: "#ed8936", icon: "⏳" },
        ].map(stat => (
          <div key={stat.label} style={{ background: "white", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", borderLeft: `4px solid ${stat.color}` }}>
            <div style={{ fontSize: "1.5rem" }}>{stat.icon}</div>
            <p style={{ color: "#718096", margin: "0.5rem 0 0.25rem", fontSize: "0.9rem" }}>{stat.label}</p>
            <h2 style={{ margin: 0, color: "#1a1a2e" }}>{stat.value}</h2>
          </div>
        ))}
      </div>

      {/* Filter Buttons */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
        {["all", "success", "failed", "pending"].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "0.4rem 1rem",
              borderRadius: "999px",
              border: "none",
              cursor: "pointer",
              fontWeight: "500",
              background: filter === f ? "linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)" : "#e2e8f0",
              color: filter === f ? "white" : "#4a5568",
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Transactions Table */}
      <div style={{ background: "white", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f7fafc" }}>
              {["Description", "Amount", "Card", "Status", "Date & Time"].map(h => (
                <th key={h} style={{ padding: "1rem", textAlign: "left", fontWeight: "600", color: "#4a5568" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(tx => (
              <tr key={tx.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: "1rem", fontWeight: "500", color: "#1a1a2e" }}>{tx.description}</td>
                <td style={{ padding: "1rem", fontWeight: "700", color: "#1a1a2e" }}>₹{tx.amount.toLocaleString()}</td>
                <td style={{ padding: "1rem", fontFamily: "monospace", color: "#718096", fontSize: "0.85rem" }}>
                  **** **** **** {CARDS.find(c => c.id === tx.cardId)?.cardNumber.slice(-4) || "????"}
                </td>
                <td style={{ padding: "1rem" }}>
                  <span style={{
                    background: tx.status === "success" ? "#c6f6d5" : tx.status === "failed" ? "#fed7d7" : "#fefcbf",
                    color: tx.status === "success" ? "#276749" : tx.status === "failed" ? "#9b2335" : "#975a16",
                    padding: "0.2rem 0.6rem",
                    borderRadius: "999px",
                    fontSize: "0.8rem",
                    fontWeight: "600"
                  }}>
                    {tx.status}
                  </span>
                </td>
                <td style={{ padding: "1rem", color: "#718096" }}>{tx.date} {tx.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "3rem", color: "#718096" }}>
            <div style={{ fontSize: "3rem" }}>📭</div>
            <p>No transactions found!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;