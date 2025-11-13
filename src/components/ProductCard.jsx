import React from "react";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { name, price, image } = product;
  return (
    <div className="productCard">
      <img src={image} alt={name} />
      <p className="name">{name}</p>
      <div>
        <div className="action">
          <p>{price}</p>
          <button>Add to Card</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
