import React from "react";
import { useCart } from "../CartContext";
import { useNavigate } from "react-router-dom";

const getRandomRating = (idx) => 4 + (idx % 2 ? 0.5 : 0);

const Cart = () => {
  const { cartItems, setCartItems, selectedForPayment, setSelectedForPayment } =
    useCart();
  const navigate = useNavigate();
  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.price.toString().replace(/[^\d]/g, "")),
    0
  );

  const handleDelete = (idx) => {
    setCartItems((prev) => prev.filter((_, i) => i !== idx));
  };

  // Toggle selection for payment
  const handleSelectForPayment = (idx) => {
    setSelectedForPayment((prev) => {
      if (prev.includes(idx)) {
        // Remove if already selected
        return prev.filter((i) => i !== idx);
      } else {
        // Add to selection
        return [...prev, idx];
      }
    });
  };

  const handleProceedToPayment = () => {
    navigate("/payments");
  };

  return (
    <div className="container py-5">
      <h2 className="section-heading text-center mb-4">Your Cart</h2>
      {cartItems.length === 0 ? (
        <div className="alert alert-info text-center">Your cart is empty.</div>
      ) : (
        <>
          <div className="row g-4 mb-4 justify-content-center">
            {cartItems.map((item, idx) => {
              // Use a deterministic rating for demo (or you can store rating in item)
              const rating = getRandomRating(idx);
              return (
                <div className="col-lg-3 col-md-4 col-sm-6" key={idx}>
                  <div
                    className="category-card card h-100 shadow-sm border-0 position-relative d-flex flex-column justify-content-between"
                    style={{
                      minHeight: 340,
                      maxWidth: 320,
                      margin: "0 auto",
                    }}
                  >
                    {item.img && (
                      <img
                        src={item.img}
                        className="card-img-top"
                        alt={item.name}
                        style={{
                          height: "160px",
                          objectFit: "cover",
                          borderRadius: "1.2rem 1.2rem 0 0",
                        }}
                      />
                    )}
                    <button
                      className="btn btn-danger btn-sm position-absolute top-0 end-0 m-2"
                      style={{
                        borderRadius: "50%",
                        width: 32,
                        height: 32,
                        padding: 0,
                      }}
                      title="Remove"
                      onClick={() => handleDelete(idx)}
                    >
                      &times;
                    </button>
                    <button
                      className={`btn btn-${
                        selectedForPayment.includes(idx) ? "warning" : "success"
                      } btn-sm position-absolute top-0 start-0 m-2`}
                      style={{
                        borderRadius: "50%",
                        width: 32,
                        height: 32,
                        padding: 0,
                        fontSize: 20,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                      title={
                        selectedForPayment.includes(idx)
                          ? "Deselect for Payment"
                          : "Select for Payment"
                      }
                      onClick={() => handleSelectForPayment(idx)}
                    >
                      {selectedForPayment.includes(idx) ? "✓" : "+"}
                    </button>
                    <div
                      className="card-body d-flex flex-column align-items-center p-3"
                      style={{ flex: 1 }}
                    >
                      <h5
                        className="card-title text-center mb-2"
                        style={{ fontSize: "1.1rem" }}
                      >
                        {item.name}
                      </h5>
                      {/* Ratings */}
                      <div
                        className="mb-2"
                        style={{ color: "#ffc107", fontSize: "1.1em" }}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i}>
                            {i < Math.floor(rating)
                              ? "★"
                              : i < rating
                              ? "☆"
                              : "☆"}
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
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="text-end">
            <h4>
              Total: <span className="fw-bold">₹{total}</span>
            </h4>
            <button
              className="btn btn-success mt-2"
              onClick={handleProceedToPayment}
            >
              Proceed to Payment
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
