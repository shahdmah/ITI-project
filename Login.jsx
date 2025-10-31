import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RegisterStars from "./RegisterStars"; 
import "./login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasError, setHasError] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    let newErrors = {};

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = "Enter a valid email";
    }
    if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      setHasError(true);
      setTimeout(() => setHasError(false), 600);
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem("isLoggedIn", true);
      localStorage.setItem("username", user.name);

      setIsFlipped(true); 
      setTimeout(() => navigate("/home"), 900);
    } else {
      setErrors({ general: "Invalid email or password" });
      setHasError(true);
      setTimeout(() => setHasError(false), 600);
    }
  };

  return (
    <div className="login-container">
      <RegisterStars />

      <div className={`card-wrapper ${isFlipped ? "flipped" : ""}`}>
        <div className={`login-card ${hasError ? "shake" : ""}`}>
          <h2>Login</h2>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={errors.email ? "input-error" : ""}
                required
              />
              {errors.email && <p className="error-text">{errors.email}</p>}
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={errors.password ? "input-error" : ""}
                required
              />
              {errors.password && (
                <p className="error-text">{errors.password}</p>
              )}
            </div>

            {errors.general && (
              <p className="error-text">{errors.general}</p>
            )}

            <button type="submit" className="btn-login">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

