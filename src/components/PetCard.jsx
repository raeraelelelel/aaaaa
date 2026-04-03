export default function PetCard({ pet, onAdopt }) {
  return (
    <div className="card">
      <img src={pet.img} alt={pet.name} />
      <h3>{pet.name}</h3>

      <p style={{ color: "var(--accent)", fontWeight: "bold" }}>
        ₱{pet.price.toLocaleString()}
      </p>

      <button className="btn" onClick={() => onAdopt(pet)}>
        ADOPT ME
      </button>
    </div>
  );
}