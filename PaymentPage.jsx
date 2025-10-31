import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext"; 
import "./PaymentPage.css";

export default function PaymentPage() {
  const navigate = useNavigate();
  const { cart, setCart } = useCart(); 
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    cardNumber: "",
    expDate: "",
    cvv: "",
    method: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name required";
    if (!/^\d{16}$/.test(formData.cardNumber))
      newErrors.cardNumber = "Card number must be 16 digits";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expDate))
      newErrors.expDate = "Use MM/YY format";
    if (!/^\d{3}$/.test(formData.cvv))
      newErrors.cvv = "CVV must be 3 digits";
    if (!formData.method) newErrors.method = "Select payment method";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const res = await fetch("http://localhost:5000/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, cart }), 
      });

      if (!res.ok) throw new Error("Payment failed");

      setCart([]);

      
      setTimeout(() => {
        
        navigate("/order-shipped");
      }, 1200);
    } catch (err) {
      alert("Payment failed, try again.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="payment-wrapper">
      <div className={`payment-card ${isSubmitting ? "spin" : ""}`}>
        <h2 className="animated-title">Payment Details</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
              />
              {errors.firstName && (
                <p className="error-text">{errors.firstName}</p>
              )}
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />
              {errors.lastName && (
                <p className="error-text">{errors.lastName}</p>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Payment Method</label>
            <select
              name="method"
              value={formData.method}
              onChange={handleChange}
            >
              <option value="">-- Select Method --</option>
              <option value="card">Credit / Debit Card</option>
              <option value="wallet">Digital Wallet</option>
              <option value="bank">Bank Transfer</option>
              <option value="cod">Cash on Delivery</option>
            </select>
            {errors.method && <p className="error-text">{errors.method}</p>}
          </div>

          <div className="form-group">
            <label>Card Number</label>
            <input
              type="text"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleChange}
              maxLength="16"
            />
            {errors.cardNumber && (
              <p className="error-text">{errors.cardNumber}</p>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Expiration Date</label>
              <input
                type="text"
                name="expDate"
                placeholder="MM/YY"
                value={formData.expDate}
                onChange={handleChange}
              />
              {errors.expDate && (
                <p className="error-text">{errors.expDate}</p>
              )}
            </div>
            <div className="form-group">
              <label>CVV</label>
              <input
                type="password"
                name="cvv"
                value={formData.cvv}
                onChange={handleChange}
                maxLength="3"
              />
              {errors.cvv && <p className="error-text">{errors.cvv}</p>}
            </div>
          </div>

          <button
            type="submit"
            className="purchase-btn animated-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Processing..." : "Purchase"}
          </button>
        </form>
      </div>
    </div>
  );
}
