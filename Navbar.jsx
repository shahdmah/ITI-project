import { Link } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import "./navbar.css";


export default function MyNavbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");


  useEffect(() => {
    const storedLogin = localStorage.getItem("isLoggedIn");
    const storedUsername = localStorage.getItem("username");

    if (storedLogin === "true" && storedUsername) {
      setIsLoggedIn(true);
      setUsername(storedUsername);
    }
  }, []);


  const { cart } = useCart?.() || { cart: [] };
  const totalItems = Array.isArray(cart)
    ? cart.reduce((sum, item) => sum + (item.quantity || 0), 0)
    : 0;


  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="custom-navbar">
      <Container>
        <Navbar.Brand
          as={Link}
          to="/home"
          className="logo-text d-flex align-items-center"
          style={{ fontWeight: "bold" }}
        >
          
          <img src="./logo4.jpg" alt="MyShop Logo" style={{ height: "50px", marginRight: "10px" }} />          
          MyShop
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            {isLoggedIn && username && (
              <Nav.Link disabled className="welcome-text welcome-first">
                Welcome, {username}
              </Nav.Link>
            )}

            <Nav.Link as={Link} to="/home" className="btn-outline-pink">
              Home
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/cart"
              className="btn-outline-pink cart-link"
            >
              🛒 Cart
              {totalItems > 0 && (
                <span className="cart-badge-custom">{totalItems}</span>
              )}
            </Nav.Link>

            <Nav.Link as={Link} to="/contact" className="btn-outline-pink">
              Contact
            </Nav.Link>

            <Nav.Link as={Link} to="/logout" className="btn-outline-pink">
              Logout
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
