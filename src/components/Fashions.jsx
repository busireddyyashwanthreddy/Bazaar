import React from "react";
import { useCart } from "../CartContext";
import { useNavigate } from "react-router-dom";
import "../App.css";

const fashionItems = [
  {
    name: "Classic Denim Jacket",
    img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
    price: "₹1,499",
    desc: "Timeless denim jacket for all seasons.",
  },
  {
    name: "Summer Floral Dress",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    price: "₹999",
    desc: "Lightweight dress with vibrant prints.",
  },
  {
    name: "Men's Casual Sneakers",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80",
    price: "₹1,299",
    desc: "Comfortable sneakers for everyday wear.",
  },
  {
    name: "Women's Handbag",
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
    price: "₹1,899",
    desc: "Stylish handbag for all occasions.",
  },
  {
    name: "Unisex Sunglasses",
    img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    price: "₹799",
    desc: "Trendy sunglasses for sunny days.",
  },
  {
    name: "Leather Wallet",
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
    price: "₹499",
    desc: "Premium leather wallet for men.",
  },
  {
    name: "Sports Watch",
    img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    price: "₹2,499",
    desc: "Water-resistant sports watch.",
  },
  {
    name: "Cotton T-Shirt",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    price: "₹399",
    desc: "Soft cotton t-shirt for daily wear.",
  },
  {
    name: "Formal Trousers",
    img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
    price: "₹1,199",
    desc: "Elegant formal trousers for office.",
  },
  {
    name: "Winter Scarf",
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
    price: "₹299",
    desc: "Warm and cozy scarf for winter.",
  },
];

const getRandomRating = (idx) => 4 + (idx % 2 ? 0.5 : 0);

const Fashions = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleBuyNow = (item) => {
    navigate("/payments", { state: { buyNowItem: item } });
  };

  return (
    <div className="container py-5">
      <h2 className="section-heading text-center mb-4">Fashions</h2>
      <div className="row g-4 justify-content-center">
        {fashionItems.map((item, idx) => {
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

export default Fashions;
