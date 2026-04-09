import { useState } from "react";
import { CARDS, Transaction } from "@/lib/models";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";

const PaymentPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const preSelectedCardId = location.state?.cardId || "";

  const userCards = CARDS.filter(c => c.userId === user?.id && c.active);

  const [selectedCard, setSelectedCard] = useState(preSelectedCardId || userCards[0]?.id || "");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<Transaction | null>(null);

  const handlePayment = async () => {
    if (!selectedCard || !amount || !description) return;
    setProcessing(true);

    await new Promise(res => setTimeout(res, 2000));

    const card = CARDS.find(c => c.id === selectedCard);
    const isSuccess = card && Number(amount) <= (card.limit - card.balance);

    const transaction: Transaction = {
      id: String(Date.now()),
      userId: user?.id || "",
      cardId: selectedCard,
      amount: Number(amount),
      description,
      status: isSuccess ? "success" : "failed",
      date: new Date().toISOString().split("T")[0],
      time: new Date().toLocaleTimeString(),
    };

    setResult(transaction);
    setProcessing(false);
  };

  const cardTypeBg: Record<string, string> = {
    "Visa": "linear-gradient(135deg, #1a1f71 0%, #2d3cab 100%)",
    "Mastercard": "linear-gradient(135deg, #eb001b 0%, #f79e1b 100%)",
    "Rupay": "linear-gradient(135deg, #097969 0%, #2ecc71 100%)",
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <div style={{ marginBottom: "2rem" }}>
        <button
          onClick={() => navigate("/books")}
          style={{ background: "none", border: "none", color: "#667eea", cursor: "pointer", fontSize: "1rem", padding: 0 }}
        >
          ← Back
        </button>
        <h1 style={{ margin: "0.5rem 0 0", color: "#1a1a2e" }}>💳 Make Payment</h1>
      </div>

      {result ? (
        /* Payment Result */
        <div style={{ background: "white", borderRadius: "16px", padding: "2rem", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", textAlign: "center" }}>
          <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>
            {result.status === "success" ? "✅" : "❌"}
          </div>
          <h2 style={{ color: result.status === "success" ? "#276749" : "#9b2335", marginBottom: "0.5rem" }}>
            {result.status === "success" ? "Payment Successful!" : "Payment Failed!"}
          </h2>
          <p style={{ color: "#718096", marginBottom: "1.5rem" }}>
            {result.status === "success" ? "Your payment was processed successfully." : "Insufficient credit limit."}
          </p>
          <div style={{ background: "#f7fafc", borderRadius: "12px", padding: "1rem", marginBottom: "1.5rem", textAlign: "left" }}>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid #e2e8f0" }}>
              <span style={{ color: "#718096" }}>Amount</span>
              <span style={{ fontWeight: "700" }}>₹{result.amount.toLocaleString()}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid #e2e8f0" }}>
              <span style={{ color: "#718096" }}>Description</span>
              <span style={{ fontWeight: "500" }}>{result.description}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0" }}>
              <span style={{ color: "#718096" }}>Date & Time</span>
              <span style={{ fontWeight: "500" }}>{result.date} {result.time}</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              onClick={() => { setResult(null); setAmount(""); setDescription(""); }}
              style={{ flex: 1, padding: "0.75rem", background: "#e2e8f0", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600" }}
            >
              New Payment
            </button>
            <button
              onClick={() => navigate("/transactions")}
              style={{ flex: 1, padding: "0.75rem", background: "linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600" }}
            >
              View History
            </button>
          </div>
        </div>
      ) : (
        /* Payment Form */
        <div style={{ background: "white", borderRadius: "16px", padding: "2rem", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
          {/* Select Card */}
          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{ display: "block", marginBottom: "0.75rem", fontWeight: "600", color: "#4a5568" }}>Select Card</label>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {userCards.map(card => (
                <div
                  key={card.id}
                  onClick={() => setSelectedCard(card.id)}
                  style={{ border: `2px solid ${selectedCard === card.id ? "#0f3460" : "#e2e8f0"}`, borderRadius: "12px", overflow: "hidden", cursor: "pointer" }}
                >
                  <div style={{ background: cardTypeBg[card.cardType], padding: "1rem", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: "monospace" }}>{card.cardNumber}</span>
                    <span style={{ fontWeight: "700" }}>{card.cardType}</span>
                  </div>
                  <div style={{ padding: "0.75rem 1rem", display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#718096", fontSize: "0.9rem" }}>Available</span>
                    <span style={{ fontWeight: "700", color: "#1a1a2e" }}>₹{(card.limit - card.balance).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Amount */}
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600", color: "#4a5568" }}>Amount (₹)</label>
            <input
              type="number"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="Enter amount"
              style={{ width: "100%", padding: "0.75rem", border: "2px solid #e2e8f0", borderRadius: "8px", fontSize: "1rem", boxSizing: "border-box" }}
            />
          </div>

          {/* Description */}
          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600", color: "#4a5568" }}>Description</label>
            <input
              type="text"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="e.g. Amazon Shopping"
              style={{ width: "100%", padding: "0.75rem", border: "2px solid #e2e8f0", borderRadius: "8px", fontSize: "1rem", boxSizing: "border-box" }}
            />
          </div>

          <button
            onClick={handlePayment}
            disabled={processing || !amount || !description}
            style={{ width: "100%", padding: "0.75rem", background: processing ? "#a0aec0" : "linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)", color: "white", border: "none", borderRadius: "8px", fontSize: "1rem", cursor: processing ? "not-allowed" : "pointer", fontWeight: "600" }}
          >
            {processing ? "⏳ Processing Payment..." : "Pay Now"}
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentPage;