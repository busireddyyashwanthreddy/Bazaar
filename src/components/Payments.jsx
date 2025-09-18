import React, { useState, useEffect } from "react";
import { useCart } from "../CartContext";
import { FaTrashAlt } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import "../App.css";

// Payment method icons (SVG or CDN links)
const ICONS = {
  upi: (
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Unified_Payments_Interface_logo.svg/48px-Unified_Payments_Interface_logo.svg.png"
      alt="UPI"
      style={{ width: 22, height: 22, marginRight: 6, verticalAlign: "middle" }}
    />
  ),
  card: (
    <img
      src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/visa.svg"
      alt="Card"
      style={{ width: 22, height: 22, marginRight: 6, verticalAlign: "middle" }}
    />
  ),
  cod: (
    <img
      src="https://cdn-icons-png.flaticon.com/512/1041/1041916.png"
      alt="Cash"
      style={{ width: 22, height: 22, marginRight: 6, verticalAlign: "middle" }}
    />
  ),
  gpay: (
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/5/5a/Google_Pay_Logo.svg"
      alt="Google Pay"
      style={{ width: 22, height: 22, marginRight: 6, verticalAlign: "middle" }}
    />
  ),
  phonepe: (
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/f/f0/PhonePe_Logo.png"
      alt="PhonePe"
      style={{ width: 22, height: 22, marginRight: 6, verticalAlign: "middle" }}
    />
  ),
  paytm: (
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/5/55/Paytm_logo.png"
      alt="Paytm"
      style={{ width: 22, height: 22, marginRight: 6, verticalAlign: "middle" }}
    />
  ),
  bhim: (
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/6/6b/BHIM_logo.png"
      alt="BHIM"
      style={{ width: 22, height: 22, marginRight: 6, verticalAlign: "middle" }}
    />
  ),
};

export default function Payments() {
  const { cartItems, setCartItems, selectedForPayment, setSelectedForPayment } =
    useCart();
  const location = useLocation();
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [selectedUpi, setSelectedUpi] = useState("");
  // If navigated with Buy Now, use only that item, else use selectedForPayment or all cart
  const buyNowItem = location.state && location.state.buyNowItem;
  let itemsToPay = [];
  if (buyNowItem) {
    itemsToPay = [buyNowItem];
  } else if (selectedForPayment && selectedForPayment.length > 0) {
    itemsToPay = selectedForPayment
      .map((idx) => cartItems[idx])
      .filter(Boolean);
  } else {
    itemsToPay = cartItems;
  }
  const total = itemsToPay.reduce((sum, item) => {
    const price = parseInt((item.price || "0").replace(/[^\d]/g, ""), 10);
    return sum + (isNaN(price) ? 0 : price);
  }, 0);

  // Clear selection on mount if coming from Buy Now
  useEffect(() => {
    if (buyNowItem) setSelectedForPayment([]);
  }, [buyNowItem, setSelectedForPayment]);

  const handleDelete = (idx) => {
    if (buyNowItem) {
      // If in buy now mode, deleting removes the only item and goes back
      window.history.back();
    } else {
      // Remove from cart and from selection
      setCartItems((prev) => prev.filter((_, i) => i !== idx));
      setSelectedForPayment((prev) => prev.filter((i) => i !== idx));
    }
  };

  return (
    <div
      className="container-fluid py-5"
      style={{ minHeight: "100vh", background: "#f8f9fa" }}
    >
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <div className="row g-4">
            {/* Product Details */}
            <div className="col-12 col-md-7">
              <div className="card shadow-sm mb-4">
                <div className="card-header bg-primary text-white fw-bold fs-5">
                  Order Summary
                </div>
                <div className="card-body p-0">
                  <table className="table mb-0">
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {itemsToPay.map((item, idx) => {
                        // Find the index in cartItems for delete
                        const cartIdx = cartItems.findIndex(
                          (ci) =>
                            ci.name === item.name &&
                            ci.price === item.price &&
                            ci.img === item.img
                        );
                        return (
                          <tr key={idx}>
                            <td className="d-flex align-items-center gap-2">
                              <img
                                src={item.img}
                                alt={item.name}
                                style={{
                                  width: 48,
                                  height: 48,
                                  objectFit: "cover",
                                  borderRadius: 8,
                                }}
                              />
                              <span>{item.name}</span>
                              <button
                                type="button"
                                className="btn btn-link text-danger p-0 ms-2"
                                title="Remove"
                                onClick={() => handleDelete(cartIdx)}
                                style={{ fontSize: 18 }}
                              >
                                <FaTrashAlt />
                              </button>
                            </td>
                            <td>{item.price}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="card-footer text-end fw-bold fs-5">
                  Total: ₹{total}
                </div>
              </div>
            </div>
            {/* Payment Methods */}
            <div className="col-12 col-md-5">
              <div className="card shadow-sm mb-4">
                <div className="card-header bg-success text-white fw-bold fs-5">
                  Payment Methods
                </div>
                <div className="card-body">
                  <form>
                    <div className="mb-3">
                      <label className="form-label fw-semibold">
                        Select Payment Method
                      </label>
                      <div className="form-check d-flex align-items-center">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="paymentMethod"
                          id="upi"
                          checked={paymentMethod === "upi"}
                          onChange={() => setPaymentMethod("upi")}
                        />
                        <label
                          className="form-check-label d-flex align-items-center ms-2"
                          htmlFor="upi"
                        >
                          {ICONS.upi} UPI
                        </label>
                      </div>
                      {paymentMethod === "upi" && (
                        <div className="mt-2 ms-4">
                          <label htmlFor="upiOptions" className="form-label">
                            Choose UPI App
                          </label>
                          <select
                            className="form-select d-flex align-items-center"
                            id="upiOptions"
                            value={selectedUpi}
                            onChange={(e) => setSelectedUpi(e.target.value)}
                          >
                            <option value="">Select UPI App</option>
                            <option value="gpay">Google Pay</option>
                            <option value="phonepe">PhonePe</option>
                            <option value="paytm">Paytm</option>
                            <option value="bhim">BHIM</option>
                          </select>
                          {/* Show icon next to selected UPI app */}
                          {selectedUpi && (
                            <div className="mt-2 d-flex align-items-center">
                              {ICONS[selectedUpi]}{" "}
                              <span className="ms-1">
                                {selectedUpi.charAt(0).toUpperCase() +
                                  selectedUpi.slice(1)}
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                      <div className="form-check d-flex align-items-center">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="paymentMethod"
                          id="card"
                          checked={paymentMethod === "card"}
                          onChange={() => setPaymentMethod("card")}
                        />
                        <label
                          className="form-check-label d-flex align-items-center ms-2"
                          htmlFor="card"
                        >
                          {ICONS.card} Credit/Debit Card
                        </label>
                      </div>
                      <div className="form-check d-flex align-items-center">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="paymentMethod"
                          id="cod"
                          checked={paymentMethod === "cod"}
                          onChange={() => setPaymentMethod("cod")}
                        />
                        <label
                          className="form-check-label d-flex align-items-center ms-2"
                          htmlFor="cod"
                        >
                          {ICONS.cod} Cash on Delivery
                        </label>
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="btn btn-success w-100 mt-3"
                    >
                      Pay Now
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
