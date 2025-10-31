import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("storage")); 
  };

  return (
    <div className="card shadow-sm h-100">
      <img
        src={product.image}
        className="card-img-top"
        alt={product.name}
        style={{ height: "200px", objectFit: "cover" }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text text-muted">${product.price}</p>
        <div className="mt-auto d-flex justify-content-between">
          <Link to={`/product/${product.id}`} className="btn btn-outline-primary btn-sm">
            View
          </Link>
          <button onClick={handleAddToCart} className="btn btn-success btn-sm">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
