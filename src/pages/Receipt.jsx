import React from "react";

export default function Receipt({ cart = [], onPrint, onBack, onConfirm }) {
  if (!cart || cart.length === 0) {
    return (
      <div className="receipt">
        <h2>No receipt available</h2>
        <p>Please adopt a pet first.</p>
        <button className="btn" onClick={onBack}>Back to Store</button>
      </div>
    );
  }

  const totalPrice = cart.reduce((sum, pet) => sum + pet.price, 0);

  return (
    <div className="receipt">
      <h2>Thank You!</h2>
      <p>You just gained {cart.length} new best friend{cart.length > 1 ? "s" : ""}.</p>
      
      <div className="receipt-items-container">
        {cart.map((pet) => (
          <div key={pet.id} className="receipt-pet-item">
            {pet.img && <img src={pet.img} alt={pet.name} className="receipt-pet-image" />}
            <div className="receipt-item">
              <span>Best Friend:</span>
              <strong>{pet.name}</strong>
            </div>
            <div className="receipt-item">
              <span>Adoption Fee:</span>
              <strong>₱{pet.price?.toLocaleString() ?? "0"}</strong>
            </div>
          </div>
        ))}
      </div>

      {cart.length > 1 && (
        <div className="receipt-item receipt-total">
          <span>Total:</span>
          <strong>₱{totalPrice.toLocaleString()}</strong>
        </div>
      )}
      
      <button className="btn" onClick={onPrint}>Print Receipt</button>
      <button className="btn" onClick={onConfirm}>Confirm & Add to My Pets</button>
      <button className="btn" onClick={onBack}>Cancel</button>
    </div>
  );
}
