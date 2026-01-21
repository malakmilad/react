import { useEffect, useState } from "react";
import Product from "./Product";

const ProductsList = () => {
  const API_PRODUCT = "https://fakestoreapi.com/products";
  const API_CATEGORIES = "https://fakestoreapi.com/products/categories";
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const getProducts = () => {
    fetch(API_PRODUCT)
      .then((res) => res.json())
      .then((data) => setProducts(data));
  };
  const getCategories = () => {
    fetch(API_CATEGORIES)
      .then((res) => res.json())
      .then((data) => setCategories(data));
  };
  const filterProducts = (cat) => {
    console.log(cat);
    fetch(`https://fakestoreapi.com/products/category/${cat}`)
      .then((res) => res.json())
      .then((data) => setProducts(data));
  };
  useEffect(() => {
    getProducts();
    getCategories();
  }, []);

  return (
    <>
      <h2 className="text-center">our products</h2>
      <div className="container">
        <button className="btn btn-primary" onClick={() => getProducts()}>
          all
        </button>
        {categories.map((category, index) => {
          return (
            <button
              className="btn btn-primary"
              key={index}
              onClick={() => filterProducts(category)}
            >
              {category}
            </button>
          );
        })}
        <div className="row">
          {products.map((product) => {
            return (
              <div key={product.id} className="col-3">
                <Product data={product} show={true} />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};
export default ProductsList;
