import React from "react";

export default function Header({ navigate, borrowedPetsCount = 0 }) {
  return (
    <header className="header">
      <div className="logo" onClick={() => navigate("home")} style={{ cursor: "pointer", fontWeight: "bold" }}>
        PAWS.
      </div>
      <nav className="nav">
        <button onClick={() => navigate("home")}>Home</button>
        <button onClick={() => navigate("store")}>Store</button>
        <button onClick={() => navigate("philosophy")}>Philosophy</button>
        <button onClick={() => navigate("accounts")}>Accounts</button>
        <button onClick={() => navigate("mypets")}>My Pets</button>
        {borrowedPetsCount > 0 && (
          <div className="borrow-status-badge">
            🐾 {borrowedPetsCount} Pet{borrowedPetsCount > 1 ? "s" : ""}
          </div>
        )}
      </nav>
    </header>
  );
}