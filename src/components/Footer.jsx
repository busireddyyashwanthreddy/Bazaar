import React from "react";

const Footer = () => (
  <footer className="bg-light border-top py-4 mt-5">
    <div className="container-fluid px-4">
      <div className="row align-items-center">
        <div className="col-md-4 order-md-2 mb-3 mb-md-0 text-md-end text-end">
          <h6 className="fw-bold mb-2">Quick Links</h6>
          <ul className="list-unstyled mb-0">
            <li>
              <a href="#" className="footer-link">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="footer-link">
                Makeup Kits
              </a>
            </li>
            <li>
              <a href="#" className="footer-link">
                Fashion
              </a>
            </li>
            <li>
              <a href="#" className="footer-link">
                Groceries
              </a>
            </li>
            <li>
              <a href="#" className="footer-link">
                Flowers
              </a>
            </li>
            <li>
              <a href="#" className="footer-link">
                Cart
              </a>
            </li>
          </ul>
        </div>
        <div className="col-md-4 order-md-1 mb-3 mb-md-0 text-center">
          <h6 className="fw-bold mb-2">Follow Us</h6>
          <div className="d-flex justify-content-center gap-3 mb-2">
            <a href="#" className="footer-social" aria-label="Facebook">
              <i className="bi bi-facebook"></i>
            </a>
            <a href="#" className="footer-social" aria-label="Instagram">
              <i className="bi bi-instagram"></i>
            </a>
            <a href="#" className="footer-social" aria-label="YouTube">
              <i className="bi bi-youtube"></i>
            </a>
          </div>
          <div className="footer-about text-muted small mb-2">
            Bazaar is your one-stop shop for women’s fashion, beauty, groceries,
            and flowers. Discover trending products, exclusive deals, and a
            seamless shopping experience tailored for you.
          </div>
        </div>
        <div className="col-md-4 order-md-3 text-center">
          <div className="fw-bold text-dark mb-1">
            &copy; {new Date().getFullYear()} Bazaar
          </div>
          <div className="text-muted small">All rights reserved.</div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
