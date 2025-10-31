import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import products from "../data/products";
import "./productDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const { addToCart } = useCart();

  if (!product) return <h2>Product not found</h2>;
  return (
    <div className="details-container">
      <div className="details-card">
        <img src={product.image} alt={product.name} className="details-img" />
        <div className="details-info">
          <h2>{product.name}</h2>
          <p className="price">${product.price}</p>
          <button
  className="add-btn"
  onClick={() => addToCart(product)}> Add to Cart </button>


        </div>
      </div>
    </div>
  );
}
