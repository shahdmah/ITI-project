import React from "react";
import { Link } from "react-router-dom";
import "./OrderShipped.css";

export default function OrderSuccess() {
  return (
    <div className="success-container">
      <div className="success-card">
        <h1>🎉 Order Shipped!</h1>
        <p>Thank you for your purchase 💖</p>
        <Link to="/" className="back-home">
          ⬅ Back to Home
        </Link>
      </div>
    </div>
  );
}
