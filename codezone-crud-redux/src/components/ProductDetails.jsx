import { useEffect } from "react";
import { useParams } from "react-router";

const ProductDetails = () => {
  let params=useParams();
 useEffect(()=>{
  console.log(params.id);
 },[])
  return (
    <div className="container">
  <div className="card">
      <img src="..." className="card-img-top" alt="..." />
      <div className="card-body">
        <h5 className="card-title">Card title</h5>
        <p className="card-text">
          Some quick example text to build on the card title and make up the
          bulk of the card&apos;s content.
        </p>
        <a href="#" className="btn btn-primary">
          Go somewhere
        </a>
      </div>
    </div>
    </div>
  
  );
};

export default ProductDetails;
