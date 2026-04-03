import React, { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ChatBox from "./components/ChatBox.jsx";
import Home from "./pages/Home.jsx";
import Store from "./pages/Store.jsx";
import Philosophy from "./pages/Philosophy.jsx";
import Accounts from "./pages/Accounts.jsx";
import MyPets from "./pages/MyPets.jsx";
import Receipt from "./pages/Receipt.jsx";
import { pets } from "./data/pets.js";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");
  const [borrowedPets, setBorrowedPets] = useState([]);
  const [borrowHistory, setBorrowHistory] = useState([]);
  const [receiptCart, setReceiptCart] = useState([]);

  const navigate = (p) => setPage(p);

  const handleBorrow = (petId) => {
    if (!borrowedPets.includes(petId)) {
      const pet = pets.find(p => p.id === petId);
      setReceiptCart([pet]);
      setPage("receipt");
    }
  };

  const handleConfirmReceipt = () => {
    const petIds = receiptCart.map(pet => pet.id);
    setBorrowedPets([...borrowedPets, ...petIds]);
    setBorrowHistory([...borrowHistory, ...petIds]);
    setReceiptCart([]);
    setPage("mypets");
  };

  const handleBackFromReceipt = () => {
    setReceiptCart([]);
    setPage("store");
  };
  
  const handleRefund = (petId) => {
    setBorrowedPets(borrowedPets.filter(id => id !== petId));
  };

  return (
    <div className="app">
      {page !== "darkmode" && <Header navigate={navigate} borrowedPetsCount={borrowedPets.length} />}
      <main className="main">
        <div className="container">
          {page === "home" && <Home navigate={navigate} />}
          {page === "store" && <Store onBorrow={handleBorrow} borrowedPets={borrowedPets} />}
          {page === "philosophy" && <Philosophy />}
          {page === "accounts" && <Accounts />}
          {page === "mypets" && <MyPets borrowedPets={borrowedPets} onRefund={handleRefund} borrowHistory={borrowHistory} />}
          {page === "receipt" && <Receipt cart={receiptCart} onPrint={() => window.print()} onBack={handleBackFromReceipt} onConfirm={handleConfirmReceipt} />}
          {page === "darkmode" && (
            <div className="dark-mode-screen">
              <button className="btn" onClick={() => setPage("home")}>nr fbfpj, ozxy ynwji tk rd qnkj</button>
            </div>
          )}
        </div>
      </main>
      {page !== "darkmode" && <Footer />}
      <ChatBox navigate={navigate} />
    </div>
  );
}