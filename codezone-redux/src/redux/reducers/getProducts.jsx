import { get } from "../actions/productActions";

const getProducts = () => {
  return async (dispatch) => {
    let res = await fetch("https://fakestoreapi.com/products");
    let data = await res.json();
    console.log(data);
    dispatch(get(data));
  };
};

export default getProducts;
