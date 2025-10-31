import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import CartPage from "./pages/CartPage";
import OrderShipped from "./pages/OrderShipped";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTopButton from "./components/ScrollToTopButton";
import Contact from "./pages/Contact";
import Logout from "./pages/Logout";
import RegisterStars from "./pages/RegisterStars";
import PaymentPage from "./pages/PaymentPage.jsx";
import OtpVerification from "./pages/OtpVerification.jsx";


export default function App() {
  const location = useLocation();
  const hideLayout = ["/login", "/register", "/otp-verification"].includes(location.pathname);

  return (
    <div className="app-container">
      {!hideLayout && <Navbar />}


      <div className="content">
        <Routes>
          <Route
            path="/"
            element={
              localStorage.getItem("isLoggedIn") ? (
                <Navigate to="/home" />
              ) : (
                <Navigate to="/register" />
              )
            }
          />


          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/otp-verification" element={<OtpVerification />} />

          <Route path="/home" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/order-shipped" element={<OrderShipped />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/RegisterStars" element={<RegisterStars />} />
          <Route path="/PaymentPage" element={<PaymentPage />} />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>

      <ScrollToTopButton />

      {!hideLayout && <Footer />}
    </div>
  );
}
