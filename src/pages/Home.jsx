import React, { useState, useEffect } from "react";

const featuredPets = [
  { id: 201, name: "My Dog Is Kinda Homeless", img: "https://img.bgstatic.com/multiLang/web/605120c4719cc92a226e9ac6f3049631.jpg" },
  { id: 202, name: "Solar Flare", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSooCLrDOo_s_fCzewhK3itZnZhsCNDBby5pg&s" },
  { id: 203, name: "Sir Waggington", img: "https://ih1.redbubble.net/image.5039263387.9016/st,small,507x507-pad,600x600,f8f8f8.jpg" },
];

export default function Home({ navigate }) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % featuredPets.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div className="home-section">
      <div className="hero">
        <h1>Meet Your Best Friend</h1>
        <p>Adopt a pet today and change a life forever.</p>
        <button className="btn" onClick={() => navigate("store")}>Start Adopting</button>
      </div>

      <div
        className="carousel"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="slides" style={{ transform: `translateX(-${current * 100}%)` }}>
          {featuredPets.map((pet, index) => (
            <div
              key={pet.id}
              className={`slide ${index === current ? "active" : ""}`}
              style={{ backgroundImage: `url(${pet.img})` }}
            >
              <h3>{pet.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}