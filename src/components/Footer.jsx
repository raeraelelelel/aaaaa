import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-logo">PAWS.</p>
      <p>Giving pets a second chance 🐾</p>
      <p>© {new Date().getFullYear()} PAWS. All rights reserved.</p>
    </footer>
  );
}