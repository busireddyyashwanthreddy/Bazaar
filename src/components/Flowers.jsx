import React from "react";
import { useCart } from "../CartContext";
import { useNavigate } from "react-router-dom";
import "../App.css";

const flowerItems = [
  {
    name: "Rose Bouquet",
    img: "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=400&q=80",
    price: "₹399",
    desc: "Elegant red roses, a timeless gift for any occasion.",
  },
  {
    name: "Orchid Arrangement",
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    price: "₹599",
    desc: "Exotic orchids beautifully arranged.",
  },
  {
    name: "Sunflower Basket",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    price: "₹299",
    desc: "Bright sunflowers in a charming basket.",
  },
  {
    name: "Mixed Seasonal Flowers",
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
    price: "₹499",
    desc: "A colorful mix of fresh seasonal blooms.",
  },
  {
    name: "Lily Bouquet",
    img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    price: "₹450",
    desc: "Elegant lilies for special occasions.",
  },
  {
    name: "Carnation Bunch",
    img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
    price: "₹350",
    desc: "Fresh carnations in a lovely bunch.",
  },
  {
    name: "Tulip Vase",
    img: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80",
    price: "₹550",
    desc: "Colorful tulips in a glass vase.",
  },
  {
    name: "Gerbera Daisies",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80",
    price: "₹320",
    desc: "Bright gerbera daisies for gifting.",
  },
  {
    name: "Exotic Anthuriums",
    img: "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=400&q=80",
    price: "₹600",
    desc: "Rare and exotic anthurium flowers.",
  },
  {
    name: "Jasmine Garland",
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
    price: "₹250",
    desc: "Fragrant jasmine garland for ceremonies.",
  },
];

const getRandomRating = (idx) => 4 + (idx % 2 ? 0.5 : 0);

const Flowers = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleBuyNow = (item) => {
    navigate("/payments", { state: { buyNowItem: item } });
  };

  return (
    <div className="container py-5">
      <h2 className="section-heading text-center mb-4">Flowers</h2>
      <div className="row g-4 justify-content-center">
        {flowerItems.map((item, idx) => {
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

export default Flowers;
