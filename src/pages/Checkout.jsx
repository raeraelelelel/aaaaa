import React from "react";

export default function Checkout({ cart = [], onRemove, onCheckout, onBack }) {
  if (!cart || cart.length === 0) {
    return (
      <div className="checkout">
        <h2>Your Checkout Cart</h2>
        <p className="empty-cart">Your cart is empty. Visit the store to adopt a pet!</p>
        <button className="btn" onClick={onBack}>Back to Home</button>
      </div>
    );
  }

  const totalPrice = cart.reduce((sum, pet) => sum + pet.price, 0);

  return (
    <div className="checkout">
      <h2>Your Checkout Cart</h2>
      <p className="cart-summary">You have {cart.length} pet{cart.length > 1 ? "s" : ""} ready for adoption</p>
      
      <div className="checkout-items">
        {cart.map((pet) => (
          <div key={pet.id} className="checkout-item">
            {pet.img && <img src={pet.img} alt={pet.name} className="checkout-item-image" />}
            <div className="checkout-item-details">
              <h3>{pet.name}</h3>
              <p className="item-price">₱{pet.price?.toLocaleString() ?? "0"}</p>
              <button className="remove-btn" onClick={() => onRemove(pet.id)}>Cancel Adoption</button>
            </div>
          </div>
        ))}
      </div>

      <div className="checkout-total">
        <span>Total Adoption Fee:</span>
        <strong>₱{totalPrice.toLocaleString()}</strong>
      </div>

      <div className="checkout-actions">
        <button className="btn btn-primary" onClick={onCheckout}>Complete Adoption</button>
        <button className="btn btn-secondary" onClick={onBack}>Continue Shopping</button>
      </div>
    </div>
  );
}
