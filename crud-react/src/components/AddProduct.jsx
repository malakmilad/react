import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const [title, setTitle] = useState();
  const [price, setPrice] = useState();
  const [image, setImage] = useState();
  let nav =useNavigate();

  const add = (e) => {
    e.preventDefault();
    fetch("http://localhost:3000/products", {
      method: "POST",
      body: JSON.stringify({
         title: title,
         price: price,
         image: image
        }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        nav('/products')
    });
  };
  return (
    <form onSubmit={add}>
      <div className="mb-3">
        <label className="form-label">Title</label>
        <input onChange={(e) => setTitle(e.target.value)} type="text" className="form-control" />
      </div>
      <div className="mb-3">
        <label className="form-label">price</label>
        <input
          onChange={(e) => setPrice(e.target.value)}
          type="number"
          className="form-control"
        />
      </div>
      <div className="mb-3">
        <label className="form-label">image</label>
        <input
          onChange={(e) => setImage(e.target.value)}
          type="file"
          className="form-control"
        />
      </div>
      <button type="submit" className="btn btn-primary">
        Submit
      </button>
    </form>
  );
};

export default AddProduct;
