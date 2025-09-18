import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import MakeupKits from "./components/MakeupKits";
import Register from "./components/Register";
import Fashions from "./components/Fashions";
import Groceries from "./components/Groceries";
import Flowers from "./components/Flowers";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Payments from "./components/Payments";
import "./App.css";
import "./fonts.css";

function Home() {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  // Trending products data (should match the cards below)
  const trendingProducts = [
    {
      name: "Luxury Lipstick Set",
      img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80",
      price: "₹799",
    },
    {
      name: "Summer Dress",
      img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
      price: "₹1,299",
    },
    {
      name: "Organic Fruits Pack",
      img: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80",
      price: "₹499",
    },
    {
      name: "Rose Bouquet",
      img: "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=400&q=80",
      price: "₹699",
    },
  ];

  const handleAddToCart = (item) => {
    addToCart(item);
    window.alert("Added to the Cart");
  };

  const handleBuyNow = (item) => {
    navigate("/payments", { state: { buyNowItem: item } });
  };

  React.useEffect(() => {
    const carousel = document.getElementById("bazaarHeroCarousel");
    if (carousel && window.bootstrap) {
      const bsCarousel = window.bootstrap.Carousel.getOrCreateInstance(
        carousel,
        {
          interval: 2000,
          ride: "carousel",
          pause: false,
          wrap: true,
        }
      );
      bsCarousel.cycle();
    }
  }, []);

  return (
    <>
      {/* Carousel Hero Section */}
      <div
        id="bazaarHeroCarousel"
        className="carousel slide carousel-fade mb-4"
        data-bs-ride="carousel"
        data-bs-interval="2000"
      >
        <div className="carousel-inner">
          {/* Makeup Kits Slide */}
          <div className="carousel-item active" style={{ minHeight: 340 }}>
            <div
              className="hero-slide-bg"
              style={{
                background: "linear-gradient(120deg, #f8e1f4 60%, #fff 100%)",
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "brightness(0.92)",
              }}
            ></div>
            <div
              className="carousel-caption d-flex flex-column align-items-center justify-content-center"
              style={{ top: "30%", bottom: "unset" }}
            >
              <h1
                className="display-5 fw-bold animate__animated animate__fadeInDown"
                style={{
                  fontFamily: "Poppins, sans-serif",
                  color: "#6f42c1",
                  textShadow: "0 2px 8px #fff8",
                }}
              >
                Makeup Kits
              </h1>
              <p
                className="lead animate__animated animate__fadeInUp"
                style={{ color: "#333", fontWeight: 500 }}
              >
                Explore the latest in beauty and makeup essentials.
              </p>
              <a
                href="/makeup"
                className="btn btn-primary px-4 py-2 rounded-pill mt-2 animate__animated animate__fadeInUp"
              >
                Shop Makeup
              </a>
            </div>
          </div>
          {/* Fashion Slide */}
          <div className="carousel-item" style={{ minHeight: 340 }}>
            <div
              className="hero-slide-bg"
              style={{
                background: "linear-gradient(120deg, #e1e8f8 60%, #fff 100%)",
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "brightness(0.93)",
              }}
            ></div>
            <div
              className="carousel-caption d-flex flex-column align-items-center justify-content-center"
              style={{ top: "30%", bottom: "unset" }}
            >
              <h1
                className="display-5 fw-bold animate__animated animate__fadeInDown"
                style={{
                  fontFamily: "Poppins, sans-serif",
                  color: "#1a237e",
                  textShadow: "0 2px 8px #fff8",
                }}
              >
                Fashion
              </h1>
              <p
                className="lead animate__animated animate__fadeInUp"
                style={{ color: "#333", fontWeight: 500 }}
              >
                Trendy clothing and accessories for every occasion.
              </p>
              <a
                href="/fashion"
                className="btn btn-dark px-4 py-2 rounded-pill mt-2 animate__animated animate__fadeInUp"
              >
                Shop Fashion
              </a>
            </div>
          </div>
          {/* Groceries Slide */}
          <div className="carousel-item" style={{ minHeight: 340 }}>
            <div
              className="hero-slide-bg"
              style={{
                background: "linear-gradient(120deg, #e1f8e6 60%, #fff 100%)",
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "brightness(0.93)",
              }}
            ></div>
            <div
              className="carousel-caption d-flex flex-column align-items-center justify-content-center"
              style={{ top: "30%", bottom: "unset" }}
            >
              <h1
                className="display-5 fw-bold animate__animated animate__fadeInDown"
                style={{
                  fontFamily: "Poppins, sans-serif",
                  color: "#388e3c",
                  textShadow: "0 2px 8px #fff8",
                }}
              >
                Groceries
              </h1>
              <p
                className="lead animate__animated animate__fadeInUp"
                style={{ color: "#333", fontWeight: 500 }}
              >
                Fresh groceries and organic products delivered to you.
              </p>
              <a
                href="/groceries"
                className="btn btn-success px-4 py-2 rounded-pill mt-2 animate__animated animate__fadeInUp"
              >
                Shop Groceries
              </a>
            </div>
          </div>
          {/* Flowers Slide */}
          <div className="carousel-item" style={{ minHeight: 340 }}>
            <div
              className="hero-slide-bg"
              style={{
                background: "linear-gradient(120deg, #f8f3e1 60%, #fff 100%)",
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=900&q=80)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "brightness(0.93)",
              }}
            ></div>
            <div
              className="carousel-caption d-flex flex-column align-items-center justify-content-center"
              style={{ top: "30%", bottom: "unset" }}
            >
              <h1
                className="display-5 fw-bold animate__animated animate__fadeInDown"
                style={{
                  fontFamily: "Poppins, sans-serif",
                  color: "#b71c1c",
                  textShadow: "0 2px 8px #fff8",
                }}
              >
                Flowers
              </h1>
              <p
                className="lead animate__animated animate__fadeInUp"
                style={{ color: "#333", fontWeight: 500 }}
              >
                Beautiful bouquets and fresh flowers for every event.
              </p>
              <a
                href="/flowers"
                className="btn btn-danger px-4 py-2 rounded-pill mt-2 animate__animated animate__fadeInUp"
              >
                Shop Flowers
              </a>
            </div>
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#bazaarHeroCarousel"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#bazaarHeroCarousel"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
      <main className="container-fluid px-4">
        <h2 className="section-heading text-center mb-4">
          Explore by Category
        </h2>
        <div className="row g-4 justify-content-center mb-5">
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
                  <a href="/makeup" className="btn btn-explore w-100 py-2">
                    Explore <span className="arrow">&#8594;</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="category-card card h-100 shadow-sm border-0">
              <img
                src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80"
                className="card-img-top"
                alt="Fashion"
              />
              <div className="card-body d-flex flex-column align-items-center">
                <h5 className="card-title">Fashion</h5>
                <p className="card-text text-center">
                  Trendy clothing and accessories for every occasion.
                </p>
                <div className="mt-auto w-100">
                  <a href="/fashion" className="btn btn-explore w-100 py-2">
                    Explore <span className="arrow">&#8594;</span>
                  </a>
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
                  <a href="/groceries" className="btn btn-explore w-100 py-2">
                    Explore <span className="arrow">&#8594;</span>
                  </a>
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
                  <a href="/flowers" className="btn btn-explore w-100 py-2">
                    Explore <span className="arrow">&#8594;</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <section className="mb-5">
          <h2 className="section-heading text-center mb-4">Trending Sales</h2>
          <div className="row g-4 justify-content-center">
            {trendingProducts.map((item, idx) => (
              <div className="col-md-3" key={idx}>
                <div className="category-card card h-100 shadow-sm border-0">
                  <img
                    src={item.img}
                    className="card-img-top"
                    alt={item.name}
                  />
                  <div className="card-body d-flex flex-column align-items-center">
                    <h5 className="card-title">{item.name}</h5>
                    {/* Ratings and description can be added here if needed */}
                    <div
                      className="fw-bold mb-2"
                      style={{ color: "#6f42c1", fontSize: "1.1em" }}
                    >
                      {item.price}
                    </div>
                    <div className="mt-auto d-flex gap-2 w-100 justify-content-center">
                      <button
                        className="btn btn-primary"
                        onClick={() => handleBuyNow(item)}
                      >
                        Buy
                      </button>
                      <button
                        className="btn btn-cart"
                        onClick={() => handleAddToCart(item)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/makeup" element={<MakeupKits />} />
        <Route path="/fashion" element={<Fashions />} />
        <Route path="/groceries" element={<Groceries />} />
        <Route path="/flowers" element={<Flowers />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/payments" element={<Payments />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
