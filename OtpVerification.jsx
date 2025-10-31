import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RegisterStars from "./RegisterStars"; 
import "./otpVerification.css";

export default function OTPVerification() {
  const [otpInput, setOtpInput] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleVerify = (e) => {
    e.preventDefault();
    const savedOTP = localStorage.getItem("otpToken");

    if (otpInput === savedOTP) {
      localStorage.removeItem("otpToken");
      navigate("/login");
    } else {
      setError("Invalid OTP. Please try again.");
      setOtpInput("");
    }
  };

  return (
    <div className="otp-container">
      <RegisterStars /> 
      <div className="otp-card">
        <h2>Enter the 6-digit code sent to your email</h2>
        <form onSubmit={handleVerify}>
          <input
            type="text"
            maxLength="6"
            value={otpInput}
            onChange={(e) => setOtpInput(e.target.value)}
            placeholder="Enter OTP"
            required
          />
          {error && <p className="error-text">{error}</p>}
          <button type="submit" className="btn-verify">Verify</button>
        </form>
      </div>
    </div>
  );
}
