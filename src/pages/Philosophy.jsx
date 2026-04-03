import React from "react";

export default function Philosophy() {
  return (
    <div className="philosophy-section">
      <div className="philosophy-hero">
        <div className="phil-img">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA9KcmA4ajn_zT9IpT8mBBrrIpaSWAYbox-w&s"
            alt="Happy cat"
            style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "8px" }}
          />
        </div>
        <div className="phil-text">
          <h2>Our Philosophy</h2>
          <p>
            We don’t really own pets; we work for them. They don’t need a paycheck, but they have clear
            expectations. They want food on time, lots of attention, and cuddles. Making “working” for them
            the best job ever.
          </p>
        </div>
      </div>
    </div>
  );
}