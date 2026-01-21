import { useDispatch, useSelector } from "react-redux";
import { clear, deleteFromCart } from "../rtk/slices/cartSlice";

const Cart = () => {
  let cart = useSelector((state) => state.cart);
  let dispatch=useDispatch();
  const total=cart.reduce((acc,product)=>{
    acc+=product.price;
    return acc;
  },0);
  return (
    <div className="container">
      <button className="btn btn-success" onClick={()=>dispatch(clear())}>clear</button>
      <p className="text-primary">total:{total}$</p>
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
          {cart.map((product) => (
            <tr key={product.id}>
              <th scope="row">{product.id}</th>
              <td>{product.title}</td>
              <td>{product.price}</td>
              <td>
                <img src={product.image} alt={product.title} width={100} height={100} />
              </td>
              <td><button className="btn btn-danger" onClick={()=>dispatch(deleteFromCart(product))}>remove</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Cart;
