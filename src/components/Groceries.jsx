import React from "react";
import { useCart } from "../CartContext";
import { useNavigate } from "react-router-dom";
import "../App.css";

const groceryItems = [
  {
    name: "Organic Basmati Rice",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
    price: "₹149",
    desc: "Premium long-grain organic rice.",
  },
  {
    name: "Fresh Tomatoes (1kg)",
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    price: "₹49",
    desc: "Farm-fresh juicy tomatoes.",
  },
  {
    name: "Brown Bread",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80",
    price: "₹40",
    desc: "Healthy whole wheat brown bread.",
  },
  {
    name: "Almonds (250g)",
    img: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80",
    price: "₹199",
    desc: "Crunchy and nutritious almonds.",
  },
  {
    name: "Olive Oil (1L)",
    img: "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=400&q=80",
    price: "₹399",
    desc: "Pure extra virgin olive oil.",
  },
  {
    name: "Milk (500ml)",
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
    price: "₹30",
    desc: "Fresh and pure cow milk.",
  },
  {
    name: "Eggs (12 pack)",
    img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    price: "₹75",
    desc: "Farm-fresh eggs, pack of 12.",
  },
  {
    name: "Potatoes (1kg)",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    price: "₹35",
    desc: "Fresh potatoes for daily cooking.",
  },
  {
    name: "Green Tea (20 bags)",
    img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
    price: "₹120",
    desc: "Healthy green tea bags.",
  },
  {
    name: "Peanut Butter (340g)",
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
    price: "₹180",
    desc: "Creamy peanut butter for breakfast.",
  },
];

const getRandomRating = (idx) => 4 + (idx % 2 ? 0.5 : 0);

const Groceries = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleBuyNow = (item) => {
    navigate("/payments", { state: { buyNowItem: item } });
  };

  return (
    <div className="container py-5">
      <h2 className="section-heading text-center mb-4">Groceries</h2>
      <div className="row g-4 justify-content-center">
        {groceryItems.map((item, idx) => {
          const rating = getRandomRating(idx);
          return (
            <div className="col-md-3 col-sm-6" key={idx}>
              <div className="category-card card h-100 shadow-sm border-0">
                <img src={item.img} className="card-img-top" alt={item.name} />
                <div className="card-body d-flex flex-column align-items-center">
                  <h5 className="card-title">{item.name}</h5>
                  <p className="card-text text-center">{item.desc}</p>
                  <div
                    className="mb-2"
                    style={{ color: "#ffc107", fontSize: "1.1em" }}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i}>
                        {i < Math.floor(rating) ? "★" : i < rating ? "☆" : "☆"}
                      </span>
                    ))}
                    <span
                      className="ms-1 text-secondary"
                      style={{ fontSize: "0.95em" }}
                    >
                      ({rating})
                    </span>
                  </div>
                  <div
                    className="fw-bold mb-2"
                    style={{ color: "#6f42c1", fontSize: "1.1em" }}
                  >
                    {item.price}
                  </div>
                  <div className="mt-auto w-100 d-flex gap-2">
                    <button
                      className="btn btn-cart btn-sm w-50 py-1"
                      style={{ fontSize: "0.95em" }}
                      onClick={() => {
                        addToCart(item);
                        window.alert("Added to the Cart");
                      }}
                    >
                      Add to Cart
                    </button>
                    <button
                      className="btn btn-primary btn-sm w-50 py-1"
                      style={{ fontSize: "0.95em" }}
                      onClick={() => handleBuyNow(item)}
                    >
                      Buy
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Groceries;
