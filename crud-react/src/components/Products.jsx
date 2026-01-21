import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const Products = () => {
  const [products, setProduct] = useState([]);
  const Api_Product = "http://localhost:3000/products";
  const getProduct = () => {
    fetch(Api_Product)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.log(err));
  };
  const deleteProduct = (product) => {
    console.log(product);
    Swal.fire({
      title: `Are you sure to  delete this ${product.title}`,
      text: "You won't be able to revert this!",
      icon: "error",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
        fetch(`http://localhost:3000/products/${product.id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            getProduct();
          });
      }
    });
  };
  useEffect(() => {
    getProduct();
  }, []);
  return (
    <>
      <Link to="/products/add" className="btn btn-success">
        add new product
      </Link>
      <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">id</th>
            <th scope="col">title</th>
            <th scope="col">price</th>
            <th scope="col">image</th>
            <th scope="col">action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <th scope="row">{product.id}</th>
              <td>{product.title}</td>
              <td>{product.price}</td>
              <td>
                <img
                  src={product.image}
                  alt={product.title}
                  width={100}
                  height={100}
                />
              </td>
              <td>
                <button
                  className="btn btn-danger"
                  onClick={() => deleteProduct(product)}
                >
                  delete
                </button>
                <Link className="btn btn-info" to={`/products/${product.id}`}>
                  View
                </Link>

                <button
                  className="btn btn-primary"
                  onClick={() => deleteProduct(product)}
                >
                  edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Products;
