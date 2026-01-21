export const Product = "Product";
export const get = (products) => {
  return {
    type: Product,
    payload: products,
  };
};
