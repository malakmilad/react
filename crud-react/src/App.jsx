import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./components/Home";
import Products from "./components/Products";
import AddProduct from "./components/AddProduct";
import ProductDetails from "./components/ProductDetails";

function App() {
  return (
    <>
      <Navbar />
      <div className="row w-100">
        <div className="col-2">
          <Sidebar />
        </div>
        <div className="col-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="products" element={<Products />}>
            </Route>
            <Route path="products/add" element={<AddProduct />}/>
            <Route path="products/:id" element={<ProductDetails />} />
            </Routes>
        </div>
      </div>
    </>
  );
}

export default App;
