import { Link } from "react-router";

const Product=(data)=>{
    const product = data.data;
    return(
        <div className="card">
        <img src={product.image} className="card-img-top" />
        <div className="card-body">
          <h5 className="card-title">{product.title}</h5>
          <p className="card-text">
           {product.description}
          </p>
          {data.show &&<Link className="btn btn-primary" to={`/product/${product.id}`}>details</Link>}
          </div>
      </div>
    );
}
export default Product;