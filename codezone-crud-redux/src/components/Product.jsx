import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../rtk/slices/productsSlice";
import { addToCart } from "../rtk/slices/cartSlice";

const Product = () => {
  const { products, loading, error } = useSelector((state) => state.products); // Adjusted state access
  let dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);
  if (loading) {
    return <div>Loading products...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }
  return (
    <div className="container">
      <div className="row">
        {products.map((product) => {
          return (
            <div key={product.id} className="col-3 mt-5 mb-5">
              <div className="card" style={{ height: "600px" }}>
                <img
                  src={product.image}
                  className="card-img-top"
                  style={{ height: "150px", width: "150px" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{product.title}</h5>
                  <p className="card-text">{product.description}</p>
                  <p className="text-danger">{product.price}$</p>
                  <button
                    onClick={() => dispatch(addToCart(product))}
                    className="btn btn-primary"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Product;
