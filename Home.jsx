import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HeroSlider from "../components/HeroSlider";
import "./home.css";


export default function Home() {
  const allProducts = [
    
    {
      id: 1,
      name: "Red Elegant Dress",
      price: "$50",
      image:
        "https://images.unsplash.com/photo-1508742345712-0656a285ac27?q=80&w=687&auto=format&fit=crop",
      category: "dresses",
    },
    {
      id: 2,
      name: "Blue Summer Dress",
      price: "$65",
      image:
        "https://media.istockphoto.com/id/2184119676/photo/blue-sundress-isolated.jpg?s=2048x2048&w=is&k=20&c=ZdImZ9alMyAVq8JGG8hnqsXxspWG-HIN0OoeUYoydKg=",
      category: "dresses",
    },
    {
      id: 3,
      name: "Black Party Dress",
      price: "$70",
      image:
        "https://media.istockphoto.com/id/185074737/photo/woman-dress.jpg?s=2048x2048&w=is&k=20&c=swO1Y9jYxCKgzK5wolKZvL_lFJ0dJU-KRtXlDUtnYto=",
      category: "dresses",
    },

    
    {
      id: 4,
      name: "Lipstick Matte",
      price: "$20",
      image:
        "https://plus.unsplash.com/premium_photo-1661772819014-1fe81103e12b?q=80&w=692&auto=format&fit=crop",
      category: "makeup",
    },
    {
      id: 5,
      name: "Makeup Foundation",
      price: "$35",
      image:
        "https://media.istockphoto.com/id/2205859845/photo/beauty-and-fashion.jpg?s=2048x2048&w=is&k=20&c=XhGisYyUTjKbgi0X4lnyLczIJVCiIJz3mhjeIfMm468=",
      category: "makeup",
    },
    {
      id: 6,
      name: "Eyeshadow Palette",
      price: "$45",
      image:
        "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=600",
      category: "makeup",
    },

    
    {
      id: 7,
      name: "White Classic Blouse",
      price: "$40",
      image:
        "https://media.istockphoto.com/id/157567830/photo/white-business-blouse.jpg?s=2048x2048&w=is&k=20&c=0-WGMcm666BEiYrKSPMyURA6JzxoA-FprQBA-4mPKHo=",
      category: "blouses",
    },
    {
      id: 8,
      name: "Silk Blue Blouse",
      price: "$55",
      image:
        "https://media.istockphoto.com/id/1484560543/photo/blue-satin-blouse-with-ruffles.jpg?s=2048x2048&w=is&k=20&c=_5aamnvRYzveKdpz4qbsuHrvRc4fyVyzpgCRLwGCp28=",
      category: "blouses",
    },
    {
      id: 9,
      name: "Black Casual Blouse",
      price: "$60",
      image:
        "https://images.unsplash.com/photo-1624444264186-6a745443cf51?q=80&w=686&auto=format&fit=crop",
      category: "blouses",
    },

    
    {
      id: 10,
      name: "Summer Dress Floral",
      price: "$75",
      image:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600",
      category: "dresses",
    },
    {
      id: 11,
      name: "Luxury Lipstick Set",
      price: "$90",
      image:
        "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=687&auto=format&fit=crop",
      category: "makeup",
    },
    {
      id: 12,
      name: "Red Silk Blouse",
      price: "$85",
      image:
        "https://images.unsplash.com/photo-1745460724907-74e2fb93a721?q=80&w=668&auto=format&fit=crop",
      category: "blouses",
    },
  ];

  const [filter, setFilter] = useState("all");
  const products =
    filter === "all"
      ? allProducts
      : allProducts.filter((p) => p.category === filter);

  useEffect(() => {
    const nodes = document.querySelectorAll(".product-card");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          } else {
            entry.target.classList.remove("show");
          }
        });
      },
      { threshold: 0.1 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [filter, products.length]);

  return (
    <div className="home-container">
      <HeroSlider />
      <h1 className="home-title">Our Products</h1>

      <div className="filter-buttons">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "dresses" ? "active" : ""}
          onClick={() => setFilter("dresses")}
        >
          Dresses
        </button>
        <button
          className={filter === "makeup" ? "active" : ""}
          onClick={() => setFilter("makeup")}
        >
          Makeup
        </button>
        <button
          className={filter === "blouses" ? "active" : ""}
          onClick={() => setFilter("blouses")}
        >
          Blouses
        </button>
      </div>

      
      <div className="products-grid">
        {products.map((p, idx) => (
          <div
            key={p.id}
            className="product-card"
            style={{ transitionDelay: `${idx * 0.25}s` }}
          >
            <img src={p.image} alt={p.name} />
            <div className="card-body">
              <h3>{p.name}</h3>
              <p className="price">{p.price}</p>
              <Link to={`/product/${p.id}`}>
                <button className="view-btn">View Details</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

