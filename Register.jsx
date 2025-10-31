import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RegisterStars from "./RegisterStars";
import "./register.css";
import emailjs from "emailjs-com";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasError, setHasError] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    let newErrors = {};
    if (!name.match(/^[A-Za-z ]+$/)) newErrors.name = "Name must contain letters only";
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = "Enter a valid email";
    if (!password.match(/^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/))
      newErrors.password = "Password must be 8+ chars with letters, numbers & symbols";
    if (password !== confirmPassword) newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setHasError(true);
      setTimeout(() => setHasError(false), 600);
    }
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.find((u) => u.email === email)) {
    setErrors({ email: "This email is already registered" });
    setHasError(true);
    setTimeout(() => setHasError(false), 600);
    return;
  }

  const newUser = { name, email, password };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  const token = Math.floor(100000 + Math.random() * 900000);
  localStorage.setItem("otpToken", token);

  emailjs.send(
    "service_i061pxh",       
    "template_qk7aqyl",      
    {
      otp: token,
      email: email
    },
    "XkbsPU573hrRebce9"      
  )
  .then(() => {
    console.log("OTP Email sent!");
  })
  .catch((err) => {
    console.error("Failed to send OTP:", err);
  });

  setIsFlipped(true);
  setTimeout(() => navigate("/otp-verification"), 900); 
};

  return (
    <div className="register-container">
      <RegisterStars />

      <div className={`card-wrapper ${isFlipped ? "flipped" : ""}`}>
        <div className={`register-card ${hasError ? "shake" : ""}`}>
          <h2>Create Account</h2>
          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={errors.name ? "input-error" : ""}
                required
              />
              {errors.name && <p className="error-text">{errors.name}</p>}
            </div>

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
              {errors.password && <p className="error-text">{errors.password}</p>}
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={errors.confirmPassword ? "input-error" : ""}
                required
              />
              {errors.confirmPassword && (
                <p className="error-text">{errors.confirmPassword}</p>
              )}
            </div>

            <button type="submit" className="btn-register">
              Register
            </button>
          </form>
        </div>
      </div>
    </div>
);
}

