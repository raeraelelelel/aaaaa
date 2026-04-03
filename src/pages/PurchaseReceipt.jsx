import React from "react";

export default function PurchaseReceipt({ pet, onConfirm, onCancel }) {
  if (!pet) {
    return (
      <div className="receipt">
        <h2>No Pet Selected</h2>
        <p>Please select a pet to purchase.</p>
        <button className="btn btn-secondary" onClick={onCancel}>Back to Store</button>
      </div>
    );
  }

  const today = new Date().toLocaleDateString();

  return (
    <div className="receipt">
      <h2>Purchase Receipt</h2>
      <p className="receipt-subtitle">Confirm your pet purchase</p>
      
      <div className="receipt-items-container">
        <div className="receipt-pet-item">
          {pet.img && <img src={pet.img} alt={pet.name} className="receipt-pet-image" />}
          <div className="receipt-item">
            <span>Pet Name:</span>
            <strong>{pet.name}</strong>
          </div>
          <div className="receipt-item">
            <span>Purchase Price:</span>
            <strong>₱{pet.price?.toLocaleString() ?? "0"}</strong>
          </div>
          <div className="receipt-item">
            <span>Purchase Date:</span>
            <strong>{today}</strong>
          </div>
        </div>
      </div>

      <div className="receipt-note">
        <p>This pet will be added to your collection and available for borrowing.</p>
      </div>
      
      <div className="receipt-actions">
        <button className="btn btn-primary" onClick={onConfirm}>Confirm Purchase</button>
        <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}
