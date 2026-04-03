import React from "react";
import { pets } from "../data/pets.js";

export default function MyPets({ borrowedPets = [], onRefund, borrowHistory = [] }) {
  // Get full pet details for borrowed pets
  const borrowedPetDetails = borrowedPets.map(petId => 
    pets.find(pet => pet.id === petId)
  ).filter(pet => pet !== undefined);

  // Get unique borrowed pets from history
  const historyPets = borrowHistory.map(petId => 
    pets.find(pet => pet.id === petId)
  ).filter((pet, index, self) => pet !== undefined && self.findIndex(p => p.id === pet.id) === index);

  return (
    <div className="accounts-section">
      <h2>My Pets</h2>
      
      {borrowedPets.length > 0 && (
        <>
          <div className="deposit-summary">
            <p>You're borrowing <strong>{borrowedPets.length}</strong> pet{borrowedPets.length > 1 ? "s" : ""}</p>
          </div>

          <h3>Currently Borrowing</h3>
          <div className="borrowed-pets-grid">
            {borrowedPetDetails.map((pet) => (
              <div key={pet.id} className="borrowed-pet-card">
                <img src={pet.img} alt={pet.name} className="borrowed-pet-image" />
                <div className="borrowed-pet-info">
                  <h4>{pet.name}</h4>
                  <p className="borrowed-pet-price">₱{pet.price.toLocaleString()}</p>
                  <p className="borrow-status">Status: <span className="status-badge-active">Borrowed</span></p>
                </div>
                <button 
                  className="return-btn" 
                  onClick={() => onRefund(pet.id)}
                  title="Return this pet to the store"
                >
                  Return Pet
                </button>
              </div>
            ))}
          </div>
        </>
      )}



      {historyPets.length > 0 && (
        <div className="borrow-history">
          <h3>Borrow History</h3>
          <p className="history-count">You've borrowed {historyPets.length} unique pet{historyPets.length > 1 ? "s" : ""} in total</p>
          <div className="history-pets">
            {historyPets.map((pet) => (
              <div key={pet.id} className="history-pet-card">
                <img src={pet.img} alt={pet.name} />
                <h5>{pet.name}</h5>
                <p>₱{pet.price.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
