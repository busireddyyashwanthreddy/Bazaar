import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const allProducts = [
  // Makeup Kits
  { name: "Matte Lipstick Set", page: "/makeup" },
  { name: "Hydrating Face Wash", page: "/makeup" },
  { name: "Waterproof Mascara", page: "/makeup" },
  { name: "Blush Palette", page: "/makeup" },
  { name: "BB Cream", page: "/makeup" },
  { name: "Liquid Eyeliner", page: "/makeup" },
  { name: "Compact Powder", page: "/makeup" },
  { name: "Nude Eyeshadow Palette", page: "/makeup" },
  { name: "Makeup Remover Wipes", page: "/makeup" },
  { name: "Highlighter Stick", page: "/makeup" },
  { name: "Lip Balm", page: "/makeup" },
  { name: "Setting Spray", page: "/makeup" },
  { name: "Gel Kajal", page: "/makeup" },
  { name: "Makeup Brush Set", page: "/makeup" },
  { name: "Face Serum", page: "/makeup" },
  { name: "Makeup Sponge", page: "/makeup" },
  { name: "Tinted Moisturizer", page: "/makeup" },
  { name: "Brow Pencil", page: "/makeup" },
  { name: "Makeup Pouch", page: "/makeup" },
  { name: "Sheet Mask", page: "/makeup" },
  // Fashions
  { name: "Classic Denim Jacket", page: "/fashion" },
  { name: "Summer Floral Dress", page: "/fashion" },
  { name: "Men's Casual Sneakers", page: "/fashion" },
  { name: "Women's Handbag", page: "/fashion" },
  { name: "Unisex Sunglasses", page: "/fashion" },
  { name: "Sports Watch", page: "/fashion" },
  { name: "Leather Belt", page: "/fashion" },
  { name: "Cotton T-Shirt", page: "/fashion" },
  // Groceries
  { name: "Organic Basmati Rice", page: "/groceries" },
  { name: "Fresh Tomatoes (1kg)", page: "/groceries" },
  { name: "Brown Bread", page: "/groceries" },
  { name: "Almonds (250g)", page: "/groceries" },
  { name: "Cow Milk (1L)", page: "/groceries" },
  { name: "Potato Chips", page: "/groceries" },
  { name: "Green Tea (20 bags)", page: "/groceries" },
  { name: "Honey (250g)", page: "/groceries" },
  // Flowers
  { name: "Rose Bouquet", page: "/flowers" },
  { name: "Orchid Arrangement", page: "/flowers" },
  { name: "Sunflower Bunch", page: "/flowers" },
  { name: "Mixed Seasonal Flowers", page: "/flowers" },
  { name: "Lily Vase", page: "/flowers" },
  { name: "Carnation Basket", page: "/flowers" },
  { name: "Gerbera Daisies", page: "/flowers" },
  { name: "Exotic Tulips", page: "/flowers" },
];

const categoryKeywords = [
  { keyword: "makeup", page: "/makeup" },
  { keyword: "fashion", page: "/fashion" },
  { keyword: "grocery", page: "/groceries" },
  { keyword: "groceries", page: "/groceries" },
  { keyword: "flowers", page: "/flowers" },
  { keyword: "flower", page: "/flowers" },
];

const Navbar = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const query = search.trim().toLowerCase();
    if (!query) return;

    // Check for category match
    const cat = categoryKeywords.find((c) => query.includes(c.keyword));
    if (cat) {
      navigate(cat.page);
      return;
    }

    // Check for product match
    const prod = allProducts.find((p) => p.name.toLowerCase().includes(query));
    if (prod) {
      navigate(prod.page);
      return;
    }

    // If not found, go to home
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm w-100">
      <div className="container-fluid px-4">
        <Link className="navbar-brand fw-bold" to="/">
          Bazaar
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-3 align-items-center flex-lg-row flex-column text-center">
            <li className="nav-item my-2 my-lg-0">
              <NavLink className="nav-link" to="/" end>
                Home
              </NavLink>
            </li>
            <li className="nav-item my-2 my-lg-0">
              <NavLink className="nav-link" to="/makeup">
                Makeup Kits
              </NavLink>
            </li>
            <li className="nav-item my-2 my-lg-0">
              <NavLink className="nav-link" to="/fashion">
                Fashion
              </NavLink>
            </li>
            {/* Search field in the middle */}
            <li className="nav-item mx-2 d-flex align-items-center justify-content-center my-2 my-lg-0">
              <form
                className="d-flex navbar-search-form"
                role="search"
                style={{ minWidth: 180 }}
                onSubmit={handleSearch}
              >
                <input
                  className="form-control form-control-sm rounded-pill px-3 me-2 shadow-none"
                  type="search"
                  placeholder="Search Bazaar..."
                  aria-label="Search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{
                    minWidth: 120,
                    background: "#f5f5fa",
                    border: "1.5px solid #e0e0e0",
                  }}
                />
                <button
                  className="btn btn-search-icon p-0 border-0 bg-transparent"
                  type="submit"
                  style={{ color: "#6f42c1" }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85zm-5.242 1.398a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11z" />
                  </svg>
                </button>
              </form>
            </li>
            <li className="nav-item my-2 my-lg-0">
              <NavLink className="nav-link" to="/groceries">
                Groceries
              </NavLink>
            </li>
            <li className="nav-item my-2 my-lg-0">
              <NavLink className="nav-link" to="/flowers">
                Flowers
              </NavLink>
            </li>
            <li className="nav-item my-2 my-lg-0">
              <NavLink className="nav-link" to="/cart">
                Cart
              </NavLink>
            </li>
          </ul>
          <div className="d-flex align-items-center ms-lg-4 gap-2 navbar-auth-btns flex-lg-row flex-column text-center mt-3 mt-lg-0">
            <NavLink
              className="btn btn-outline-primary px-3 rounded-pill d-flex align-items-center gap-2 my-1 my-lg-0"
              to="/register"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="currentColor"
                className="bi bi-person-plus"
                viewBox="0 0 16 16"
              >
                <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 13s-1 0-1-1 1-4 7-4 7 3 7 4-1 1-1 1H2zm11-6.5a.5.5 0 0 1 .5.5v1h1a.5.5 0 0 1 0 1h-1v1a.5.5 0 0 1-1 0v-1h-1a.5.5 0 0 1 0-1h1v-1a.5.5 0 0 1 .5-.5z" />
              </svg>
              Register
            </NavLink>
            <NavLink
              className="btn btn-primary px-3 rounded-pill ms-2 d-flex align-items-center gap-2 my-1 my-lg-0"
              style={{ fontWeight: 500, letterSpacing: "0.01em" }}
              to="/login"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="currentColor"
                className="bi bi-box-arrow-in-right"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M6 3a.5.5 0 0 1 .5.5v2.5h5.793l-1.147-1.146a.5.5 0 1 1 .708-.708l2 2a.5.5 0 0 1 0 .708l-2 2a.5.5 0 0 1-.708-.708L12.293 9H6.5v2.5a.5.5 0 0 1-1 0v-8A.5.5 0 0 1 6 3z"
                />
                <path
                  fillRule="evenodd"
                  d="M13.5 8a.5.5 0 0 1-.5.5H2.707l1.147 1.146a.5.5 0 0 1-.708.708l-2-2a.5.5 0 0 1 0-.708l2-2a.5.5 0 1 1 .708.708L2.707 7.5H13a.5.5 0 0 1 .5.5z"
                />
              </svg>
              Login
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
