import React from "react";
import "./DetailCard.css";

const DetailCard = ({ image, title, description, price }) => {
  return (
    <div className="detail-card">
      <img src={image} alt={title} className="detail-card-image" />
      <div className="detail-card-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <span className="detail-card-price">${price}</span>
      </div>
    </div>
  );
};

export default DetailCard;
