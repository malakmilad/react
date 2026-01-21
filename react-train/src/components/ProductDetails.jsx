import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Product from "./Product";

const ProductDetails = () => {
  const [product, setProduct] = useState([]);
  const params = useParams();
  const API = "https://fakestoreapi.com/products";
  useEffect(() => {
    fetch(`${API}/${params.id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [params.id]);
  return (
    <>
      <Product data={product} show={false} />
    </>
  );
};

export default ProductDetails;
