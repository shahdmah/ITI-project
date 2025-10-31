import { useEffect } from "react";
import { Container, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");
  }, []);

  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ marginTop: "150px" }}>
      <Card style={{ width: "520px", padding: "30px", borderRadius: "16px", textAlign: "center", boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}>
        <h2 style={{ color: "deeppink", marginBottom: "16px" }}>Logged Out</h2>
        <p>You have been logged out successfully.</p>
        <Button onClick={handleLogin} style={{ backgroundColor: "deeppink", border: "none", marginTop: "18px", padding: "12px 20px", borderRadius: "10px" }}>
          Go to Login
        </Button>
      </Card>
    </Container>
  );
}
