import React from "react";

import Image from "next/image";

const Product = ({ product }) => {
  const { title, description, image, price } = product;
  return (
    <article className="card">
      <a href={image}>
        <Image width="266" src={image} alt={title} height={250} />
      </a>

      <div style={{ width: 266}} className="content">
        <h1 className="title">{title.slice(0,20)}...</h1>
        <p className="description">{description.slice(0,40)}...</p>

        <div
          className="flex"
          style={{
            justifyContent: "space-between",
            paddingTop: "0.7rem",
          }}
        >
          <div className="price">{price}</div>

          <button className="add-to-cart flex">
            <i className="fa-solid fa-cart-plus"></i>
            Add To Cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default Product;
