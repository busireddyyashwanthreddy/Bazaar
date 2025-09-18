import React from "react";
import { useCart } from "../CartContext";
import { useNavigate } from "react-router-dom";
import "../App.css";

const makeupItems = [
  {
    name: "Matte Lipstick Set",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80",
    price: "₹799",
    desc: "Long-lasting matte lipsticks in trending shades.",
  },
  {
    name: "Hydrating Face Wash",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    price: "₹299",
    desc: "Gentle cleanser for glowing, healthy skin.",
  },
  {
    name: "Waterproof Mascara",
    img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
    price: "₹499",
    desc: "Smudge-proof mascara for voluminous lashes.",
  },
  {
    name: "Blush Palette",
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    price: "₹599",
    desc: "Multi-shade blush palette for a natural flush.",
  },
  {
    name: "BB Cream",
    img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
    price: "₹399",
    desc: "Lightweight BB cream for even skin tone.",
  },
  {
    name: "Liquid Eyeliner",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
    price: "₹249",
    desc: "Precision tip for perfect winged eyes.",
  },
  {
    name: "Compact Powder",
    img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    price: "₹349",
    desc: "Oil-control compact for a matte finish.",
  },
  {
    name: "Nude Eyeshadow Palette",
    img: "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=400&q=80",
    price: "₹899",
    desc: "Versatile nude shades for every look.",
  },
  {
    name: "Makeup Remover Wipes",
    img: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80",
    price: "₹199",
    desc: "Gentle wipes for easy makeup removal.",
  },
  {
    name: "Highlighter Stick",
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    price: "₹349",
    desc: "Creamy stick for a radiant glow.",
  },
  {
    name: "Lip Balm",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80",
    price: "₹149",
    desc: "Moisturizing balm for soft lips.",
  },
  {
    name: "Setting Spray",
    img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
    price: "₹399",
    desc: "Keeps your makeup fresh all day.",
  },
  {
    name: "Gel Kajal",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
    price: "₹199",
    desc: "Intense black kajal for bold eyes.",
  },
  {
    name: "Makeup Brush Set",
    img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    price: "₹999",
    desc: "Professional brushes for flawless application.",
  },
  {
    name: "Face Serum",
    img: "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=400&q=80",
    price: "₹699",
    desc: "Nourishing serum for radiant skin.",
  },
  {
    name: "Makeup Sponge",
    img: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80",
    price: "₹129",
    desc: "Blends foundation seamlessly.",
  },
  {
    name: "Tinted Moisturizer",
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    price: "₹349",
    desc: "Hydrating tint for a natural look.",
  },
  {
    name: "Brow Pencil",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80",
    price: "₹199",
    desc: "Defines and shapes brows perfectly.",
  },
  {
    name: "Makeup Pouch",
    img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
    price: "₹299",
    desc: "Stylish pouch to carry your essentials.",
  },
  {
    name: "Sheet Mask",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
    price: "₹99",
    desc: "Instant hydration for glowing skin.",
  },
];

// Helper to generate a random rating between 3 and 5 for demo
const getRandomRating = (idx) => 4 + (idx % 2 ? 0.5 : 0);

const MakeupKits = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (item) => {
    addToCart(item);
    window.alert("Added to the Cart");
  };

  const handleBuyNow = (item) => {
    navigate("/payments", { state: { buyNowItem: item } });
  };

  return (
    <div className="container py-5">
      <h2 className="section-heading text-center mb-4">
        Makeup Kits & Essentials
      </h2>
      <div className="row g-4 justify-content-center">
        {makeupItems.map((item, idx) => {
          const rating = getRandomRating(idx);
          return (
            <div className="col-md-3 col-sm-6" key={idx}>
              <div className="category-card card h-100 shadow-sm border-0">
                <img src={item.img} className="card-img-top" alt={item.name} />
                <div className="card-body d-flex flex-column align-items-center">
                  <h5 className="card-title">{item.name}</h5>
                  <p className="card-text text-center">{item.desc}</p>
                  {/* Ratings */}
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
                  {/* Price */}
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
                      onClick={() => handleAddToCart(item)}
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

export default MakeupKits;
