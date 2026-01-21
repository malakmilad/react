import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import { BrowserRouter, Route, Routes } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Slider from "./components/Slider.jsx";
import ProductsList from "./components/ProductsList.jsx";
import About from "./components/About.jsx";
import ProductDetails from "./components/ProductDetails.jsx";
import Error from "./components/Error.jsx";
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Slider />
            <ProductsList />
          </>
        }
        errorElement={<Error />}
      />
      <Route 
      path="about" 
      element={<About />} 
      errorElement={<Error/>} 
      />
      <Route 
      path="product/:id" 
      element={<ProductDetails />} 
      errorElement={<Error/>} 
      />
    </Routes>
  </BrowserRouter>
);
