import React, { useState } from "react";
import DetailCard from "./components/DetailCard";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";
import "./fonts.css";

function App() {
  // Product data for trending sales
  const products = [
    {
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80",
      title: "Luxury Lipstick Set",
      description: "Top-selling matte lipsticks in trending shades.",
      price: 799,
    },
    {
      image:
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
      title: "Summer Dress",
      description: "Breezy floral dress, perfect for the season.",
      price: 1299,
    },
    {
      image:
        "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80",
      title: "Organic Fruits Pack",
      description: "Fresh, handpicked organic fruits for your health.",
      price: 499,
    },
    {
      image:
        "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=400&q=80",
      title: "Rose Bouquet",
      description: "Elegant red roses, a timeless gift for any occasion.",
      price: 699,
    },
  ];

  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleCardClick = (product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <>
      <Navbar />
      <header className="bg-light py-5 mb-4 border-bottom w-100">
        <div className="container-fluid text-center">
          <h1 className="display-4 fw-bold">Welcome to Bazaar</h1>
          <p className="lead">
            Your one-stop shop for Makeup Kits, Fashion, Groceries, and Flowers!
          </p>
        </div>
      </header>
      <main className="container-fluid px-4">
        <h2 className="section-heading text-center mb-4">
          Explore by Category
        </h2>
        <div className="row g-4 justify-content-center mb-5">
          {/* ...existing category cards... */}
          <div className="col-md-3">
            <div className="category-card card h-100 shadow-sm border-0">
              <img
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80"
                className="card-img-top"
                alt="Makeup Kits"
              />
              <div className="card-body d-flex flex-column align-items-center">
                <h5 className="card-title">Makeup Kits</h5>
                <p className="card-text text-center">
                  Explore the latest in beauty and makeup essentials.
                </p>
                <div className="mt-auto w-100">
                  <button className="btn btn-explore w-100 py-2">
                    Explore <span className="arrow">&#8594;</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="category-card card h-100 shadow-sm border-0">
              <img className="card-img-top" alt="Fashion" />
              <div className="card-body d-flex flex-column align-items-center">
                <h5 className="card-title">Fashion</h5>
                <p className="card-text text-center">
                  Trendy clothing and accessories for every occasion.
                </p>
                <div className="mt-auto w-100">
                  <button className="btn btn-explore w-100 py-2">
                    Explore <span className="arrow">&#8594;</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="category-card card h-100 shadow-sm border-0">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80"
                className="card-img-top"
                alt="Groceries"
              />
              <div className="card-body d-flex flex-column align-items-center">
                <h5 className="card-title">Groceries</h5>
                <p className="card-text text-center">
                  Fresh groceries and organic products delivered to you.
                </p>
                <div className="mt-auto w-100">
                  <button className="btn btn-explore w-100 py-2">
                    Explore <span className="arrow">&#8594;</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="category-card card h-100 shadow-sm border-0">
              <img
                src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80"
                className="card-img-top"
                alt="Flowers"
              />
              <div className="card-body d-flex flex-column align-items-center">
                <h5 className="card-title">Flowers</h5>
                <p className="card-text text-center">
                  Beautiful bouquets and fresh flowers for every event.
                </p>
                <div className="mt-auto w-100">
                  <button className="btn btn-explore w-100 py-2">
                    Explore <span className="arrow">&#8594;</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <section className="mb-5">
          <h2 className="section-heading text-center mb-4">Trending Sales</h2>
          <div className="row g-4 justify-content-center">
            {products.map((product, idx) => (
              <div className="col-md-3" key={idx}>
                <div
                  onClick={() => handleCardClick(product)}
                  style={{ cursor: "pointer" }}
                >
                  <DetailCard
                    image={product.image}
                    title={product.title}
                    description={product.description}
                    price={product.price}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
        {/* Modal for DetailCard */}
        {selectedProduct && (
          <div
            className="modal-overlay"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 9999,
            }}
            onClick={handleCloseModal}
          >
            <div
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: 24,
                minWidth: 320,
                position: "relative",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                style={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  background: "none",
                  border: "none",
                  fontSize: 24,
                  cursor: "pointer",
                }}
                onClick={handleCloseModal}
              >
                &times;
              </button>
              <DetailCard
                image={selectedProduct.image}
                title={selectedProduct.title}
                description={selectedProduct.description}
                price={selectedProduct.price}
              />
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

export default App;
