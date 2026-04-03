import React from "react";
import { pets } from "../data/pets.js";

export default function Store({ onBorrow, borrowedPets }) {
  return (
    <div className="store-section">
      <h2 className="section-title">Pet Store</h2>
      <div className="grid">
        {pets.map((pet) => {
          const isBorrowed = borrowedPets.includes(pet.id);
          return (
            <div
              key={pet.id}
              className={`card ${isBorrowed ? "borrowed" : ""}`}
            >
              {isBorrowed && <div className="borrowed-badge">BORROWED</div>}
              <img src={pet.img} alt={pet.name} />
              <h3>{pet.name}</h3>
              <p className="price">₱{pet.price.toLocaleString()}</p>
              <button 
                className="btn" 
                onClick={() => onBorrow(pet.id)}
                disabled={isBorrowed}
              >
                {isBorrowed ? "Already Borrowed" : "Borrow Pet"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}