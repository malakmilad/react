import React from "react";
import Product from "./Product";
const ProductList = async () => {
  let data = await fetch('https://fakestoreapi.com/products')
  let Products = await data.json()
  // data =Products;
  // const Products = [
  //   {
  //     title: "product title",
  //     description:
  //       "Lorem ipsum dolor sit amet consectetur elit adipisicing . Ex tempore dolor in, accusantium laudantium accusamus.",
  //     image: "/images/1.png",
  //     price: "$100",
  //   },
  //   {
  //     title: "product title",
  //     description:
  //       "Lorem ipsum dolor sit amet consectetur elit adipisicing . Ex tempore dolor in, accusantium laudantium accusamus.",
  //     image: "/images/2.webp",
  //     price: "$200",
  //   },
  //   {
  //     title: "product title",
  //     description:
  //       "Lorem ipsum dolor sit amet consectetur elit adipisicing . Ex tempore dolor in, accusantium laudantium accusamus.",
  //     image: "/images/3.webp",
  //     price: "$300",
  //   },
  //   {
  //     title: "product title",
  //     description:
  //       "Lorem ipsum dolor sit amet consectetur elit adipisicing . Ex tempore dolor in, accusantium laudantium accusamus.",
  //     image: "/images/4.webp",
  //     price: "$400",
  //   },
  //   {
  //     title: "product title",
  //     description:
  //       "Lorem ipsum dolor sit amet consectetur elit adipisicing . Ex tempore dolor in, accusantium laudantium accusamus.",
  //     image: "/images/5.webp",
  //     price: "$500",
  //   },
  //   {
  //     title: "product title",
  //     description:
  //       "Lorem ipsum dolor sit amet consectetur elit adipisicing . Ex tempore dolor in, accusantium laudantium accusamus.",
  //     image: "/images/6.webp",
  //     price: "$600",
  //   },
  //   {
  //     title: "product title",
  //     description:
  //       "Lorem ipsum dolor sit amet consectetur elit adipisicing . Ex tempore dolor in, accusantium laudantium accusamus.",
  //     image: "/images/7.webp",
  //     price: "$700",
  //   },
  //   {
  //     title: "product title",
  //     description:
  //       "Lorem ipsum dolor sit amet consectetur elit adipisicing . Ex tempore dolor in, accusantium laudantium accusamus.",
  //     image: "/images/8.png",
  //     price: "$800",
  //   },
  // ];
  return (
    <main className="">
      <h1 className="recommended">
        <i className="fa-solid fa-check"></i>
        Recommended for you
      </h1>

      <section className="products flex">
        {Products.map((product, index) => (
          <Product key={index} product={product} />
        ))}
      </section>
    </main>
  );
};

export default ProductList;
