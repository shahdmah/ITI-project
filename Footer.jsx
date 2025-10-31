import React from "react";
import "./Footer.css";


export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };


  return (
    <footer className="footer">
      <p>© 2025 Shahd Salama. All Rights Reserved.</p>
      <button className="footer-arrow" onClick={scrollToTop}>
        ↑
      </button>
    </footer>
  );
}
